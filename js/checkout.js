import { API, resolveAssetPath } from './api.js';
import { cart } from './cart.js';
import { CONFIG } from './config.js';

let selectedPaymentMethod = 'pix';
let calculatedOrder = null;

document.addEventListener('DOMContentLoaded', async () => {
  await applyCheckoutBranding();

  if (cart.items.length === 0) {
    showEmptyCheckoutBanner();
    return;
  }

  restoreSavedCustomer();
  initCheckoutEvents();
  await refreshOrderCalculations();
});

async function applyCheckoutBranding() {
  const settings = await API.getSettings();
  const name = settings.storeName || CONFIG.STORE_NAME;
  const words = name.trim().split(/\s+/);
  document.title = `${name} | Checkout Seguro de Camisas de Time`;
  document.querySelectorAll('[data-brand-first]').forEach(el => (el.textContent = words[0] || 'DEX'));
  document.querySelectorAll('[data-brand-rest]').forEach(el => (el.textContent = words.slice(1).join(' ') || 'IMPORTS'));
  document.querySelectorAll('[data-store-name]').forEach(el => (el.textContent = name));
}

function showEmptyCheckoutBanner() {
  const main = document.querySelector('.checkout-page-container');
  if (!main) return;
  main.innerHTML = `
    <div class="checkout-card" style="max-width: 560px; margin: 40px auto; text-align: center; padding: 40px 24px;">
      <i class="fa-solid fa-bag-shopping" style="font-size: 46px; color: var(--text-light); margin-bottom: 16px;"></i>
      <h2 style="font-size: 22px; font-weight: 800; margin-bottom: 8px;">Sua sacola está vazia</h2>
      <p style="color: var(--text-muted); font-size: 14px; margin-bottom: 24px;">
        Escolha o manto do seu time antes de finalizar o pedido.
      </p>
      <a href="index.html" class="btn-sports-cta" style="justify-content: center;">
        <i class="fa-solid fa-arrow-left"></i> Voltar para a Vitrine
      </a>
    </div>
  `;
}

function restoreSavedCustomer() {
  try {
    const saved = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.CUSTOMER) || 'null');
    if (!saved) return;
    const setVal = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.value = val;
    };
    setVal('customerName', saved.name);
    setVal('customerEmail', saved.email);
    setVal('customerCpf', saved.cpf);
    setVal('customerPhone', saved.phone);
    if (saved.address) {
      setVal('customerCep', saved.address.cep);
      setVal('customerStreet', saved.address.street);
      setVal('customerNumber', saved.address.number);
      setVal('customerComplement', saved.address.complement);
      setVal('customerNeighborhood', saved.address.neighborhood);
      setVal('customerCity', saved.address.city);
      setVal('customerState', saved.address.state);
    }
  } catch {
    // ignora
  }
}

