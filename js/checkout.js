import { API, resolveAssetPath, formatBRL } from './api.js';
import { cart } from './cart.js';
import { CONFIG } from './config.js';

let selectedPaymentMethod = 'pix';
let selectedInstallments = 1;
let selectedShippingMethod = 'entrega';
let appliedCouponCode = '';
let calculatedOrder = null;
let storeSettings = { ...CONFIG.DEFAULT_SETTINGS };
let pixCountdownInterval = null;

document.addEventListener('DOMContentLoaded', async () => {
  storeSettings = await API.getSettings();
  applyCheckoutConfig(storeSettings);

  if (cart.items.length === 0) {
    showEmptyCheckoutBanner();
    return;
  }

  restoreSavedCustomer();
  initCheckoutEvents();
  await refreshOrderCalculations();
});

function applyCheckoutConfig(s) {
  const name = s.storeName || CONFIG.STORE_NAME;
  const words = name.trim().split(/\s+/);
  document.title = `${name} | Checkout Seguro de Camisas de Time`;
  document.querySelectorAll('[data-brand-first]').forEach(el => (el.textContent = words[0] || 'DEX'));
  document.querySelectorAll('[data-brand-rest]').forEach(el => (el.textContent = words.slice(1).join(' ') || 'IMPORTS'));
  document.querySelectorAll('[data-store-name]').forEach(el => (el.textContent = name));

  const waRaw = String(s.whatsapp || '').replace(/\D/g, '');
  const waDigits = waRaw === '5511999999999' ? '' : waRaw;
  const waMsg = encodeURIComponent(`Olá! Estou finalizando um pedido na ${name} e tenho uma dúvida.`);
  document.querySelectorAll('[data-whatsapp-link]').forEach(a => {
    if (waDigits) {
      a.href = `https://wa.me/${waDigits.startsWith('55') ? waDigits : '55' + waDigits}?text=${waMsg}`;
      a.style.display = '';
    } else {
      a.href = '#';
      a.style.display = 'none';
    }
  });

  // Selo de simulação (mantido enquanto não houver credencial de produção conectada em servidor real)
  const pubPay = API.getPublicPaymentStatus();
  const simBanner = document.getElementById('previewSimBanner');
  const simPill = document.getElementById('checkoutSimPill');
  const pixSimTag = document.getElementById('pixDetailsSimTag');
  if (pubPay.isProductionLive) {
    if (simBanner) simBanner.style.display = 'none';
    if (simPill) {
      simPill.textContent = 'Mercado Pago — Produção';
      simPill.classList.add('is-live');
    }
    if (pixSimTag) pixSimTag.textContent = '(Aprovação imediata)';
  } else {
    if (simBanner) simBanner.style.display = '';
    if (simPill) {
      simPill.textContent = pubPay.badgeText || 'Pagamento simulado — prévia';
      simPill.classList.remove('is-live');
    }
  }

  // Frete & Retirada no local
  const carrierEl = document.getElementById('shippingCarrierInfo');
  if (carrierEl) {
    carrierEl.textContent = `${s.shippingDispatchTime || ''} • ${s.shippingCarrierText || ''}`;
  }
  const pickupOpt = document.getElementById('pickupOptionCard');
  if (pickupOpt) {
    pickupOpt.style.display = s.pickupEnabled ? 'block' : 'none';
  }
  const pickupDetails = document.getElementById('pickupInfoDetails');
  if (pickupDetails) {
    pickupDetails.innerHTML = `<strong>Endereço:</strong> ${escapeHtml(s.pickupAddress || '')}<br><strong>Horário:</strong> ${escapeHtml(s.pickupHours || '')}`;
  }

  // Pagamentos configuráveis (PIX / Cartão / Boleto)
  const pixCard = document.querySelector('.payment-option-card[data-method="pix"]');
  const cardCard = document.querySelector('.payment-option-card[data-method="credit_card"]');
  const boletoCard = document.querySelector('.payment-option-card[data-method="boleto"]');
  const methodsGrid = document.getElementById('paymentMethodsGrid');

  const pixOn = s.pixEnabled !== false;
  const cardOn = s.cardEnabled !== false;
  const boletoOn = s.boletoEnabled === true;

  if (pixCard) pixCard.style.display = pixOn ? 'block' : 'none';
  if (cardCard) cardCard.style.display = cardOn ? 'block' : 'none';
  if (boletoCard) boletoCard.style.display = boletoOn ? 'block' : 'none';

  const enabledCount = [pixOn, cardOn, boletoOn].filter(Boolean).length;
  if (methodsGrid) {
    methodsGrid.classList.toggle('is-three-cols', enabledCount === 3);
    methodsGrid.classList.toggle('is-single-col', enabledCount === 1);
  }

  const pixPct = Number(s.pixDiscountPercent ?? 5);
  const pixExp = Math.max(5, parseInt(s.pixExpirationMinutes ?? 30, 10) || 30);
  const pixTag = document.getElementById('pixDiscountTagLabel');
  if (pixTag) pixTag.textContent = pixPct > 0 ? `${pixPct}% de Desconto Imediato` : 'Aprovação instantânea';
  const pixSummaryLabel = document.getElementById('summaryPixLabel');
  if (pixSummaryLabel) pixSummaryLabel.textContent = `Desconto PIX (${pixPct}%)`;
  const pixDesc = document.getElementById('pixMethodDesc');
  if (pixDesc) pixDesc.textContent = `QR Code e copia-e-cola via Mercado Pago. Expira em ${pixExp} min.`;
  const pixExpInline = document.getElementById('pixExpMinutesInline');
  if (pixExpInline) pixExpInline.textContent = `${pixExp} minutos`;

  const maxI = Math.min(12, Math.max(1, Number(s.maxInstallments ?? 12)));
  const minVal = Math.max(0, Number(s.minInstallmentValue ?? 30));
  const mode = s.installmentInterestMode || 'merchant_until_x';
  const freeI = mode === 'merchant_all' ? maxI : mode === 'customer_all' ? 1 : Math.min(maxI, Math.max(1, Number(s.interestFreeInstallments ?? 6)));
  const cardDesc = document.getElementById('cardMethodDesc');
  if (cardDesc) {
    if (mode === 'merchant_all' || freeI >= maxI) {
      cardDesc.textContent = `Até ${maxI}x sem juros${minVal > 0 ? ` (mín. ${formatBRL(minVal)})` : ''}.`;
    } else if (mode === 'customer_all' || freeI <= 1) {
      cardDesc.textContent = `Até ${maxI}x no cartão${minVal > 0 ? ` (mín. ${formatBRL(minVal)})` : ''}.`;
    } else {
      cardDesc.textContent = `Até ${freeI}x sem juros ou até ${maxI}x${minVal > 0 ? ` (mín. ${formatBRL(minVal)})` : ''}.`;
    }
  }

  // Seleciona automaticamente a primeira forma ativa se o padrão estiver desligado
  const firstAvailable = pixOn ? 'pix' : cardOn ? 'credit_card' : 'boleto';
  selectPaymentMethodUI(firstAvailable);
}

