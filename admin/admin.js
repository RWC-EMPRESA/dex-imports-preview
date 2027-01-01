import { API } from '../js/api.js';
import { renderDashboard } from './modules/dashboard.js';
import { renderProductsSection, renderStockSection } from './modules/products.js';
import { renderOrdersSection, renderCustomersSection } from './modules/orders.js';
import { renderCouponsAndPromos, renderVitrineSection, renderCategoriesAndTeams } from './modules/marketing.js';
import { renderShippingAndPayments, renderReviewsAndPages, renderMarketingTools, renderUsersAndStore } from './modules/settings.js';
import { renderPaymentsSection } from './modules/payments.js';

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
    case 'frete': return renderShippingAndPayments(container, AdminUI);
    case 'usuarios': return renderUsersAndStore(container, AdminUI);
  }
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
      AdminUI.closeModal();
    }
  });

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

  await renderCurrentSection();
});
