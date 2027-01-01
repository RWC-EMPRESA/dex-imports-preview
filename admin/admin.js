import { API, dispatchBrowserPushNotification } from '../js/api.js';
import { CONFIG } from '../js/config.js';
import { renderDashboard } from './modules/dashboard.js';
import { renderProductsSection, renderStockSection } from './modules/products.js';
import { renderOrdersSection, renderCustomersSection, openOrderModalById } from './modules/orders.js';
import { renderCouponsAndPromos, renderVitrineSection, renderCategoriesAndTeams } from './modules/marketing.js';
import { renderShippingAndPayments, renderReviewsAndPages, renderMarketingTools, renderUsersAndStore } from './modules/settings.js';
import { renderPaymentsSection } from './modules/payments.js';
import { renderNotificationsSection, formatRelativeTime } from './modules/notifications.js';

const SECTION_TITLES = {
  dashboard: 'Dashboard & Relatórios',
  pedidos: 'Pedidos',
  produtos: 'Produtos',
  estoque: 'Controle de Estoque',
  clientes: 'Clientes',
  cupons: 'Cupons & Promoções',
  vitrine: 'Banners & Vitrine',
  categorias: 'Categorias & Times',
  avaliacoes: 'Avaliações & Páginas',
  marketing: 'Marketing & WhatsApp',
  pagamentos: 'Pagamentos — Mercado Pago',
  notificacoes: 'Notificações & Alertas',
  frete: 'Frete & Entrega',
  usuarios: 'Usuários, Segurança & Loja'
};

let activeSection = 'dashboard';