function selectPaymentMethodUI(method) {
  selectedPaymentMethod = method;
  document.querySelectorAll('.payment-option-card[data-method]').forEach(card => {
    const isMatch = card.getAttribute('data-method') === method;
    card.classList.toggle('selected', isMatch);
    const radio = card.querySelector('input[type="radio"]');
    if (radio) radio.checked = isMatch;
  });

  const pixDet = document.getElementById('pixPaymentDetails');
  const cardDet = document.getElementById('cardPaymentDetails');
  const bolDet = document.getElementById('boletoPaymentDetails');
  if (pixDet) pixDet.style.display = method === 'pix' ? 'block' : 'none';
  if (cardDet) cardDet.style.display = method === 'credit_card' ? 'block' : 'none';
  if (bolDet) bolDet.style.display = method === 'boleto' ? 'block' : 'none';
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
    const setVal = (id, val) => { const el = document.getElementById(id); if (el && val) el.value = val; };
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
  } catch { /* ignore */ }
}

function initCheckoutEvents() {
  // Entrega vs Retirada no Local
  const shipCards = document.querySelectorAll('.shipping-option-card');
  shipCards.forEach(card => {
    card.addEventListener('click', async () => {
      shipCards.forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
      selectedShippingMethod = card.getAttribute('data-shipping');

      const addrFields = document.getElementById('deliveryAddressFields');
      const pickupBox = document.getElementById('pickupAddressBox');
      const isPickup = selectedShippingMethod === 'retirada';
      if (addrFields) addrFields.style.display = isPickup ? 'none' : 'block';
      if (pickupBox) pickupBox.style.display = isPickup ? 'block' : 'none';

      ['customerCep', 'customerStreet', 'customerNumber', 'customerNeighborhood', 'customerCity'].forEach(id => {
        const el = document.getElementById(id);
        if (el) el.required = !isPickup;
      });
      await refreshOrderCalculations();
    });
  });

  // Pagamento PIX vs Cartão vs Boleto
  const paymentCards = document.querySelectorAll('.payment-option-card[data-method]');
  paymentCards.forEach(card => {
    card.addEventListener('click', async () => {
      const method = card.getAttribute('data-method');
      selectPaymentMethodUI(method);
      await refreshOrderCalculations();
    });
  });

  // Troca de parcelas no cartão atualiza valor da parcela, juros e total em tempo real
  document.getElementById('cardInstallmentsSelect')?.addEventListener('change', async (e) => {
    selectedInstallments = parseInt(e.target.value, 10) || 1;
    await refreshOrderCalculations();
  });

  // Cupom de desconto
  document.getElementById('btnApplyCoupon')?.addEventListener('click', handleApplyCoupon);
  document.getElementById('btnRemoveCoupon')?.addEventListener('click', async () => {
    appliedCouponCode = '';
    const input = document.getElementById('couponCodeInput');
    if (input) input.value = '';
    setCouponFeedback('', '');
    document.getElementById('btnRemoveCoupon').style.display = 'none';
    await refreshOrderCalculations();
  });

  // Captura de carrinho abandonado quando o cliente informa contato
  ['customerName', 'customerPhone', 'customerEmail'].forEach(id => {
    document.getElementById(id)?.addEventListener('blur', () => {
      const name = document.getElementById('customerName')?.value.trim();
      const phone = document.getElementById('customerPhone')?.value.trim();
      const email = document.getElementById('customerEmail')?.value.trim();
      if ((phone || email) && cart.items.length) {
        API.trackAbandonedCart({
          name,
          phone,
          email,
          items: cart.items,
          total: calculatedOrder?.total ?? cart.getSubtotal()
        });
      }
    });
  });

  // Máscaras
  document.getElementById('customerCpf')?.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    v = v.replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d)/, '$1.$2').replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    e.target.value = v;
  });

  document.getElementById('customerPhone')?.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 6) v = v.replace(/^(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
    else if (v.length > 2) v = v.replace(/^(\d{2})(\d{0,5})/, '($1) $2');
    e.target.value = v;
  });

  document.getElementById('cardNumberInput')?.addEventListener('input', (e) => {
    const v = e.target.value.replace(/\D/g, '').slice(0, 16);
    e.target.value = v.replace(/(\d{4})(?=\d)/g, '$1 ');
  });

  document.getElementById('cardExpiryInput')?.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (v.length > 2) v = `${v.slice(0, 2)}/${v.slice(2)}`;
    e.target.value = v;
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
      } catch { /* ignore */ }
    }
  });

  // Limpa erro inline assim que o cliente digita
  document.querySelectorAll('#checkoutForm .form-control').forEach(inp => {
    inp.addEventListener('input', () => clearFieldError(inp.id));
  });

  document.getElementById('checkoutForm')?.addEventListener('submit', handleCheckoutSubmit);
  document.getElementById('closePixModalBtn')?.addEventListener('click', () => {
    stopPixCountdown();
    document.getElementById('pixSuccessModal')?.classList.remove('open');
  });
  document.getElementById('closeBoletoModalBtn')?.addEventListener('click', () => {
    document.getElementById('boletoSuccessModal')?.classList.remove('open');
  });
}

