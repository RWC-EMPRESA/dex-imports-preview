import { CONFIG } from '../js/config.js';
import { API, resolveAssetPath } from '../js/api.js';

let productsCache = [];
let ordersCache = [];
let editingPhotos = []; // array de strings (dataUrl ou caminho)

document.addEventListener('DOMContentLoaded', async () => {
  // Proteção de rota: exige sessão autenticada
  if (!API.isAdminAuthenticated()) {
    window.location.href = 'login/';
    return;
  }

  initCategorySelect();
  initNavigationAndEvents();
  await loadAllData();
});

function initCategorySelect() {
  const select = document.getElementById('prodCategory');
  if (!select) return;
  select.innerHTML = CONFIG.CATEGORIES.map(
    c => `<option value="${c.id}">${c.label}</option>`
  ).join('');
}

function initNavigationAndEvents() {
  // Sair
  document.getElementById('btnAdminLogout')?.addEventListener('click', () => {
    API.adminLogout();
    window.location.href = 'login/';
  });

  // Abas
  document.querySelectorAll('.admin-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.panel-section').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      const tab = btn.getAttribute('data-tab');
      document.getElementById(`tab-${tab}`)?.classList.add('active');
    });
  });

  // Filtros de Produtos
  document.getElementById('adminSearchProduct')?.addEventListener('input', renderProductsList);
  document.getElementById('adminFilterStatus')?.addEventListener('change', renderProductsList);

  // Adicionar Produto
  document.getElementById('btnAddProduct')?.addEventListener('click', () => openProductEditor(null));

  // Fechar Modal Produto
  document.getElementById('closeProductEditorBtn')?.addEventListener('click', closeProductEditor);
  document.getElementById('productEditorModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'productEditorModal') closeProductEditor();
  });

  // Upload de Fotos
  const fileInput = document.getElementById('prodPhotoFileInput');
  document.getElementById('btnTriggerPhotoUpload')?.addEventListener('click', () => fileInput?.click());
  fileInput?.addEventListener('change', handlePhotoFilesSelected);

  // Adicionar Foto por URL
  document.getElementById('btnAddPhotoUrl')?.addEventListener('click', () => {
    const urlInput = document.getElementById('prodPhotoUrlInput');
    const url = urlInput.value.trim();
    if (!url) return;
    editingPhotos.push(url);
    urlInput.value = '';
    renderPhotosPreview();
  });

  // Salvar Produto
  document.getElementById('productEditorForm')?.addEventListener('submit', handleSaveProduct);

  // Atualizar Pedidos
  document.getElementById('btnRefreshOrders')?.addEventListener('click', async () => {
    await loadOrders();
    showAdminToast('Lista de pedidos atualizada!');
  });

  // Salvar Configurações da Loja
  document.getElementById('storeSettingsForm')?.addEventListener('submit', handleSaveSettings);

  // Trocar Senha
  document.getElementById('changePasswordForm')?.addEventListener('submit', handleChangePassword);
}

async function loadAllData() {
  await Promise.all([loadProducts(), loadOrders(), loadSettings()]);
  updateStats();
}

async function loadProducts() {
  const res = await API.adminGetProducts();
  productsCache = res.data || [];

  const modeTitle = document.getElementById('storageModeTitle');
  const modeDesc = document.getElementById('storageModeDesc');
  if (modeTitle && modeDesc) {
    if (res.mode === 'backend') {
      modeTitle.textContent = 'Backend conectado:';
      modeDesc.textContent = 'Alterações salvas diretamente no servidor e refletidas na loja imediatamente.';
    } else {
      modeTitle.textContent = 'Modo prévia ativo:';
      modeDesc.textContent = 'Alterações salvas localmente neste navegador aparecem na vitrine na hora (estrutura pronta para Supabase em produção).';
    }
  }

  renderProductsList();
  updateStats();
}

async function loadOrders() {
  ordersCache = await API.adminGetOrders();
  renderOrdersList();
  updateStats();
}

async function loadSettings() {
  const s = await API.getSettings();
  const name = s.storeName || CONFIG.STORE_NAME;
  const words = name.trim().split(/\s+/);
  const firstEl = document.getElementById('adminBrandFirst');
  const restEl = document.getElementById('adminBrandRest');
  if (firstEl) firstEl.textContent = words[0] || 'DEX';
  if (restEl) restEl.textContent = words.slice(1).join(' ') || 'IMPORTS';

  setVal('setStoreName', s.storeName);
  setVal('setWhatsapp', s.whatsapp);
  setVal('setInstagram', s.instagram);
  setVal('setNoticeBar', s.noticeBar);
  setVal('setHeroBadge', s.heroBadge);
  setVal('setHeroTitle1', s.heroTitleLine1);
  setVal('setHeroTitle2', s.heroTitleLine2);
  setVal('setHeroSubtitle', s.heroSubtitle);
}