export const AdminUI = {
  toast(message) {
    const el = document.getElementById('adminToast');
    if (!el) return;
    el.textContent = message;
    el.classList.add('show');
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove('show'), 3200);
  },

  openModal(title, html, onMount = null) {
    const overlay = document.getElementById('adminGenericModal');
    const titleEl = document.getElementById('genericModalTitle');
    const bodyEl = document.getElementById('genericModalBody');
    if (!overlay || !bodyEl) return;
    titleEl.textContent = title;
    bodyEl.innerHTML = html;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    bodyEl.querySelectorAll('[data-close-modal]').forEach(b => b.addEventListener('click', () => this.closeModal()));
    if (typeof onMount === 'function') onMount(bodyEl);
  },

  closeModal() {
    document.getElementById('adminGenericModal')?.classList.remove('open');
    document.body.style.overflow = '';
  },

  renderPagination(targetEl, { total, page, pageSize, label = 'itens', onPage }) {
    if (!targetEl) return;
    if (total === 0) {
      targetEl.innerHTML = '';
      return;
    }
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const from = (safePage - 1) * pageSize + 1;
    const to = Math.min(safePage * pageSize, total);

    const nums = Array.from({ length: totalPages }, (_, i) => i + 1)
      .map(n => `<button type="button" class="admin-page-btn ${n === safePage ? 'active' : ''}" data-pg="${n}">${n}</button>`)
      .join('');

    targetEl.innerHTML = `
      <div class="admin-pagination-bar">
        <span class="admin-page-summary">Mostrando <strong>${from}–${to}</strong> de <strong>${total}</strong> ${this.esc(label)}</span>
        ${totalPages > 1 ? `
          <div class="admin-page-btns">
            <button type="button" class="admin-page-btn" data-pg="${safePage - 1}" ${safePage <= 1 ? 'disabled' : ''}>
              <i class="fa-solid fa-chevron-left"></i> Anterior
            </button>
            ${nums}
            <button type="button" class="admin-page-btn" data-pg="${safePage + 1}" ${safePage >= totalPages ? 'disabled' : ''}>
              Próxima <i class="fa-solid fa-chevron-right"></i>
            </button>
          </div>
        ` : ''}
      </div>
    `;

    targetEl.querySelectorAll('[data-pg]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = Number(btn.getAttribute('data-pg'));
        if (next >= 1 && next <= totalPages && next !== safePage) {
          onPage(next);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    });
  },

  emptyState({ icon = 'fa-inbox', title = 'Nada por aqui ainda', text = '', ctaLabel = '', ctaId = '' }) {
    return `
      <div class="admin-empty-state">
        <div class="admin-empty-icon"><i class="fa-solid ${icon}"></i></div>
        <h4>${this.esc(title)}</h4>
        ${text ? `<p>${this.esc(text)}</p>` : ''}
        ${ctaLabel ? `<button type="button" class="btn-neon-admin" id="${ctaId}">${this.esc(ctaLabel)}</button>` : ''}
      </div>
    `;
  },

  downloadFile(filename, content, mime = 'text/csv;charset=utf-8;') {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  },

  navigate(section) {
    const session = API.getAdminSession();
    const isOwner = session?.user?.role === 'owner';
    const navBtn = document.querySelector(`.nav-item-btn[data-section="${section}"]`);
    if (navBtn?.getAttribute('data-owner-only') === 'true' && !isOwner) {
      this.toast('Acesso restrito ao nível Dono.');
      return;
    }

    activeSection = section;
    document.querySelectorAll('.nav-item-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-section') === section));
    document.querySelectorAll('.panel-section').forEach(s => s.classList.toggle('active', s.id === `sec-${section}`));

    const titleEl = document.getElementById('topbarPageTitle');
    if (titleEl) titleEl.textContent = SECTION_TITLES[section] || 'Painel';

    closeSidebar();
    renderCurrentSection();
  },

  async refreshBadges() {
    const [{ data: prods }, orders, gw] = await Promise.all([
      API.adminGetProducts(),
      API.adminGetOrders(),
      API.getPaymentGatewayConfig()
    ]);
    const lowStock = API.getLowStockItems();
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('badgeProducts', prods.length);
    set('badgeOrders', orders.filter(o => o.status === 'aguardando_pagamento' || o.status === 'novo' || o.status === 'pago').length);
    set('badgeLowStock', lowStock.length);

    const payDot = document.getElementById('badgePaymentStatus');
    if (payDot) {
      payDot.classList.remove('status-off', 'status-test', 'status-prod');
      if (gw.status === 'connected_production') {
        payDot.classList.add('status-prod');
        payDot.title = 'Mercado Pago: Conectado (produção)';
      } else if (gw.status === 'connected_test') {
        payDot.classList.add('status-test');
        payDot.title = 'Mercado Pago: Conectado (teste)';
      } else {
        payDot.classList.add('status-off');
        payDot.title = 'Mercado Pago: Não conectado';
      }
    }
    this.refreshNotificationBell();
  },

  refreshNotificationBell() {
    const unread = API.getUnreadNotificationsCount();
    const bellBadge = document.getElementById('notifBellBadge');
    const sideBadge = document.getElementById('badgeNotifSidebar');
    if (bellBadge) {
      bellBadge.textContent = unread > 99 ? '99+' : String(unread);
      bellBadge.style.display = unread > 0 ? 'inline-flex' : 'none';
    }
    if (sideBadge) {
      sideBadge.textContent = unread > 99 ? '99+' : String(unread);
      sideBadge.style.display = unread > 0 ? 'inline-block' : 'none';
    }
    if (document.getElementById('notifPopover')?.classList.contains('open')) {
      renderNotificationPopover();
    }
  },

  async requestPushPermission() {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      this.toast('Neste aparelho, adicione o painel à Tela de Início para ativar Push.');
      return 'unsupported';
    }
    try {
      const perm = await Notification.requestPermission();
      refreshPushBanner();
      if (perm === 'granted') {
        this.toast('✓ Push autorizado! Você será avisado na hora quando entrar pedido ou pagamento.');
      } else if (perm === 'denied') {
        this.toast('Push bloqueado no navegador. Libere no cadeado da barra de endereço.');
      }
      return perm;
    } catch {
      return 'default';
    }
  },

  async openOrderById(orderId) {
    if (!orderId) return;
    closeNotifPopover();
    activeSection = 'pedidos';
    document.querySelectorAll('.nav-item-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-section') === 'pedidos'));
    document.querySelectorAll('.panel-section').forEach(s => s.classList.toggle('active', s.id === 'sec-pedidos'));
    const titleEl = document.getElementById('topbarPageTitle');
    if (titleEl) titleEl.textContent = SECTION_TITLES.pedidos;
    closeSidebar();
    const container = document.getElementById('sec-pedidos');
    await renderOrdersSection(container, AdminUI);
    await openOrderModalById(orderId, container, AdminUI);
  },

  esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
};