async function handleApplyCoupon() {
  const input = document.getElementById('couponCodeInput');
  const code = (input?.value || '').trim().toUpperCase();
  const email = document.getElementById('customerEmail')?.value.trim() || '';
  const baseCalc = await API.calculateCart(cart.items, selectedPaymentMethod, {
    shippingMethod: selectedShippingMethod,
    installments: selectedInstallments
  });
  const check = API.validateCoupon(code, baseCalc.subtotal, email);

  if (!check.valid) {
    appliedCouponCode = '';
    setCouponFeedback(check.error, 'error');
    document.getElementById('btnRemoveCoupon').style.display = 'none';
    await refreshOrderCalculations();
    return;
  }

  appliedCouponCode = check.coupon.code;
  const msg = check.freeShipping
    ? `Cupom ${check.coupon.code} aplicado: FRETE GRÁTIS!`
    : `Cupom ${check.coupon.code} aplicado: -${formatBRL(check.discount)} de desconto!`;
  setCouponFeedback(msg, 'success');
  showCheckoutToast('✓ Cupom aplicado com sucesso!');
  document.getElementById('btnRemoveCoupon').style.display = 'inline-flex';
  await refreshOrderCalculations();
}

function setCouponFeedback(text, type) {
  const el = document.getElementById('couponFeedbackMsg');
  if (!el) return;
  if (!text) {
    el.style.display = 'none';
    el.textContent = '';
    return;
  }
  el.style.display = 'block';
  el.textContent = text;
  el.className = `coupon-feedback ${type}`;
}