function updateStats() {
  const activeCount = productsCache.filter(p => p.active !== false).length;
  const hiddenCount = productsCache.length - activeCount;
  const totalRevenue = ordersCache.reduce(
    (sum, o) => sum + Number(o.pricing?.total ?? o.total ?? 0),
    0
  );

  setText('statActiveProducts', activeCount);
  setText('statHiddenProducts', hiddenCount);
  setText('statTotalOrders', ordersCache.length);
  setText('statTotalRevenue', `R$ ${totalRevenue.toFixed(2).replace('.', ',')}`);
  setText('tabProductsCount', productsCache.length);
  setText('tabOrdersCount', ordersCache.length);
}

// ========================================================
// PRODUTOS: LISTAGEM, EDIÇÃO, UPLOAD E EXCLUSÃO
// ========================================================
function renderProductsList() {
  const container = document.getElementById('adminProductsList');
  if (!container) return;

  const term = (document.getElementById('adminSearchProduct')?.value || '').trim().toLowerCase();
  const statusFilter = document.getElementById('adminFilterStatus')?.value || 'todos';

  let list = [...productsCache];
  if (statusFilter === 'ativos') list = list.filter(p => p.active !== false);
  if (statusFilter === 'ocultos') list = list.filter(p => p.active === false);
  if (term) {
    list = list.filter(
      p =>
        (p.name || '').toLowerCase().includes(term) ||
        (p.category || '').toLowerCase().includes(term) ||
        (p.league || '').toLowerCase().includes(term)
    );
  }

  if (list.length === 0) {
    container.innerHTML = `
      <div class="admin-card" style="grid-column: 1 / -1; text-align: center; padding: 36px 20px;">
        <p style="color: var(--muted); font-weight: 700;">Nenhum produto encontrado. Clique em "Adicionar produto" para cadastrar.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = list
    .map(p => {
      const isHidden = p.active === false;
      const thumb = resolveAssetPath(p.images?.[0], 1);
      const catLabel = CONFIG.CATEGORIES.find(c => c.id === (p.category || p.league))?.label || (p.category || 'Geral');
      const price = Number(p.price || 0).toFixed(2).replace('.', ',');
      const orig = p.originalPrice && Number(p.originalPrice) > Number(p.price)
        ? `R$ ${Number(p.originalPrice).toFixed(2).replace('.', ',')}`
        : '';

      return `
        <article class="product-admin-card ${isHidden ? 'is-hidden' : ''}" data-id="${p.id}">
          <img src="${thumb}" alt="${escapeHtml(p.name)}" class="product-admin-thumb" onerror="this.src='../${CONFIG.PLACEHOLDER_IMAGE}'" />
          <div class="product-admin-body">
            <div class="product-admin-badges">
              <span class="pill-badge ${isHidden ? 'pill-hidden' : 'pill-active'}">${isHidden ? 'Oculto' : 'Ativo'}</span>
              <span class="pill-badge pill-cat">${escapeHtml(catLabel)}</span>
              ${p.featured ? '<span class="pill-badge pill-featured"><i class="fa-solid fa-star"></i> Destaque</span>' : ''}
            </div>
            <h3 class="product-admin-name">${escapeHtml(p.name)}</h3>
            <div class="product-admin-price">
              <span>R$ ${price}</span>
              ${orig ? `<span class="old">${orig}</span>` : ''}
            </div>
            <div class="product-admin-sizes">
              Tamanhos: <strong>${(p.sizes || []).join(', ') || 'Padrão'}</strong> • ${(p.images || []).length} foto(s)
            </div>
            <div class="product-admin-actions">
              <button type="button" class="btn-outline-admin" data-edit="${p.id}">
                <i class="fa-solid fa-pen"></i> Editar
              </button>
              <button type="button" class="btn-outline-admin" data-toggle="${p.id}">
                <i class="fa-solid ${isHidden ? 'fa-eye' : 'fa-eye-slash'}"></i> ${isHidden ? 'Mostrar' : 'Ocultar'}
              </button>
              <button type="button" class="btn-danger-admin" data-delete="${p.id}">
                <i class="fa-solid fa-trash"></i> Excluir
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  container.querySelectorAll('[data-edit]').forEach(btn => {
    btn.addEventListener('click', () => {
      const prod = productsCache.find(p => p.id === btn.getAttribute('data-edit'));
      if (prod) openProductEditor(prod);
    });
  });

  container.querySelectorAll('[data-toggle]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-toggle');
      const updated = await API.adminToggleProduct(id);
      await loadProducts();
      showAdminToast(updated?.active === false ? 'Produto ocultado da vitrine.' : 'Produto visível na vitrine!');
    });
  });

  container.querySelectorAll('[data-delete]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.getAttribute('data-delete');
      const prod = productsCache.find(p => p.id === id);
      if (!confirm(`Tem certeza que deseja excluir "${prod?.name || 'este produto'}"? Esta ação não pode ser desfeita.`)) {
        return;
      }
      await API.adminDeleteProduct(id);
      await loadProducts();
      showAdminToast('Produto excluído com sucesso.');
    });
  });
}