function closeSidebar() {
  document.getElementById('adminSidebar')?.classList.remove('open');
  document.getElementById('sidebarOverlay')?.classList.remove('open');
  document.body.style.overflow = '';
}

async function renderCurrentSection() {
  await AdminUI.refreshBadges();
  const container = document.getElementById(`sec-${activeSection}`);
  if (!container) return;

  switch (activeSection) {
    case 'dashboard': return renderDashboard(container, AdminUI);
    case 'pedidos': return renderOrdersSection(container, AdminUI);
    case 'produtos': return renderProductsSection(container, AdminUI);
    case 'estoque': return renderStockSection(container, AdminUI);
    case 'clientes': return renderCustomersSection(container, AdminUI);
    case 'cupons': return renderCouponsAndPromos(container, AdminUI);
    case 'vitrine': return renderVitrineSection(container, AdminUI);
    case 'categorias': return renderCategoriesAndTeams(container, AdminUI);
    case 'avaliacoes': return renderReviewsAndPages(container, AdminUI);
    case 'marketing': return renderMarketingTools(container, AdminUI);
    case 'pagamentos': return renderPaymentsSection(container, AdminUI);
    case 'notificacoes': return renderNotificationsSection(container, AdminUI);
    case 'frete': return renderShippingAndPayments(container, AdminUI);
    case 'usuarios': return renderUsersAndStore(container, AdminUI);
  }
}

function closeNotifPopover() {
  document.getElementById('notifPopover')?.classList.remove('open');
}

function renderNotificationPopover() {
  const listEl = document.getElementById('notifPopoverList');
  if (!listEl) return;
  const items = API.getNotifications();

  if (!items.length) {
    listEl.innerHTML = `<div class="notif-empty">Nenhuma notificação por enquanto.</div>`;
    return;
  }

  const iconMap = {
    new_order: { icon: 'fa-bag-shopping', cls: 'is-order' },
    payment_approved: { icon: 'fa-circle-check', cls: 'is-paid' },
    cancelled: { icon: 'fa-ban', cls: 'is-cancel' },
    low_stock: { icon: 'fa-boxes-stacked', cls: 'is-stock' },
    new_review: { icon: 'fa-star', cls: 'is-review' }
  };

  listEl.innerHTML = items.slice(0, 20).map(n => {
    const ic = iconMap[n.type] || { icon: 'fa-bell', cls: 'is-order' };
    return `
      <div class="notif-item ${n.read ? 'is-read' : 'is-unread'}" data-ntf-open="${AdminUI.esc(n.id)}">
        <div class="notif-item-icon ${ic.cls}">
          <i class="fa-solid ${ic.icon}"></i>
        </div>
        <div class="notif-item-body">
          <div class="notif-item-top">
            <strong>${AdminUI.esc(n.title)}</strong>
            <span class="notif-item-time">${formatRelativeTime(n.createdAt)}</span>
          </div>
          <p>${AdminUI.esc(n.body)}</p>
          <div class="notif-item-actions">
            <span class="notif-item-cta">${n.section === 'pedidos' ? 'Abrir pedido →' : n.section === 'estoque' ? 'Ver estoque →' : 'Visualizar →'}</span>
            ${!n.read ? `<button type="button" class="notif-mark-one" data-ntf-read="${AdminUI.esc(n.id)}">Marcar lida</button>` : ''}
          </div>
        </div>
      </div>
    `;
  }).join('');

  listEl.querySelectorAll('[data-ntf-read]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      API.markNotificationRead(btn.getAttribute('data-ntf-read'));
      AdminUI.refreshNotificationBell();
      renderNotificationPopover();
    });
  });

  listEl.querySelectorAll('[data-ntf-open]').forEach(row => {
    row.addEventListener('click', async () => {
      const id = row.getAttribute('data-ntf-open');
      const item = items.find(x => x.id === id);
      if (!item) return;
      API.markNotificationRead(id);
      AdminUI.refreshNotificationBell();
      closeNotifPopover();

      if (item.section === 'pedidos' && item.targetId) {
        await AdminUI.openOrderById(item.targetId);
      } else {
        AdminUI.navigate(item.section || 'dashboard');
      }
    });
  });
}