async function refreshOrderCalculations() {
  const summaryItems = document.getElementById('checkoutSummaryItems');
  const subtotalEl = document.getElementById('summarySubtotal');
  const shippingEl = document.getElementById('summaryShipping');
  const couponRow = document.getElementById('summaryCouponRow');
  const couponLabel = document.getElementById('summaryCouponLabel');
  const couponVal = document.getElementById('summaryCouponValue');
  const discountRow = document.getElementById('summaryDiscountRow');
  const discountEl = document.getElementById('summaryDiscount');
  const interestRow = document.getElementById('summaryInterestRow');
  const interestVal = document.getElementById('summaryInterestValue');
  const totalEl = document.getElementById('summaryTotal');
  const sublineEl = document.getElementById('summaryPaymentSubline');

  if (summaryItems) {
    summaryItems.innerHTML = cart.items.map(it => `
      <div class="summary-product-item">
        <img src="${resolveAssetPath(it.image, 0)}" alt="${escapeHtml(it.name)}" class="summary-product-img" onerror="this.src='${CONFIG.PLACEHOLDER_IMAGE}'" />
        <div class="summary-product-details">
          <span class="summary-product-name">${escapeHtml(it.name)}</span>
          <span class="summary-product-meta">Tam: ${escapeHtml(it.size)} • Qtd: ${it.quantity}</span>
        </div>
        <span class="summary-product-price">${formatBRL(it.price * it.quantity)}</span>
      </div>
    `).join('');
  }

  const email = document.getElementById('customerEmail')?.value.trim() || '';
  calculatedOrder = await API.calculateCart(cart.items, selectedPaymentMethod, {
    couponCode: appliedCouponCode,
    shippingMethod: selectedShippingMethod,
    customerEmail: email,
    installments: selectedInstallments
  });

  // Atualiza select de parcelas com valores reais calculados (respeitando máx e parcela mínima)
  renderInstallmentsDropdown(calculatedOrder);

  if (subtotalEl) subtotalEl.textContent = formatBRL(calculatedOrder.subtotal);
  if (shippingEl) {
    if (selectedShippingMethod === 'retirada') {
      shippingEl.textContent = 'RETIRADA GRÁTIS';
      shippingEl.classList.add('free');
    } else if (calculatedOrder.shipping === 0) {
      shippingEl.textContent = calculatedOrder.couponFreeShipping ? 'GRÁTIS (CUPOM)' : 'GRÁTIS';
      shippingEl.classList.add('free');
    } else {
      shippingEl.textContent = formatBRL(calculatedOrder.shipping);
      shippingEl.classList.remove('free');
    }
  }

  if (couponRow && couponVal && couponLabel) {
    if (calculatedOrder.couponCode && (calculatedOrder.couponDiscount > 0 || calculatedOrder.couponFreeShipping)) {
      couponRow.style.display = 'flex';
      couponLabel.textContent = `Cupom (${calculatedOrder.couponCode})`;
      couponVal.textContent = calculatedOrder.couponFreeShipping
        ? 'Frete Grátis'
        : `- ${formatBRL(calculatedOrder.couponDiscount)}`;
    } else {
      couponRow.style.display = 'none';
    }
  }

  if (discountRow && discountEl) {
    if (calculatedOrder.discount > 0) {
      discountRow.style.display = 'flex';
      discountEl.textContent = `- ${formatBRL(calculatedOrder.discount)}`;
    } else {
      discountRow.style.display = 'none';
    }
  }

  if (interestRow && interestVal) {
    if (selectedPaymentMethod === 'credit_card' && calculatedOrder.interestAmount > 0) {
      interestRow.style.display = 'flex';
      interestVal.textContent = `+ ${formatBRL(calculatedOrder.interestAmount)}`;
    } else {
      interestRow.style.display = 'none';
    }
  }

  if (totalEl) totalEl.textContent = formatBRL(calculatedOrder.total);

  if (sublineEl) {
    if (selectedPaymentMethod === 'pix' && calculatedOrder.discount > 0) {
      sublineEl.textContent = `Você economiza ${formatBRL(calculatedOrder.discount)} pagando à vista no PIX.`;
    } else if (selectedPaymentMethod === 'credit_card') {
      sublineEl.textContent = `Selecionado: ${calculatedOrder.installments}x de ${formatBRL(calculatedOrder.installmentAmount)} ${calculatedOrder.interestFree ? 'sem juros' : 'com juros'}.`;
    } else if (selectedPaymentMethod === 'boleto') {
      sublineEl.textContent = 'Pagamento à vista no boleto bancário (vencimento em 3 dias úteis).';
    } else {
      sublineEl.textContent = '';
    }
  }
}