function openProductEditor(product) {
  const modal = document.getElementById('productEditorModal');
  const heading = document.getElementById('productModalHeading');

  const isEdit = Boolean(product);
  heading.textContent = isEdit ? 'Editar Produto' : 'Adicionar Novo Produto';

  setVal('prodId', isEdit ? product.id : '');
  setVal('prodName', isEdit ? product.name : '');
  setVal('prodDesc', isEdit ? product.description || '' : '');
  setVal('prodPrice', isEdit ? product.price : '');
  setVal('prodOriginalPrice', isEdit && product.originalPrice ? product.originalPrice : '');
  setVal('prodCategory', isEdit ? (product.category || product.league || 'brasileirao') : 'brasileirao');
  setVal('prodTag', isEdit ? (product.tag || '') : '');

  document.getElementById('prodFeatured').checked = isEdit ? Boolean(product.featured) : true;
  document.getElementById('prodActive').checked = isEdit ? product.active !== false : true;

  // Tamanhos e estoque opcional por tamanho
  const selectedSizes = isEdit && Array.isArray(product.sizes) ? product.sizes : ['P', 'M', 'G', 'GG'];
  const stockBySize = (isEdit && product.stockBySize) || {};
  renderSizesEditor(selectedSizes, stockBySize);

  // Fotos
  editingPhotos = isEdit && Array.isArray(product.images) ? [...product.images] : [];
  renderPhotosPreview();

  modal?.classList.add('open');
}

function closeProductEditor() {
  document.getElementById('productEditorModal')?.classList.remove('open');
}

function renderSizesEditor(selectedSizes, stockBySize) {
  const grid = document.getElementById('sizesEditorGrid');
  if (!grid) return;

  grid.innerHTML = CONFIG.SIZES_PRESET.map(size => {
    const checked = selectedSizes.includes(size);
    const stockVal = stockBySize[size] !== undefined ? stockBySize[size] : '';
    return `
      <div class="size-stock-box ${checked ? 'checked' : ''}" data-size-box="${size}">
        <label class="size-check-label">
          <input type="checkbox" class="size-checkbox" value="${size}" ${checked ? 'checked' : ''}>
          Tamanho ${size}
        </label>
        <input type="number" class="size-stock-input" data-stock-for="${size}" min="0" placeholder="Estoque (opc.)" value="${stockVal}">
      </div>
    `;
  }).join('');

  grid.querySelectorAll('.size-checkbox').forEach(chk => {
    chk.addEventListener('change', () => {
      chk.closest('.size-stock-box')?.classList.toggle('checked', chk.checked);
    });
  });
}

async function handlePhotoFilesSelected(e) {
  const files = Array.from(e.target.files || []);
  if (!files.length) return;

  const btn = document.getElementById('btnTriggerPhotoUpload');
  const origHtml = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> Enviando...';

  try {
    for (const file of files) {
      const url = await API.adminUploadImage(file);
      editingPhotos.push(url);
    }
    renderPhotosPreview();
    showAdminToast(`${files.length} foto(s) adicionada(s)!`);
  } catch (err) {
    alert(`Erro ao enviar foto: ${err.message}`);
  } finally {
    btn.disabled = false;
    btn.innerHTML = origHtml;
    e.target.value = '';
  }
}