function refreshPushBanner() {
  const banner = document.getElementById('pushTopbarBanner');
  const msgEl = document.getElementById('pushTopbarBannerMsg');
  const btnEnable = document.getElementById('btnTopbarEnablePush');
  if (!banner) return;

  if (sessionStorage.getItem('dex_push_banner_dismissed') === '1') {
    banner.style.display = 'none';
    return;
  }

  if (typeof window === 'undefined' || !('Notification' in window)) {
    banner.style.display = 'flex';
    if (msgEl) msgEl.innerHTML = '<strong>Instale o painel no celular:</strong> adicione à Tela de Início para receber avisos de pedidos em tempo real.';
    if (btnEnable) btnEnable.style.display = 'none';
    return;
  }

  if (Notification.permission === 'granted') {
    banner.style.display = 'none';
  } else if (Notification.permission === 'denied') {
    banner.style.display = 'flex';
    if (msgEl) msgEl.innerHTML = '<strong>Push bloqueado no navegador:</strong> libere Notificações no ícone de cadeado da barra de endereço para receber alertas de novos pedidos.';
    if (btnEnable) btnEnable.style.display = 'none';
  } else {
    banner.style.display = 'flex';
    if (msgEl) msgEl.innerHTML = '<strong>Ative os avisos no celular:</strong> autorize notificações push para saber na hora quando entrar pedido ou pagamento.';
    if (btnEnable) btnEnable.style.display = 'inline-flex';
  }
}