function initCheckoutEvents() {
  // Alternância de método de pagamento
  const paymentCards = document.querySelectorAll('.payment-option-card');
  paymentCards.forEach(card => {
    card.addEventListener('click', async () => {
      paymentCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;

      selectedPaymentMethod = card.getAttribute('data-method');

      const pixBox = document.getElementById('pixPaymentDetails');
      const cardBox = document.getElementById('cardPaymentDetails');
      if (selectedPaymentMethod === 'pix') {
        if (pixBox) pixBox.style.display = 'block';
        if (cardBox) cardBox.style.display = 'none';
      } else {
        if (pixBox) pixBox.style.display = 'none';
        if (cardBox) cardBox.style.display = 'block';
      }

      await refreshOrderCalculations();
    });
  });

  // Máscaras amigáveis
  const cpfEl = document.getElementById('customerCpf');
  cpfEl?.addEventListener('input', () => {
    let v = cpfEl.value.replace(/\D/g, '').slice(0, 11);
    v = v.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    cpfEl.value = v;
  });

  const phoneEl = document.getElementById('customerPhone');
  phoneEl?.addEventListener('input', () => {
    let v = phoneEl.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 6) v = v.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    else if (v.length > 2) v = v.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    phoneEl.value = v;
  });

  const cepInput = document.getElementById('customerCep');
  cepInput?.addEventListener('input', () => {
    let v = cepInput.value.replace(/\D/g, '').slice(0, 8);
    if (v.length > 5) v = v.replace(/^(\d{5})(\d{0,3})/, '$1-$2');
    cepInput.value = v;
  });

  cepInput?.addEventListener('blur', async () => {
    const cep = cepInput.value.replace(/\D/g, '');
    if (cep.length === 8) {
      try {
        const resp = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        const data = await resp.json();
        if (!data.erro) {
          document.getElementById('customerStreet').value = data.logradouro || '';
          document.getElementById('customerNeighborhood').value = data.bairro || '';
          document.getElementById('customerCity').value = data.localidade || '';
          document.getElementById('customerState').value = data.uf || '';
          document.getElementById('customerNumber')?.focus();
        }
      } catch {
        // Silencioso caso ViaCEP esteja indisponível
      }
    }
  });

  // Submit do formulário
  document.getElementById('checkoutForm')?.addEventListener('submit', handleCheckoutSubmit);

  // Botão fechar modal PIX
  document.getElementById('closePixModalBtn')?.addEventListener('click', () => {
    document.getElementById('pixSuccessModal')?.classList.remove('open');
  });
}

async function refreshOrderCalculations() {
  const summaryItems = document.getElementById('checkoutSummaryItems');
  const subtotalEl = document.getElementById('summarySubtotal');
  const shippingEl = document.getElementById('summaryShipping');
  const discountRow = document.getElementById('summaryDiscountRow');
  const discountEl = document.getElementById('summaryDiscount');
  const totalEl = document.getElementById('summaryTotal');

  if (summaryItems) {
    summaryItems.innerHTML = cart.items
      .map(it => {
        const imgSrc = resolveAssetPath(it.image, 0);
        return `
        <div class="summary-product-item">
          <img src="${imgSrc}" alt="${escapeHtml(it.name)}" class="summary-product-img" onerror="this.src='${CONFIG.PLACEHOLDER_IMAGE}'" />
          <div class="summary-product-details">
            <span class="summary-product-name">${escapeHtml(it.name)}</span>
            <span class="summary-product-meta">Tam: ${escapeHtml(it.size)} • Qtd: ${it.quantity}</span>
          </div>
          <span class="summary-product-price">R$ ${(it.price * it.quantity).toFixed(2).replace('.', ',')}</span>
        </div>
      `;
      })
      .join('');
  }

  try {
    calculatedOrder = await API.calculateCart(cart.items, selectedPaymentMethod);

    if (subtotalEl) subtotalEl.textContent = `R$ ${calculatedOrder.subtotal.toFixed(2).replace('.', ',')}`;
    if (shippingEl) {
      shippingEl.textContent =
        calculatedOrder.shipping === 0
          ? 'GRÁTIS'
          : `R$ ${calculatedOrder.shipping.toFixed(2).replace('.', ',')}`;
      shippingEl.classList.toggle('free', calculatedOrder.shipping === 0);
    }

    if (discountRow && discountEl) {
      if (calculatedOrder.discount > 0) {
        discountRow.style.display = 'flex';
        discountEl.textContent = `- R$ ${calculatedOrder.discount.toFixed(2).replace('.', ',')}`;
      } else {
        discountRow.style.display = 'none';
      }
    }

    if (totalEl) totalEl.textContent = `R$ ${calculatedOrder.total.toFixed(2).replace('.', ',')}`;
  } catch (err) {
    console.error('Falha ao calcular resumo:', err);
  }
}