function renderPhotosPreview() {
  const grid = document.getElementById('photosPreviewGrid');
  if (!grid) return;

  if (editingPhotos.length === 0) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; font-size: 12px; color: var(--muted); text-align: center; padding: 10px;">
        Nenhuma foto enviada ainda. Se salvar sem foto, será usado o placeholder oficial da DEX IMPORTS.
      </div>
    `;
    return;
  }

  grid.innerHTML = editingPhotos
    .map((src, idx) => {
      const resolved = resolveAssetPath(src, 1);
      const isMain = idx === 0;
      return `
        <div class="photo-preview-item ${isMain ? 'is-main' : ''}">
          <img src="${resolved}" alt="Foto ${idx + 1}" onerror="this.src='../${CONFIG.PLACEHOLDER_IMAGE}'" />
          <div class="photo-preview-btns">
            <button type="button" class="btn-set-main" data-main-idx="${idx}" title="Definir como foto principal">
              <i class="fa-solid fa-star"></i> ${isMain ? 'Principal' : 'Usar capa'}
            </button>
            <button type="button" class="btn-del-photo" data-del-idx="${idx}" title="Remover foto">
              <i class="fa-solid fa-xmark"></i>
            </button>
          </div>
        </div>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-main-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-main-idx'));
      if (idx > 0 && idx < editingPhotos.length) {
        const [picked] = editingPhotos.splice(idx, 1);
        editingPhotos.unshift(picked);
        renderPhotosPreview();
        showAdminToast('Foto principal atualizada!');
      }
    });
  });

  grid.querySelectorAll('[data-del-idx]').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-del-idx'));
      editingPhotos.splice(idx, 1);
      renderPhotosPreview();
    });
  });
}

async function handleSaveProduct(e) {
  e.preventDefault();

  const existingId = document.getElementById('prodId').value.trim() || null;
  const name = document.getElementById('prodName').value.trim();
  const description = document.getElementById('prodDesc').value.trim();
  const price = parseFloat(document.getElementById('prodPrice').value);
  const origRaw = document.getElementById('prodOriginalPrice').value;
  const originalPrice = origRaw ? parseFloat(origRaw) : null;
  const category = document.getElementById('prodCategory').value;
  const tag = document.getElementById('prodTag').value.trim();
  const featured = document.getElementById('prodFeatured').checked;
  const active = document.getElementById('prodActive').checked;

  const sizes = [];
  const stockBySize = {};
  document.querySelectorAll('.size-checkbox:checked').forEach(chk => {
    const s = chk.value;
    sizes.push(s);
    const stInput = document.querySelector(`[data-stock-for="${s}"]`);
    if (stInput && stInput.value !== '') {
      stockBySize[s] = Math.max(0, parseInt(stInput.value, 10) || 0);
    }
  });

  if (!name || isNaN(price) || price <= 0) {
    alert('Preencha o nome e um preço válido maior que zero.');
    return;
  }

  if (sizes.length === 0) {
    alert('Selecione pelo menos um tamanho disponível.');
    return;
  }

  const payload = {
    name,
    description,
    price,
    originalPrice,
    category,
    league: category,
    tags: [category],
    tag: tag || CONFIG.CATEGORIES.find(c => c.id === category)?.label || 'DEX IMPORTS',
    sizes,
    stockBySize,
    images: editingPhotos.length ? editingPhotos : [CONFIG.PLACEHOLDER_IMAGE],
    featured,
    active
  };

  try {
    await API.adminSaveProduct(payload, existingId);
    closeProductEditor();
    await loadProducts();
    showAdminToast(existingId ? 'Produto atualizado na vitrine!' : 'Produto adicionado e publicado na vitrine!');
  } catch (err) {
    alert(`Erro ao salvar produto: ${err.message}`);
  }
}