function registerAdminPwa() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    window.__dexDeferredInstallPrompt = e;
  });

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
    navigator.serviceWorker.addEventListener('message', (event) => {
      const msg = event.data || {};
      if (msg.type === 'DEX_OPEN_FROM_NOTIFICATION') {
        if (msg.section === 'pedidos' && msg.orderId) {
          AdminUI.openOrderById(msg.orderId);
        } else if (msg.section) {
          AdminUI.navigate(msg.section);
        }
      }
    });
  }

  window.addEventListener('dex:open-from-notification', (e) => {
    const d = e.detail || {};
    if (d.section === 'pedidos' && d.orderId) {
      AdminUI.openOrderById(d.orderId);
    } else if (d.section) {
      AdminUI.navigate(d.section);
    }
  });

  window.addEventListener('dex:notification', () => {
    AdminUI.refreshNotificationBell();
  });

  // Escuta novos eventos vindos da aba da loja (ex.: cliente finalizou pedido em outra aba)
  let lastSeenNotifId = API.getNotifications()[0]?.id || '';
  window.addEventListener('storage', (e) => {
    if (e.key === CONFIG.STORAGE_KEYS.NOTIFICATIONS) {
      const latest = API.getNotifications()[0];
      AdminUI.refreshNotificationBell();
      AdminUI.refreshBadges();
      if (latest && latest.id !== lastSeenNotifId) {
        lastSeenNotifId = latest.id;
        dispatchBrowserPushNotification({
          title: latest.title,
          body: latest.body,
          section: latest.section,
          orderId: latest.section === 'pedidos' ? latest.targetId : '',
          productId: latest.section === 'estoque' ? latest.targetId : '',
          tag: latest.id
        });
        AdminUI.toast(`🔔 ${latest.title}`);
      }
    }
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  if (!API.isAdminAuthenticated()) {
    window.location.href = 'login/';
    return;
  }

  const session = API.getAdminSession();
  const isOwner = session?.user?.role === 'owner';

  // Atualiza identidade & usuário na sidebar
  const settings = await API.getSettings();
  const words = (settings.storeName || 'DEX IMPORTS').trim().split(/\s+/);
  document.getElementById('adminBrandFirst').textContent = words[0] || 'DEX';
  document.getElementById('adminBrandRest').textContent = words.slice(1).join(' ') || 'IMPORTS';
  document.getElementById('sidebarUserName').textContent = session.user?.name || session.user?.username || 'Admin';
  document.getElementById('sidebarUserRole').textContent = isOwner ? 'Dono (Acesso Total)' : 'Funcionário';

  // Aplica RBAC: oculta seções exclusivas de Dono para Funcionário
  if (!isOwner) {
    document.querySelectorAll('[data-owner-only="true"]').forEach(el => {
      el.style.display = 'none';
    });
  }

  // Navegação sidebar
  document.querySelectorAll('.nav-item-btn').forEach(btn => {
    btn.addEventListener('click', () => AdminUI.navigate(btn.getAttribute('data-section')));
  });

  // Mobile sidebar toggle
  document.getElementById('btnOpenSidebar')?.addEventListener('click', () => {
    document.getElementById('adminSidebar')?.classList.add('open');
    document.getElementById('sidebarOverlay')?.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('sidebarOverlay')?.addEventListener('click', closeSidebar);
  document.getElementById('btnCloseSidebar')?.addEventListener('click', closeSidebar);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeSidebar();
      closeNotifPopover();
      AdminUI.closeModal();
    }
  });

  // Central de Notificações (Sino no topo)
  const bellBtn = document.getElementById('btnNotifBell');
  const popover = document.getElementById('notifPopover');
  bellBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = popover?.classList.toggle('open');
    if (isOpen) renderNotificationPopover();
  });
  document.addEventListener('click', (e) => {
    if (popover?.classList.contains('open') && !e.target.closest('.notif-bell-wrap')) {
      closeNotifPopover();
    }
  });
  document.getElementById('btnMarkAllRead')?.addEventListener('click', () => {
    API.markAllNotificationsRead();
    AdminUI.refreshNotificationBell();
    renderNotificationPopover();
    AdminUI.toast('Todas as notificações foram marcadas como lidas.');
  });
  document.getElementById('btnGoNotifSettings')?.addEventListener('click', () => {
    closeNotifPopover();
    AdminUI.navigate('notificacoes');
  });

  // Banner Push não autorizado
  document.getElementById('btnTopbarEnablePush')?.addEventListener('click', () => AdminUI.requestPushPermission());
  document.getElementById('btnDismissPushBanner')?.addEventListener('click', () => {
    sessionStorage.setItem('dex_push_banner_dismissed', '1');
    refreshPushBanner();
  });

  registerAdminPwa();
  refreshPushBanner();
  AdminUI.refreshNotificationBell();

  // Modal fechar
  document.getElementById('btnCloseGenericModal')?.addEventListener('click', () => AdminUI.closeModal());
  document.getElementById('adminGenericModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'adminGenericModal') AdminUI.closeModal();
  });

  // Sair
  document.getElementById('btnAdminLogout')?.addEventListener('click', () => {
    API.adminLogout();
    window.location.href = 'login/';
  });

  // Deep-link vindo de notificação Push / E-mail (?section=pedidos&order=DEX-...)
  const params = new URLSearchParams(window.location.search);
  const deepOrder = params.get('order');
  const deepSection = params.get('section');
  if (deepOrder) {
    await AdminUI.openOrderById(deepOrder);
  } else if (deepSection && SECTION_TITLES[deepSection]) {
    AdminUI.navigate(deepSection);
  } else {
    await renderCurrentSection();
  }
});