function renderInstallmentsDropdown(calc) {
  const select = document.getElementById('cardInstallmentsSelect');
  const hint = document.getElementById('cardInstallmentHint');
  if (!select || !calc?.installmentOptions) return;

  const opts = calc.installmentOptions;
  const maxAllowed = opts[opts.length - 1]?.count || 1;
  if (selectedInstallments > maxAllowed) {
    selectedInstallments = maxAllowed;
  }

  select.innerHTML = opts
    .map(opt => `<option value="${opt.count}" ${opt.count === selectedInstallments ? 'selected' : ''}>${escapeHtml(opt.label)}</option>`)
    .join('');

  if (hint) {
    const cfgMax = Number(storeSettings.maxInstallments ?? 12);
    const minVal = Number(storeSettings.minInstallmentValue ?? 30);
    if (maxAllowed < cfgMax && minVal > 0) {
      hint.textContent = `Parcelamento limitado a até ${maxAllowed}x para este pedido (parcela mínima configurada: ${formatBRL(minVal)}).`;
    } else {
      hint.textContent = minVal > 0
        ? `Parcela mínima: ${formatBRL(minVal)} • Máximo: ${cfgMax}x.`
        : `Parcelamento em até ${cfgMax}x via Mercado Pago.`;
    }
  }
}

