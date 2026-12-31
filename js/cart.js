import { CONFIG } from './config.js';
import { resolveAssetPath } from './api.js';

function getFreeShippingThreshold() {
  try {
    const s = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.SETTINGS) || '{}');
    if (s.freeShippingThreshold !== undefined) return Number(s.freeShippingThreshold);
  } catch { /* ignore */ }
  return CONFIG.FREE_SHIPPING_THRESHOLD;
}

function getDefaultShippingCost() {
  try {
    const s = JSON.parse(localStorage.getItem(CONFIG.STORAGE_KEYS.SETTINGS) || '{}');
    if (s.fixedShippingCost !== undefined) return Number(s.fixedShippingCost);
  } catch { /* ignore */ }
  return CONFIG.DEFAULT_SHIPPING_COST;
}

class CartManager {
  constructor() {
    this.items = this.loadCart();
    this.listeners = [];
  }

  loadCart() {
    try {
      const data = localStorage.getItem(CONFIG.STORAGE_KEYS.CART);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  saveCart() {
    localStorage.setItem(CONFIG.STORAGE_KEYS.CART, JSON.stringify(this.items));
    this.renderDrawer();
    this.notify();
  }

  subscribe(callback) {
    this.listeners.push(callback);
  }

  notify() {
    this.listeners.forEach(cb => cb(this.items));
  }

  addItem(product, size, customization = null, quantity = 1) {
    if (!size) {
      showInlineCartToast('Selecione um tamanho antes de adicionar à sacola.');
      return false;
    }

    if (product.stockBySize && product.stockBySize[size] !== undefined && Number(product.stockBySize[size]) <= 0) {
      showInlineCartToast(`O tamanho ${size} está esgotado. Escolha outro tamanho.`);
      return false;
    }

    const customObj =
      customization && typeof customization === 'object' && (customization.name || customization.number)
        ? { name: String(customization.name || '').trim().toUpperCase(), number: String(customization.number || '').trim() }
        : null;

    const customKey = customObj ? `${customObj.name}-${customObj.number}` : 'none';
    const existing = this.items.find(
      it => it.productId === product.id && it.size === size && (it.customKey || 'none') === customKey
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({
        productId: product.id,
        name: product.name,
        price: Number(product.price),
        image: product.images?.[0] || CONFIG.PLACEHOLDER_IMAGE,
        size,
        color: product.colors?.[0]?.name || 'Oficial',
        customKey,
        customization: customObj,
        quantity
      });
    }

    this.saveCart();
    this.openDrawer();
    return true;
  }

  updateQuantity(productId, size, customKey = 'none', newQuantity = 1) {
    const item = this.items.find(
      it => it.productId === productId && it.size === size && (it.customKey || 'none') === customKey
    );
    if (!item) return;
    if (newQuantity <= 0) {
      this.removeItem(productId, size, customKey);
    } else {
      item.quantity = newQuantity;
      this.saveCart();
    }
  }

  removeItem(productId, size, customKey = 'none') {
    this.items = this.items.filter(
      it => !(it.productId === productId && it.size === size && (it.customKey || 'none') === customKey)
    );
    this.saveCart();
  }

  clear() {
    this.items = [];
    this.saveCart();
  }

  getItemCount() {
    return this.items.reduce((acc, it) => acc + it.quantity, 0);
  }

  getSubtotal() {
    return this.items.reduce((acc, it) => acc + it.price * it.quantity, 0);
  }

  getShipping() {
    const subtotal = this.getSubtotal();
    if (subtotal === 0) return 0;
    return subtotal >= getFreeShippingThreshold() ? 0 : getDefaultShippingCost();
  }

  getTotal() {
    return this.getSubtotal() + this.getShipping();
  }

  openDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer && overlay) {
      drawer.classList.add('open');
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
  }

  closeDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer && overlay) {
      drawer.classList.remove('open');
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }
  }

  renderDrawer() {
    const container = document.getElementById('cartItemsContainer');
    const emptyState = document.getElementById('cartEmptyState');
    const footer = document.getElementById('cartFooter');
    const badge = document.getElementById('cartBadgeCount');
    const subtotalEl = document.getElementById('cartSubtotalValue');
    const shippingBar = document.getElementById('freeShippingBar');
    const shippingText = document.getElementById('freeShippingText');
    const freeThreshold = getFreeShippingThreshold();

    const count = this.getItemCount();
    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? 'flex' : 'none';
    }

    if (!container) return;

    if (this.items.length === 0) {
      if (emptyState) emptyState.style.display = 'flex';
      if (footer) footer.style.display = 'none';
      container.innerHTML = '';
      if (shippingBar) shippingBar.style.width = '0%';
      if (shippingText) {
        shippingText.innerHTML = `Faltam <strong>R$ ${freeThreshold.toFixed(2).replace('.', ',')}</strong> para FRETE GRÁTIS!`;
      }
      return;
    }

    if (emptyState) emptyState.style.display = 'none';
    if (footer) footer.style.display = 'block';

    const subtotal = this.getSubtotal();
    if (subtotalEl) {
      subtotalEl.textContent = `R$ ${subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    }

    if (shippingBar && shippingText) {
      const pct = freeThreshold > 0 ? Math.min(100, (subtotal / freeThreshold) * 100) : 100;
      shippingBar.style.width = `${pct}%`;
      if (subtotal >= freeThreshold) {
        shippingText.innerHTML = '🎉 Parabéns! Você ganhou <strong>FRETE GRÁTIS</strong>!';
      } else {
        const remaining = (freeThreshold - subtotal).toFixed(2).replace('.', ',');
        shippingText.innerHTML = `Faltam <strong>R$ ${remaining}</strong> para ganhar Frete Grátis!`;
      }
    }

    container.innerHTML = this.items.map((item, idx) => {
      const imgSrc = resolveAssetPath(item.image, 0);
      return `
        <div class="cart-item" data-idx="${idx}">
          <img src="${imgSrc}" alt="${escapeHtml(item.name)}" class="cart-item-img" onerror="this.src='${CONFIG.PLACEHOLDER_IMAGE}'" />
          <div class="cart-item-info">
            <div class="cart-item-header">
              <h4 class="cart-item-title">${escapeHtml(item.name)}</h4>
              <button type="button" class="cart-item-remove" data-action="remove" data-idx="${idx}" title="Remover item">
                <i class="fa-solid fa-trash-can"></i>
              </button>
            </div>
            <div class="cart-item-specs">
              <span>Tam: <strong>${escapeHtml(item.size)}</strong></span>
              ${item.customization ? `<span> • Personalizada: <strong>${escapeHtml(item.customization.name || '')} ${item.customization.number ? '#' + escapeHtml(item.customization.number) : ''}</strong></span>` : ''}
            </div>
            <div class="cart-item-bottom">
              <div class="quantity-controller">
                <button type="button" class="qty-btn" data-action="dec" data-idx="${idx}" aria-label="Diminuir quantidade">-</button>
                <span class="qty-value">${item.quantity}</span>
                <button type="button" class="qty-btn" data-action="inc" data-idx="${idx}" aria-label="Aumentar quantidade">+</button>
              </div>
              <span class="cart-item-price">R$ ${(item.price * item.quantity).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-idx'));
        const action = btn.getAttribute('data-action');
        const current = this.items[idx];
        if (!current) return;
        const key = current.customKey || 'none';
        if (action === 'remove') this.removeItem(current.productId, current.size, key);
        else if (action === 'inc') this.updateQuantity(current.productId, current.size, key, current.quantity + 1);
        else if (action === 'dec') this.updateQuantity(current.productId, current.size, key, current.quantity - 1);
      });
    });
  }
}

function showInlineCartToast(message) {
  if (typeof document === 'undefined') return;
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

function escapeHtml(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

export const cart = new CartManager();
if (typeof window !== 'undefined') window.cart = cart;