async function handleCheckoutSubmit(e) {
  e.preventDefault();

  const submitBtn = document.getElementById('btnSubmitOrder');
  const btnOriginalText = submitBtn.innerHTML;

  const customer = {
    name: document.getElementById('customerName').value.trim(),
    email: document.getElementById('customerEmail').value.trim(),
    phone: document.getElementById('customerPhone').value.trim(),
    cpf: document.getElementById('customerCpf').value.trim(),
    address: {
      cep: document.getElementById('customerCep').value.trim(),
      street: document.getElementById('customerStreet').value.trim(),
      number: document.getElementById('customerNumber').value.trim(),
      complement: document.getElementById('customerComplement')?.value.trim() || '',
      neighborhood: document.getElementById('customerNeighborhood').value.trim(),
      city: document.getElementById('customerCity').value.trim(),
      state: document.getElementById('customerState')?.value.trim() || ''
    }
  };

  if (!customer.name || !customer.email || !customer.address.street) {
    alert('Por favor, preencha os campos obrigatórios de identificação e endereço.');
    return;
  }

  // Salva dados do cliente para próximas visitas
  localStorage.setItem(CONFIG.STORAGE_KEYS.CUSTOMER, JSON.stringify(customer));

  const payload = {
    customer,
    paymentMethod: selectedPaymentMethod,
    items: cart.items.map(i => ({
      productId: i.productId,
      name: i.name,
      price: i.price,
      image: i.image,
      size: i.size,
      color: i.color || 'Oficial',
      customization: i.customization || null,
      quantity: i.quantity
    }))
  };

  try {
    submitBtn.disabled = true;
    submitBtn.innerHTML = `<i class="fa-solid fa-circle-notch fa-spin"></i> Processando Pedido...`;

    const result = await API.createCheckoutSession(payload);

    if (result.success) {
      localStorage.setItem(CONFIG.STORAGE_KEYS.LAST_ORDER, JSON.stringify(result));
      cart.clear();

      if (selectedPaymentMethod === 'pix' && result.pix) {
        showPixModal(result);
        submitBtn.disabled = false;
        submitBtn.innerHTML = btnOriginalText;
      } else {
        window.location.href = 'pedido-sucesso.html';
      }
    } else {
      alert(`Erro: ${result.error || 'Não foi possível gerar a cobrança.'}`);
      submitBtn.disabled = false;
      submitBtn.innerHTML = btnOriginalText;
    }
  } catch (err) {
    alert(`Erro ao processar pagamento: ${err.message}`);
    submitBtn.disabled = false;
    submitBtn.innerHTML = btnOriginalText;
  }
}

function showPixModal(orderResult) {
  const modal = document.getElementById('pixSuccessModal');
  const qrImg = document.getElementById('pixQrCodeImg');
  const copyInput = document.getElementById('pixCopyCodeInput');
  const copyBtn = document.getElementById('btnCopyPix');
  const amountEl = document.getElementById('pixModalAmount');
  const receiverEl = document.getElementById('pixModalReceiver');
  const simBadge = document.getElementById('pixSimBadge');

  if (qrImg) {
    qrImg.src = orderResult.pix.qrCodeImage;
    qrImg.onerror = () => {
      qrImg.src = CONFIG.PLACEHOLDER_IMAGE;
    };
  }
  if (copyInput) copyInput.value = orderResult.pix.copyAndPaste;
  if (amountEl) amountEl.textContent = `R$ ${Number(orderResult.total).toFixed(2).replace('.', ',')}`;
  if (receiverEl) receiverEl.textContent = orderResult.pix.receiver || 'DEX IMPORTS';
  if (simBadge) {
    simBadge.textContent = orderResult.pix.simulationNotice || 'Pagamento simulado — prévia';
  }

  if (copyBtn) {
    copyBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(copyInput.value);
      } catch {
        copyInput.select();
        document.execCommand('copy');
      }
      copyBtn.innerHTML = `<i class="fa-solid fa-check"></i> Copiado!`;
      setTimeout(() => {
        copyBtn.innerHTML = `<i class="fa-solid fa-copy"></i> Copiar Código PIX`;
      }, 2500);
    };
  }

  const btnGoSuccess = document.getElementById('btnPixFinished');
  if (btnGoSuccess) {
    btnGoSuccess.onclick = () => {
      window.location.href = 'pedido-sucesso.html';
    };
  }

  modal?.classList.add('open');
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