function setFieldError(id, msg) {
  const input = document.getElementById(id);
  const errEl = document.querySelector(`[data-err-for="${id}"]`);
  if (input) input.classList.add('is-invalid');
  if (errEl) {
    errEl.textContent = msg;
    errEl.classList.add('visible');
  }
}

function clearFieldError(id) {
  const input = document.getElementById(id);
  const errEl = document.querySelector(`[data-err-for="${id}"]`);
  if (input) input.classList.remove('is-invalid');
  if (errEl) {
    errEl.textContent = '';
    errEl.classList.remove('visible');
  }
}

function showCheckoutToast(message) {
  let toast = document.getElementById('globalToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'globalToast';
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function validateCheckoutFields(customer, isPickup) {
  const ids = ['customerName', 'customerEmail', 'customerCpf', 'customerPhone', 'customerCep', 'customerStreet', 'customerNumber', 'customerNeighborhood', 'customerCity'];
  ids.forEach(clearFieldError);

  let firstInvalid = null;
  const fail = (id, msg) => {
    setFieldError(id, msg);
    if (!firstInvalid) firstInvalid = document.getElementById(id);
  };

  if (customer.name.length < 3) fail('customerName', 'Informe seu nome completo.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) fail('customerEmail', 'Informe um e-mail válido.');
  if (customer.cpf.replace(/\D/g, '').length !== 11) fail('customerCpf', 'Informe um CPF válido com 11 números.');
  if (customer.phone.replace(/\D/g, '').length < 10) fail('customerPhone', 'Informe um WhatsApp válido com DDD.');

  if (!isPickup) {
    if (customer.address.cep.replace(/\D/g, '').length !== 8) fail('customerCep', 'Informe um CEP válido com 8 números.');
    if (!customer.address.street) fail('customerStreet', 'Informe o nome da rua ou avenida.');
    if (!customer.address.number) fail('customerNumber', 'Informe o número.');
    if (!customer.address.neighborhood) fail('customerNeighborhood', 'Informe o bairro.');
    if (!customer.address.city) fail('customerCity', 'Informe a cidade.');
  }

  if (firstInvalid) {
    firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
    firstInvalid.focus();
    showCheckoutToast('Confira os campos destacados em vermelho.');
    return false;
  }
  return true;
}

async function handleCheckoutSubmit(e) {
  e.preventDefault();
  const submitBtn = document.getElementById('btnSubmitOrder');
  const btnOriginalText = submitBtn.innerHTML;
  const isPickup = selectedShippingMethod === 'retirada';

  const customer = {
    name: document.getElementById('customerName').value.trim(),
    email: document.getElementById('customerEmail').value.trim(),
    phone: document.getElementById('customerPhone').value.trim(),
    cpf: document.getElementById('customerCpf').value.trim(),
    address: isPickup
      ? { cep: '', street: 'Retirada no Local', number: '-', complement: storeSettings.pickupAddress, neighborhood: '', city: 'Retirada em loja', state: '' }
      : {
          cep: document.getElementById('customerCep').value.trim(),
          street: document.getElementById('customerStreet').value.trim(),
          number: document.getElementById('customerNumber').value.trim(),
          complement: document.getElementById('customerComplement')?.value.trim() || '',
          neighborhood: document.getElementById('customerNeighborhood').value.trim(),
          city: document.getElementById('customerCity').value.trim(),
          state: document.getElementById('customerState')?.value.trim() || ''
        }
  };

  if (!validateCheckoutFields(customer, isPickup)) {
    return;
  }

  localStorage.setItem(CONFIG.STORAGE_KEYS.CUSTOMER, JSON.stringify(customer));

  const payload = {
    customer,
    paymentMethod: selectedPaymentMethod,
    installments: selectedPaymentMethod === 'credit_card' ? selectedInstallments : 1,
    shippingMethod: selectedShippingMethod,
    couponCode: appliedCouponCode,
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
      } else if (selectedPaymentMethod === 'boleto' && result.boleto) {
        showBoletoModal(result);
        submitBtn.disabled = false;
        submitBtn.innerHTML = btnOriginalText;
      } else {
        window.location.href = 'pedido-sucesso.html';
      }
    }
  } catch (err) {
    showCheckoutToast(`Erro ao processar pagamento: ${err.message}`);
    submitBtn.disabled = false;
    submitBtn.innerHTML = btnOriginalText;
  }
}

function stopPixCountdown() {
  if (pixCountdownInterval) {
    clearInterval(pixCountdownInterval);
    pixCountdownInterval = null;
  }
}

function showPixModal(orderResult) {
  stopPixCountdown();
  const modal = document.getElementById('pixSuccessModal');
  const qrImg = document.getElementById('pixQrCodeImg');
  const copyInput = document.getElementById('pixCopyCodeInput');
  const copyBtn = document.getElementById('btnCopyPix');
  const amountEl = document.getElementById('pixModalAmount');
  const savingsEl = document.getElementById('pixModalSavings');
  const receiverEl = document.getElementById('pixModalReceiver');
  const orderIdEl = document.getElementById('pixModalOrderId');
  const simBadge = document.getElementById('pixSimBadge');
  const countdownBox = document.getElementById('pixCountdownBox');
  const timerEl = document.getElementById('pixCountdownTimer');
  const expiryRuleNote = document.getElementById('pixExpiryRuleNote');
  const btnApprove = document.getElementById('btnPixFinished');
  const btnKeepPending = document.getElementById('btnPixKeepPending');
  const btnSimExpire = document.getElementById('btnPixSimulateExpire');

  if (qrImg) {
    qrImg.src = orderResult.pix.qrCodeImage;
    qrImg.onerror = () => { qrImg.src = CONFIG.PLACEHOLDER_IMAGE; };
  }
  if (copyInput) copyInput.value = orderResult.pix.copyAndPaste;
  if (amountEl) amountEl.textContent = formatBRL(orderResult.total);
  if (savingsEl) {
    const disc = Number(orderResult.orderData?.pricing?.discount || 0);
    const pct = Number(orderResult.orderData?.pricing?.pixDiscountPercent || 0);
    savingsEl.textContent = disc > 0 ? `Desconto de ${pct}% aplicado (-${formatBRL(disc)})` : '';
  }
  if (receiverEl) receiverEl.textContent = orderResult.pix.receiver || 'DEX IMPORTS';
  if (orderIdEl) orderIdEl.textContent = orderResult.orderId || '';
  if (simBadge) simBadge.textContent = orderResult.pix.simulationNotice || 'Pagamento simulado — prévia';
  if (expiryRuleNote) {
    expiryRuleNote.textContent = orderResult.pix.autoCancelRestock
      ? '• Não pago = cancelamento automático + devolução de estoque'
      : '• Não pago = expirado para revisão';
  }

  // Reabilita botões caso modal seja reutilizado
  if (btnApprove) {
    btnApprove.disabled = false;
    btnApprove.style.display = '';
  }
  if (btnSimExpire) btnSimExpire.style.display = '';
  countdownBox?.classList.remove('is-expired', 'is-warning');

  const handlePixExpired = async () => {
    stopPixCountdown();
    await API.simulatePaymentWebhook(orderResult.orderId, 'expire');
    countdownBox?.classList.add('is-expired');
    if (timerEl) timerEl.textContent = '00:00 (EXPIRADO)';
    if (expiryRuleNote) {
      expiryRuleNote.textContent = orderResult.pix.autoCancelRestock
        ? '• Pedido cancelado e estoque devolvido automaticamente'
        : '• Pedido expirado';
    }
    if (btnApprove) btnApprove.style.display = 'none';
    if (btnSimExpire) btnSimExpire.style.display = 'none';
    showCheckoutToast('Pix expirado: pedido cancelado e estoque devolvido.');
  };

  // Contador regressivo de expiração real
  const expiresMs = new Date(orderResult.pix.expiresAt || Date.now() + 30 * 60 * 1000).getTime();
  const renderTick = () => {
    const remainingSec = Math.max(0, Math.floor((expiresMs - Date.now()) / 1000));
    const hrs = Math.floor(remainingSec / 3600);
    const mins = Math.floor((remainingSec % 3600) / 60);
    const secs = remainingSec % 60;
    const formatted = hrs > 0
      ? `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
      : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    if (timerEl) timerEl.textContent = formatted;
    if (remainingSec <= 120 && remainingSec > 0) {
      countdownBox?.classList.add('is-warning');
    }
    if (remainingSec <= 0) {
      handlePixExpired();
    }
  };
  renderTick();
  pixCountdownInterval = setInterval(renderTick, 1000);

  if (copyBtn) {
    copyBtn.onclick = async () => {
      try { await navigator.clipboard.writeText(copyInput.value); }
      catch { copyInput.select(); document.execCommand('copy'); }
      copyBtn.innerHTML = `<i class="fa-solid fa-check"></i> Copiado!`;
      setTimeout(() => { copyBtn.innerHTML = `<i class="fa-solid fa-copy"></i> Copiar Código PIX`; }, 2500);
    };
  }

  if (btnApprove) {
    btnApprove.onclick = async () => {
      stopPixCountdown();
      await API.simulatePaymentWebhook(orderResult.orderId, 'approve');
      window.location.href = 'pedido-sucesso.html';
    };
  }

  if (btnKeepPending) {
    btnKeepPending.onclick = () => {
      stopPixCountdown();
      window.location.href = 'pedido-sucesso.html';
    };
  }

  if (btnSimExpire) {
    btnSimExpire.onclick = () => handlePixExpired();
  }

  modal?.classList.add('open');
}

function showBoletoModal(orderResult) {
  const modal = document.getElementById('boletoSuccessModal');
  const lineInput = document.getElementById('boletoLineInput');
  const copyBtn = document.getElementById('btnCopyBoleto');
  const amountEl = document.getElementById('boletoModalAmount');
  const dueEl = document.getElementById('boletoDueDate');
  const ordEl = document.getElementById('boletoModalOrderId');
  const simBadge = document.getElementById('boletoSimBadge');

  if (lineInput) lineInput.value = orderResult.boleto.digitableLine;
  if (amountEl) amountEl.textContent = formatBRL(orderResult.total);
  if (dueEl) dueEl.textContent = orderResult.boleto.dueDate;
  if (ordEl) ordEl.textContent = orderResult.orderId;
  if (simBadge) simBadge.textContent = orderResult.boleto.simulationNotice || 'Pagamento simulado — prévia';

  if (copyBtn) {
    copyBtn.onclick = async () => {
      try { await navigator.clipboard.writeText(lineInput.value); }
      catch { lineInput.select(); document.execCommand('copy'); }
      copyBtn.innerHTML = `<i class="fa-solid fa-check"></i> Copiado!`;
      setTimeout(() => { copyBtn.innerHTML = `<i class="fa-solid fa-copy"></i> Copiar`; }, 2200);
    };
  }

  document.getElementById('btnBoletoApprove').onclick = async () => {
    await API.simulatePaymentWebhook(orderResult.orderId, 'approve');
    window.location.href = 'pedido-sucesso.html';
  };

  document.getElementById('btnBoletoKeepPending').onclick = () => {
    window.location.href = 'pedido-sucesso.html';
  };

  modal?.classList.add('open');
}

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