// ========================================================
// PEDIDOS RECEBIDOS
// ========================================================
function renderOrdersList() {
  const container = document.getElementById('adminOrdersList');
  if (!container) return;

  if (ordersCache.length === 0) {
    container.innerHTML = `
      <div class="admin-card" style="text-align: center; padding: 36px 20px;">
        <p style="color: var(--muted); font-weight: 700;">Nenhum pedido recebido ainda. Faça um pedido de teste na loja para visualizar aqui.</p>
      </div>
    `;
    return;
  }

  const statusSteps = [
    { key: 'novo', label: 'Novo' },
    { key: 'pago', label: 'Pago' },
    { key: 'enviado', label: 'Enviado' },
    { key: 'entregue', label: 'Entregue' }
  ];

  container.innerHTML = ordersCache
    .map(order => {
      const currentStatus = ['novo', 'pago', 'enviado', 'entregue'].includes(order.status) ? order.status : 'novo';
      const total = Number(order.pricing?.total ?? order.total ?? 0).toFixed(2).replace('.', ',');
      const pmLabel = order.paymentMethod === 'credit_card' ? 'Cartão de Crédito' : 'PIX (-5%)';
      const dateStr = order.createdAt
        ? new Date(order.createdAt).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })
        : '';
      const items = order.items || order.pricing?.verifiedItems || [];

      return `
        <article class="order-admin-card">
          <div class="order-card-top">
            <div>
              <span class="order-code">${escapeHtml(order.orderId)}</span>
              <span style="font-size: 11px; color: var(--muted); margin-left: 8px;">${dateStr}</span>
              ${order.isSimulated ? '<span class="pill-badge pill-featured" style="margin-left: 6px;">Simulação prévia</span>' : ''}
            </div>
            <span class="pill-badge status-badge-${currentStatus}">${currentStatus.toUpperCase()}</span>
          </div>

          <div class="order-meta-grid">
            <div class="order-block">
              <h4>Cliente</h4>
              <p>${escapeHtml(order.customer?.name || 'Não informado')}</p>
              <p style="font-size: 12px; color: var(--muted); font-weight: 500;">
                ${escapeHtml(order.customer?.phone || '')} ${order.customer?.email ? `• ${escapeHtml(order.customer.email)}` : ''}
              </p>
            </div>
            <div class="order-block">
              <h4>Forma de Pagamento</h4>
              <p>${pmLabel}</p>
            </div>
            <div class="order-block">
              <h4>Total do Pedido</h4>
              <p style="font-size: 17px; font-weight: 900; color: var(--neon-dark);">R$ ${total}</p>
            </div>
          </div>

          <div class="order-items-mini">
            ${items
              .map(
                it => `
              <div>
                <strong>${it.quantity}x</strong> ${escapeHtml(it.name)} — <strong>Tam. ${escapeHtml(it.size)}</strong>
                ${it.customization ? ` <em>(${escapeHtml(it.customization.name || '')} #${escapeHtml(it.customization.number || '')})</em>` : ''}
              </div>
            `
              )
              .join('')}
          </div>

          <div class="order-status-bar">
            <span style="font-size: 12px; font-weight: 800; color: var(--muted);">Alterar status:</span>
            <div class="status-pills-group">
              ${statusSteps
                .map(
                  st => `
                <button type="button" class="status-step-btn ${st.key === currentStatus ? 'active' : ''}" data-order-id="${escapeHtml(order.orderId)}" data-next-status="${st.key}">
                  ${st.label}
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        </article>
      `;
    })
    .join('');

  container.querySelectorAll('[data-order-id]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const orderId = btn.getAttribute('data-order-id');
      const nextStatus = btn.getAttribute('data-next-status');
      await API.adminUpdateOrderStatus(orderId, nextStatus);
      await loadOrders();
      showAdminToast(`Pedido ${orderId} atualizado para "${nextStatus.toUpperCase()}"!`);
    });
  });
}

// ========================================================
// CONFIGURAÇÕES DA LOJA & SENHA
// ========================================================
async function handleSaveSettings(e) {
  e.preventDefault();
  const data = {
    storeName: document.getElementById('setStoreName').value.trim() || 'DEX IMPORTS',
    whatsapp: document.getElementById('setWhatsapp').value.replace(/\D/g, ''),
    instagram: document.getElementById('setInstagram').value.trim(),
    noticeBar: document.getElementById('setNoticeBar').value.trim(),
    heroBadge: document.getElementById('setHeroBadge').value.trim(),
    heroTitleLine1: document.getElementById('setHeroTitle1').value.trim(),
    heroTitleLine2: document.getElementById('setHeroTitle2').value.trim(),
    heroSubtitle: document.getElementById('setHeroSubtitle').value.trim()
  };

  await API.adminSaveSettings(data);
  await loadSettings();
  showAdminToast('Configurações da loja salvas e publicadas!');
}

async function handleChangePassword(e) {
  e.preventDefault();
  const currentPassword = document.getElementById('curPassword').value;
  const newPassword = document.getElementById('newPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  if (newPassword !== confirmPassword) {
    alert('A confirmação da nova senha não confere.');
    return;
  }

  try {
    await API.adminChangePassword(currentPassword, newPassword);
    e.target.reset();
    showAdminToast('Senha atualizada com sucesso!');
  } catch (err) {
    alert(err.message);
  }
}

// Helpers
function setVal(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val ?? '';
}

function setText(id, val) {
  const el = document.getElementById(id);
  if (el) el.textContent = val;
}

function showAdminToast(message) {
  const el = document.getElementById('adminToast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('show'), 3200);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
