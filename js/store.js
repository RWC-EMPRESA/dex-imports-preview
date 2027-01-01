import { CONFIG } from './config.js';
import { API, resolveAssetPath, isProductOutOfStock, getBestProductInstallment } from './api.js';
import { cart } from './cart.js';

let allProducts = [];
let allCategories = [];
let allTeams = [];
let activeBanners = [];
let currentBannerIdx = 0;
let activeCategory = 'todos';
let activeTeamFilter = '';
let activeSearch = '';
let activeTeamLeagueTab = 'selecoes';
let storeSettings = { ...CONFIG.DEFAULT_SETTINGS };
const STORE_PAGE_SIZE = 12;
let currentPage = 1;
let savedScrollY = 0;

document.addEventListener('DOMContentLoaded', async () => {
  await refreshStorefront();
  initUIEvents();
  initCarouselTouchDrag();

  window.addEventListener('storage', async () => {
    await refreshStorefront();
    cart.items = cart.loadCart();
    cart.renderDrawer();
  });
});

async function refreshStorefront() {
  storeSettings = await API.getSettings();
  allCategories = API.getCategories();
  allTeams = API.getTeams();
  activeBanners = API.getBanners().filter(b => b.active !== false);

  applyStoreSettingsToDOM(storeSettings);
  injectTrackingPixels(storeSettings);
  renderHeroBanner();
  renderDynamicCategoriesAndLeagues();
  await loadCatalog();
  renderTeamsShields(activeTeamLeagueTab);
  cart.renderDrawer();
}

function applyStoreSettingsToDOM(s) {
  const name = s.storeName || CONFIG.STORE_NAME;
  const words = name.trim().split(/\s+/);
  const firstWord = words[0] || 'DEX';
  const restWords = words.slice(1).join(' ') || 'IMPORTS';

  document.title = s.seoTitle || `${name} | Loja Oficial de Camisas de Time & Mantos Importados`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && s.seoDescription) metaDesc.setAttribute('content', s.seoDescription);

  document.querySelectorAll('[data-brand-first]').forEach(el => (el.textContent = firstWord));
  document.querySelectorAll('[data-brand-rest]').forEach(el => (el.textContent = restWords));
  document.querySelectorAll('[data-store-name]').forEach(el => (el.textContent = name));

  // Faixa do topo (texto e cores editáveis)
  const topBar = document.querySelector('.top-notice-bar');
  const noticeEl = document.getElementById('topNoticeText');
  if (topBar) {
    if (s.noticeBgColor) topBar.style.backgroundColor = s.noticeBgColor;
    if (s.noticeTextColor) topBar.style.color = s.noticeTextColor;
  }
  if (noticeEl && s.noticeBar) noticeEl.textContent = s.noticeBar;

  // Textos dinâmicos de frete/parcelamento na barra de benefícios
  const shipSub = document.getElementById('benefitShippingSub');
  if (shipSub) shipSub.textContent = s.shippingDispatchTime || 'Com código de rastreamento';
  const instTitle = document.getElementById('benefitInstallmentTitle');
  const instSub = document.getElementById('benefitInstallmentSub');
  const maxI = Math.min(12, Math.max(1, Number(s.maxInstallments ?? 12)));
  const mode = s.installmentInterestMode || 'merchant_until_x';
  const freeI = mode === 'merchant_all' ? maxI : mode === 'customer_all' ? 1 : Math.min(maxI, Math.max(1, Number(s.interestFreeInstallments ?? 6)));
  if (instTitle) instTitle.textContent = s.cardEnabled !== false ? `Parcele em até ${maxI}x` : 'Pagamento via Pix';
  if (instSub) {
    if (s.cardEnabled === false) {
      instSub.textContent = s.pixDiscountPercent > 0 ? `${s.pixDiscountPercent}% OFF à vista no Pix` : 'Aprovação imediata via Mercado Pago';
    } else if (mode === 'merchant_all' || freeI >= maxI) {
      instSub.textContent = `Até ${maxI}x sem juros no cartão`;
    } else if (mode === 'customer_all' || freeI <= 1) {
      instSub.textContent = `Cartão de crédito em até ${maxI}x`;
    } else {
      instSub.textContent = `Até ${freeI}x sem juros no cartão`;
    }
  }

  // Ligar/desligar seções da home
  const sec = s.sections || {};
  toggleSection('lancamentos', sec.lancamentos !== false);
  toggleSection('compre-por-time', sec.comprePorTime !== false);
  toggleSection('categorias', sec.categorias !== false);
  toggleSection('ligas', sec.ligas !== false);

  // WhatsApp & Instagram (WhatsApp oculto na loja até o dono preencher o número real no Painel ADM)
  const waRawDigits = String(s.whatsapp || '').replace(/\D/g, '');
  const waClean = waRawDigits === '5511999999999' ? '' : waRawDigits;
  const waMsg = encodeURIComponent(`Olá! Vim pelo site da ${name} e gostaria de saber mais sobre as camisas.`);
  const waUrl = waClean ? `https://wa.me/${waClean.startsWith('55') ? waClean : '55' + waClean}?text=${waMsg}` : '#';
  document.querySelectorAll('[data-whatsapp-link]').forEach(a => {
    if (waClean) {
      a.href = waUrl;
      a.style.display = '';
    } else {
      a.href = '#';
      a.style.display = 'none';
    }
  });

  const waDisplay = document.getElementById('footerWhatsappText');
  if (waDisplay) waDisplay.textContent = waClean ? formatWhatsappDisplay(waClean) : '';

  const igRaw = (s.instagram || '@deximports').trim();
  const igHandle = igRaw.startsWith('@') ? igRaw : `@${igRaw}`;
  document.querySelectorAll('[data-instagram-link]').forEach(a => {
    a.href = `https://instagram.com/${igHandle.replace(/^@/, '')}`;
  });
  const igDisplay = document.getElementById('footerInstagramText');
  if (igDisplay) igDisplay.textContent = igHandle;
}

function toggleSection(id, visible) {
  const el = document.getElementById(id);
  if (el) el.style.display = visible ? '' : 'none';
}

function injectTrackingPixels(s) {
  if (s.metaPixelId && !document.getElementById('dex-meta-pixel')) {
    const sc = document.createElement('script');
    sc.id = 'dex-meta-pixel';
    sc.textContent = `/* Meta Pixel configurado: ${String(s.metaPixelId).replace(/[^\w-]/g, '')} */`;
    document.head.appendChild(sc);
  }
  if (s.gaMeasurementId && !document.getElementById('dex-ga4-tag')) {
    const sc = document.createElement('script');
    sc.id = 'dex-ga4-tag';
    sc.textContent = `/* Google Analytics configurado: ${String(s.gaMeasurementId).replace(/[^\w-]/g, '')} */`;
    document.head.appendChild(sc);
  }
}

function formatWhatsappDisplay(digits) {
  if (digits.length === 13 && digits.startsWith('55')) {
    return `(${digits.slice(2, 4)}) ${digits.slice(4, 9)}-${digits.slice(9)}`;
  }
  if (digits.length === 11) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
  }
  return digits;
}

// ========================================================
// HERO BANNERS DINÂMICOS
// ========================================================
function renderHeroBanner() {
  const section = document.getElementById('heroBannerSection');
  if (!section) return;

  if (!activeBanners.length) {
    section.style.display = 'none';
    return;
  }
  section.style.display = 'flex';
  if (currentBannerIdx >= activeBanners.length) currentBannerIdx = 0;
  const b = activeBanners[currentBannerIdx];

  const badgeEl = document.getElementById('heroBadgeText');
  const line1El = document.getElementById('heroTitleLine1');
  const line2El = document.getElementById('heroTitleLine2');
  const subEl = document.getElementById('heroSubtitleText');
  const ctaEl = document.getElementById('heroCtaBtn');
  const imgEl = document.getElementById('heroBgVisual');
  const dotsWrap = document.getElementById('heroBannerDots');

  if (badgeEl) badgeEl.textContent = b.badge || storeSettings.heroBadge;
  if (line1El) line1El.textContent = b.titleLine1 || storeSettings.heroTitleLine1;
  if (line2El) line2El.textContent = b.titleLine2 || storeSettings.heroTitleLine2;
  if (subEl) subEl.textContent = b.subtitle || storeSettings.heroSubtitle;
  if (ctaEl) {
    ctaEl.innerHTML = `<i class="fa-solid fa-cart-shopping"></i> ${escapeHtml(b.ctaText || 'Garanta Já o Seu!')}`;
    ctaEl.href = b.link || '#lancamentos';
    ctaEl.onclick = (e) => {
      if (b.filterTarget && b.filterTarget !== 'todos') {
        e.preventDefault();
        applyCategoryFilter(b.filterTarget, true);
      }
    };
  }
  if (imgEl) imgEl.src = resolveAssetPath(b.image, 0);

  if (dotsWrap) {
    if (activeBanners.length > 1) {
      dotsWrap.style.display = 'flex';
      dotsWrap.innerHTML = activeBanners
        .map(
          (_, i) =>
            `<button type="button" class="hero-dot ${i === currentBannerIdx ? 'active' : ''}" data-banner-idx="${i}" aria-label="Banner ${i + 1}"></button>`
        )
        .join('');
      dotsWrap.querySelectorAll('[data-banner-idx]').forEach(btn => {
        btn.addEventListener('click', () => {
          currentBannerIdx = Number(btn.getAttribute('data-banner-idx'));
          renderHeroBanner();
        });
      });
    } else {
      dotsWrap.style.display = 'none';
    }
  }
}

// ========================================================
// CATEGORIAS & LIGAS DINÂMICAS
// ========================================================
function renderDynamicCategoriesAndLeagues() {
  // 1. Pills de filtro acima da vitrine
  const filterRow = document.getElementById('leagueFiltersRow');
  if (filterRow) {
    filterRow.innerHTML =
      `<button type="button" class="league-filter-pill ${activeCategory === 'todos' ? 'active' : ''}" data-filter="todos">Todos</button>` +
      allCategories
        .map(
          c =>
            `<button type="button" class="league-filter-pill ${activeCategory === c.id ? 'active' : ''}" data-filter="${escapeHtml(c.id)}">${escapeHtml(c.label)}</button>`
        )
        .join('');
    filterRow.querySelectorAll('.league-filter-pill').forEach(btn => {
      btn.addEventListener('click', () => applyCategoryFilter(btn.getAttribute('data-filter'), false));
    });
  }

  // 2. Seção Categorias
  const catTrack = document.getElementById('categoryBannersTrack');
  if (catTrack) {
    const cats = allCategories.filter(c => c.type !== 'league');
    const displayCats = cats.length ? cats : allCategories.slice(0, 4);
    catTrack.innerHTML = displayCats
      .map(
        c => `
      <div class="category-banner-card">
        <img src="${resolveAssetPath(c.image, 0)}" alt="${escapeHtml(c.label)}" class="category-banner-bg" onerror="this.src='${CONFIG.PLACEHOLDER_IMAGE}'" />
        <div class="category-banner-overlay"></div>
        <div class="category-banner-content">
          <h3 class="category-banner-title">${escapeHtml(c.label)}</h3>
          <a href="#lancamentos" data-filter-trigger="${escapeHtml(c.id)}" class="btn-banner-link">Ver Coleção →</a>
        </div>
      </div>
    `
      )
      .join('');
  }

  // 3. Seção Ligas
  const leaguesGrid = document.getElementById('leaguesBannersGrid');
  if (leaguesGrid) {
    const leagues = allCategories.filter(c => c.type === 'league');
    const displayLeagues = leagues.length ? leagues : allCategories.slice(0, 4);
    leaguesGrid.innerHTML = displayLeagues
      .map(
        l => `
      <div class="league-card">
        <img src="${resolveAssetPath(l.image, 0)}" alt="${escapeHtml(l.label)}" class="league-card-bg" onerror="this.src='${CONFIG.PLACEHOLDER_IMAGE}'" />
        <div class="category-banner-overlay"></div>
        <div class="league-card-content">
          <h3 class="league-title">${escapeHtml(l.label)}</h3>
          <a href="#lancamentos" data-filter-trigger="${escapeHtml(l.id)}" class="btn-league-link">Ver o Manto →</a>
        </div>
      </div>
    `
      )
      .join('');
  }

  // Liga cliques dos cards dinâmicos
  document.querySelectorAll('#categoryBannersTrack [data-filter-trigger], #leaguesBannersGrid [data-filter-trigger]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      applyCategoryFilter(el.getAttribute('data-filter-trigger'), true);
    });
  });
}

// ========================================================
// CATÁLOGO & FILTROS
// ========================================================
async function loadCatalog() {
  allProducts = await API.getProducts({});
  // Ordena pelos destaques configurados na Home primeiro
  allProducts.sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;
    return (a.featuredOrder || 999) - (b.featuredOrder || 999);
  });
  renderCatalog();
}

function getCategoryLabel(catId) {
  const found = allCategories.find(c => c.id === catId);
  return found ? found.label : catId;
}

function getFilteredProducts() {
  let list = [...allProducts];
  if (activeCategory && activeCategory !== 'todos') {
    const cat = activeCategory.toLowerCase();
    list = list.filter(p => {
      const cats = Array.isArray(p.categories) ? p.categories.map(c => c.toLowerCase()) : [];
      const tags = Array.isArray(p.tags) ? p.tags.map(t => t.toLowerCase()) : [];
      return (
        (p.category || '').toLowerCase() === cat ||
        (p.league || '').toLowerCase() === cat ||
        cats.includes(cat) ||
        tags.includes(cat)
      );
    });
  }
  if (activeTeamFilter) {
    const tm = activeTeamFilter.toLowerCase();
    list = list.filter(
      p => (p.team || '').toLowerCase().includes(tm) || (p.name || '').toLowerCase().includes(tm)
    );
  }
  if (activeSearch) {
    const term = activeSearch.toLowerCase();
    list = list.filter(
      p =>
        (p.name || '').toLowerCase().includes(term) ||
        (p.description || '').toLowerCase().includes(term) ||
        (p.team || '').toLowerCase().includes(term) ||
        (p.league || '').toLowerCase().includes(term)
    );
  }
  return list;
}

function renderCatalog() {
  const container = document.getElementById('lancamentosTrack');
  const titleEl = document.getElementById('catalogSectionTitle');
  const subtitleEl = document.getElementById('catalogSectionSubtitle');
  const statusBar = document.getElementById('activeFilterBanner');
  const statusText = document.getElementById('activeFilterText');
  if (!container) return;

  const products = getFilteredProducts();
  const totalCount = products.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / STORE_PAGE_SIZE));
  if (currentPage > totalPages) currentPage = totalPages;
  const startIdx = (currentPage - 1) * STORE_PAGE_SIZE;
  const pageItems = products.slice(startIdx, startIdx + STORE_PAGE_SIZE);
  const paginationBar = document.getElementById('storePaginationBar');

  document.querySelectorAll('.league-filter-pill').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-filter') === activeCategory && !activeTeamFilter && !activeSearch);
  });

  const hasSpecialFilter = Boolean(activeTeamFilter || activeSearch || activeCategory !== 'todos');
  if (statusBar && statusText) {
    if (hasSpecialFilter) {
      let label = getCategoryLabel(activeCategory);
      if (activeTeamFilter) label = `Time: ${activeTeamFilter}`;
      if (activeSearch) label = `Busca: "${activeSearch}"`;
      statusText.textContent = `${label} (${products.length} ${products.length === 1 ? 'manto' : 'mantos'})`;
      statusBar.style.display = 'flex';
    } else {
      statusBar.style.display = 'none';
    }
  }

  const pixPct = Number(storeSettings.pixDiscountPercent ?? 5);
  if (titleEl && subtitleEl) {
    if (activeTeamFilter) {
      titleEl.textContent = `Mantos — ${activeTeamFilter}`;
      subtitleEl.textContent = 'Confira as camisas disponíveis para o time selecionado.';
    } else if (activeSearch) {
      titleEl.textContent = `Resultados para "${activeSearch}"`;
      subtitleEl.textContent = `${products.length} produto(s) encontrado(s) na ${storeSettings.storeName}.`;
    } else if (activeCategory !== 'todos') {
      titleEl.textContent = getCategoryLabel(activeCategory);
      subtitleEl.textContent = `Selecione o manto, escolha seu tamanho e aproveite ${pixPct}% OFF no PIX.`;
    } else {
      titleEl.textContent = 'Lançamentos';
      subtitleEl.textContent = `As camisas mais procuradas da semana com personalização grátis e ${pixPct}% OFF no PIX.`;
    }
  }

  if (products.length === 0) {
    const waRaw = String(storeSettings.whatsapp || '').replace(/\D/g, '');
    const waClean = waRaw === '5511999999999' ? '' : waRaw;
    const waEncomenda = waClean
      ? `https://wa.me/${waClean.startsWith('55') ? waClean : '55' + waClean}?text=${encodeURIComponent(`Olá! Procurei "${activeTeamFilter || activeSearch || activeCategory}" na ${storeSettings.storeName} e gostaria de encomendar.`)}`
      : '';
    container.innerHTML = `
      <div class="empty-catalog-box" style="grid-column: 1 / -1;">
        <div class="empty-state-icon"><i class="fa-solid fa-magnifying-glass"></i></div>
        <h3>Nenhum manto encontrado neste filtro</h3>
        <p>Trabalhamos sob encomenda com todos os clubes e seleções. Limpe o filtro para ver todo o catálogo!</p>
        <div class="empty-catalog-actions">
          <button type="button" class="btn-sports-cta" id="btnResetEmptyFilter" style="padding: 12px 22px; font-size: 13px;">
            <i class="fa-solid fa-rotate-left"></i> Ver Todos os Mantos
          </button>
          ${waEncomenda ? `<a href="${waEncomenda}" target="_blank" rel="noopener noreferrer" class="btn-secondary-outline"><i class="fa-brands fa-whatsapp"></i> Pedir por Encomenda</a>` : ''}
        </div>
      </div>
    `;
    if (paginationBar) paginationBar.innerHTML = '';
    document.getElementById('btnResetEmptyFilter')?.addEventListener('click', resetFilters);
    return;
  }

  container.innerHTML = pageItems.map(jersey => renderJerseyCard(jersey)).join('');

  if (paginationBar) {
    const showFrom = startIdx + 1;
    const showTo = Math.min(startIdx + pageItems.length, totalCount);
    const pageButtons = Array.from({ length: totalPages }, (_, i) => i + 1)
      .map(n => `<button type="button" class="page-btn ${n === currentPage ? 'active' : ''}" data-store-page="${n}">${n}</button>`)
      .join('');
    paginationBar.innerHTML = `
      <span class="pagination-summary">Mostrando <strong>${showFrom}–${showTo}</strong> de <strong>${totalCount}</strong> mantos</span>
      ${totalPages > 1 ? `
        <div class="pagination-controls">
          <button type="button" class="page-btn" data-store-page="${currentPage - 1}" ${currentPage <= 1 ? 'disabled' : ''}>
            <i class="fa-solid fa-chevron-left"></i> Anterior
          </button>
          ${pageButtons}
          <button type="button" class="page-btn" data-store-page="${currentPage + 1}" ${currentPage >= totalPages ? 'disabled' : ''}>
            Próxima <i class="fa-solid fa-chevron-right"></i>
          </button>
        </div>
      ` : ''}
    `;
    paginationBar.querySelectorAll('[data-store-page]').forEach(btn => {
      btn.addEventListener('click', () => {
        const next = Number(btn.getAttribute('data-store-page'));
        if (next >= 1 && next <= totalPages && next !== currentPage) {
          currentPage = next;
          renderCatalog();
          document.getElementById('lancamentos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  }

  container.querySelectorAll('.jersey-card').forEach(card => {
    const id = card.getAttribute('data-id');

    card.querySelectorAll('[data-open-product]').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.btn-wishlist')) return;
        openProductModal(id);
      });
    });

    card.querySelectorAll('.size-btn-mini:not([disabled])').forEach(btn => {
      btn.addEventListener('click', () => {
        card.querySelectorAll('.size-btn-mini').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    card.querySelector('.btn-buy-jersey:not([disabled])')?.addEventListener('click', () => {
      const jersey = allProducts.find(j => j.id === id);
      if (!jersey) return;
      const activeSizeBtn = card.querySelector('.size-btn-mini.active:not([disabled])');
      const fallbackBtn = card.querySelector('.size-btn-mini:not([disabled])');
      const size = (activeSizeBtn || fallbackBtn)?.textContent.trim();
      if (!size) {
        showToast('Este produto está esgotado no momento.');
        return;
      }
      cart.addItem(jersey, size, null, 1);
      showToast(`⚡ ${jersey.name} (Tam. ${size}) adicionado à sacola!`);
    });

    card.querySelector('.btn-wishlist')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const btn = e.currentTarget;
      const icon = btn.querySelector('i');
      if (icon.classList.contains('fa-regular')) {
        icon.classList.replace('fa-regular', 'fa-solid');
        btn.style.color = '#ef4444';
        showToast('❤️ Adicionado aos seus favoritos!');
      } else {
        icon.classList.replace('fa-solid', 'fa-regular');
        btn.style.color = '#64748b';
      }
    });
  });

  const trackWrap = document.getElementById('lancamentosTrackContainer');
  if (trackWrap) trackWrap.scrollLeft = 0;
}

function renderJerseyCard(jersey) {
  const price = Number(jersey.price) || 0;
  const orig = jersey.originalPrice ? Number(jersey.originalPrice) : null;
  const hasDiscount = orig && orig > price;
  const bestInst = getBestProductInstallment(price, storeSettings);
  const installmentVal = bestInst.installmentAmount.toFixed(2).replace('.', ',');
  const pixPct = Number(storeSettings.pixDiscountPercent ?? 5);
  const pixPrice = (price * (1 - pixPct / 100)).toFixed(2).replace('.', ',');
  const mainImg = resolveAssetPath(jersey.images?.[0], 0);
  const sizes = Array.isArray(jersey.sizes) && jersey.sizes.length ? jersey.sizes : ['P', 'M', 'G', 'GG'];
  const sbs = jersey.stockBySize || {};
  const allOut = isProductOutOfStock(jersey);
  const firstAvailable = sizes.find(s => !(sbs[s] !== undefined && Number(sbs[s]) <= 0)) || '';

  return `
    <article class="jersey-card ${allOut ? 'is-sold-out' : ''}" data-id="${jersey.id}">
      <div class="jersey-thumb-box" data-open-product style="cursor: pointer;">
        ${allOut ? '<span class="jersey-soldout-pill">ESGOTADO</span>' : (jersey.badge ? `<span class="jersey-discount-pill">${escapeHtml(jersey.badge)}</span>` : '')}
        <button type="button" class="btn-wishlist" title="Favoritar" aria-label="Favoritar">
          <i class="fa-regular fa-heart"></i>
        </button>
        <img src="${mainImg}" alt="${escapeHtml(jersey.name)}" class="jersey-img" loading="lazy" onerror="this.src='${CONFIG.PLACEHOLDER_IMAGE}'" />
        ${jersey.promoLabel ? `<span class="jersey-tag-bottom" style="background:#059669;">${escapeHtml(jersey.promoLabel)}</span>` : (jersey.tag ? `<span class="jersey-tag-bottom">${escapeHtml(jersey.tag)}</span>` : '')}
      </div>

      <div class="jersey-details">
        <h3 class="jersey-title" data-open-product style="cursor: pointer;" title="${escapeHtml(jersey.name)}">${escapeHtml(jersey.name)}</h3>

        <div class="stars-row">
          <span class="stars-icons">${renderStarsHtml(jersey.rating || 5)}</span>
          <span class="reviews-count">${Number(jersey.rating || 5).toFixed(1)} (${jersey.reviewsCount || 0})</span>
        </div>

        <div class="jersey-pricing">
          <div class="jersey-price-main">
            ${hasDiscount ? `<span class="price-de">R$ ${orig.toFixed(2).replace('.', ',')}</span>` : ''}
            <span class="price-por">R$ ${price.toFixed(2).replace('.', ',')}</span>
          </div>
          ${storeSettings.cardEnabled !== false
            ? `<span class="installments-info">em até <strong>${bestInst.count}x de R$ ${installmentVal}</strong> ${bestInst.interestFree ? 'sem juros' : 'com juros'}</span>`
            : ''}
          ${storeSettings.pixEnabled !== false
            ? `<span class="pix-save-badge"><i class="fa-brands fa-pix"></i> ${pixPct > 0 ? `R$ ${pixPrice} no PIX (-${pixPct}%)` : `R$ ${pixPrice} à vista no PIX`}</span>`
            : ''}
        </div>

        <div class="sizes-grid-mini">
          ${sizes.map(s => {
            const out = sbs[s] !== undefined && Number(sbs[s]) <= 0;
            return `<button type="button" class="size-btn-mini ${!out && s === firstAvailable ? 'active' : ''} ${out ? 'out-of-stock' : ''}" ${out ? 'disabled title="Tamanho esgotado"' : ''}>${escapeHtml(s)}</button>`;
          }).join('')}
        </div>

        <div class="jersey-card-actions">
          <button type="button" class="btn-buy-jersey" ${allOut ? 'disabled' : ''}>
            <i class="fa-solid ${allOut ? 'fa-ban' : 'fa-bag-shopping'}"></i> ${allOut ? 'Esgotado' : 'Garantir Manto'}
          </button>
          <button type="button" class="btn-view-details" data-open-product title="Ver detalhes e avaliações">
            <i class="fa-regular fa-eye"></i>
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderStarsHtml(rating) {
  const full = Math.round(Number(rating || 5));
  let html = '';
  for (let i = 1; i <= 5; i++) {
    html += `<i class="${i <= full ? 'fa-solid' : 'fa-regular'} fa-star"></i>`;
  }
  return html;
}

// ========================================================
// MODAL DE DETALHES DO PRODUTO + AVALIAÇÕES
// ========================================================
function openProductModal(productId) {
  const product = allProducts.find(p => p.id === productId);
  if (!product) return;

  const modal = document.getElementById('productDetailModal');
  const body = document.getElementById('productDetailBody');
  if (!modal || !body) return;

  const images = (Array.isArray(product.images) && product.images.length ? product.images : [CONFIG.PLACEHOLDER_IMAGE])
    .map(img => resolveAssetPath(img, 0));
  const price = Number(product.price) || 0;
  const orig = product.originalPrice ? Number(product.originalPrice) : null;
  const hasDiscount = orig && orig > price;
  const pixPct = Number(storeSettings.pixDiscountPercent ?? 5);
  const bestInst = getBestProductInstallment(price, storeSettings);
  const pixPrice = (price * (1 - pixPct / 100)).toFixed(2).replace('.', ',');
  const installmentVal = bestInst.installmentAmount.toFixed(2).replace('.', ',');
  const sizes = Array.isArray(product.sizes) && product.sizes.length ? product.sizes : ['P', 'M', 'G', 'GG'];
  const stockBySize = product.stockBySize || {};
  const allOut = isProductOutOfStock(product);
  const leagueLabel = getCategoryLabel(product.league || product.category);
  const approvedReviews = API.getReviews({ onlyApproved: true, productId: product.id });

  let selectedSize = sizes.find(s => !(stockBySize[s] !== undefined && Number(stockBySize[s]) <= 0)) || '';
  let selectedQty = 1;

  body.innerHTML = `
    <div class="product-modal-grid">
      <div class="product-modal-gallery">
        <div class="product-modal-main-wrap">
          ${allOut ? '<span class="jersey-soldout-pill">ESGOTADO</span>' : (product.badge ? `<span class="jersey-discount-pill">${escapeHtml(product.badge)}</span>` : '')}
          <img id="modalMainImg" src="${images[0]}" alt="${escapeHtml(product.name)}" onerror="this.src='${CONFIG.PLACEHOLDER_IMAGE}'" />
        </div>
        ${images.length > 1 ? `
          <div class="product-modal-thumbs">
            ${images.map((src, i) => `
              <button type="button" class="modal-thumb-btn ${i === 0 ? 'active' : ''}" data-thumb-src="${src}">
                <img src="${src}" alt="Foto ${i + 1}" onerror="this.src='${CONFIG.PLACEHOLDER_IMAGE}'" />
              </button>
            `).join('')}
          </div>
        ` : ''}
      </div>

      <div class="product-modal-info">
        <span class="modal-league-tag">${escapeHtml(leagueLabel)}</span>
        <h2 class="product-modal-title">${escapeHtml(product.name)}</h2>

        <div class="stars-row" style="margin-bottom: 10px;">
          <span class="stars-icons">${renderStarsHtml(product.rating || 5)}</span>
          <span class="reviews-count">${Number(product.rating || 5).toFixed(1)} (${approvedReviews.length} avaliações verificadas)</span>
        </div>

        <div class="product-modal-price-box">
          <div class="jersey-price-main">
            ${hasDiscount ? `<span class="price-de">R$ ${orig.toFixed(2).replace('.', ',')}</span>` : ''}
            <span class="price-por" style="font-size: 24px;">R$ ${price.toFixed(2).replace('.', ',')}</span>
          </div>
          ${storeSettings.cardEnabled !== false
            ? `<span class="installments-info">ou em até <strong>${bestInst.count}x de R$ ${installmentVal}</strong> ${bestInst.interestFree ? 'sem juros' : 'com juros'}</span>`
            : ''}
          ${storeSettings.pixEnabled !== false
            ? `<span class="pix-save-badge" style="margin-top: 6px;"><i class="fa-brands fa-pix"></i> ${pixPct > 0 ? `R$ ${pixPrice} à vista no PIX (${pixPct}% OFF)` : `R$ ${pixPrice} à vista no PIX`}</span>`
            : ''}
        </div>

        <p class="product-modal-desc">${escapeHtml(product.description || 'Manto oficial importado padrão 1:1 com tecido respirável de alta qualidade.')}</p>

        <div class="modal-field-block">
          <label class="modal-field-label">Escolha o tamanho:</label>
          <div class="modal-sizes-row" id="modalSizesRow">
            ${sizes.map(s => {
              const qty = stockBySize[s];
              const outOfStock = qty !== undefined && Number(qty) <= 0;
              return `
                <button type="button" class="modal-size-pill ${s === selectedSize ? 'active' : ''}" data-size="${escapeHtml(s)}" ${outOfStock ? 'disabled title="Esgotado"' : ''}>
                  ${escapeHtml(s)}${outOfStock ? ' (Esgotado)' : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${product.allowsCustomization !== false && !allOut ? `
          <div class="modal-custom-box">
            <div class="modal-field-label" style="margin-bottom: 8px;">
              <i class="fa-solid fa-wand-magic-sparkles" style="color: var(--color-neon-hover);"></i>
              Personalização Grátis (opcional)
            </div>
            <div class="modal-custom-inputs">
              <input type="text" id="customShirtName" class="form-control" placeholder="Nome nas costas (ex: SILVA)" maxlength="14" />
              <input type="text" id="customShirtNumber" inputmode="numeric" class="form-control" placeholder="Nº (ex: 10)" maxlength="2" />
            </div>
          </div>
        ` : ''}

        <div class="modal-buy-row">
          <div class="quantity-controller modal-qty">
            <button type="button" class="qty-btn" id="modalQtyDec">-</button>
            <span class="qty-value" id="modalQtyVal">1</span>
            <button type="button" class="qty-btn" id="modalQtyInc">+</button>
          </div>
          <button type="button" class="btn-buy-jersey modal-add-btn" id="btnModalAddToCart" ${allOut ? 'disabled' : ''}>
            <i class="fa-solid ${allOut ? 'fa-ban' : 'fa-bag-shopping'}"></i> ${allOut ? 'Produto Esgotado' : 'Adicionar à Sacola'}
          </button>
        </div>

        <div class="modal-trust-row">
          <span><i class="fa-solid fa-truck-fast"></i> ${escapeHtml(storeSettings.shippingDispatchTime || 'Envio com rastreio')}</span>
          <span><i class="fa-solid fa-shield-halved"></i> Compra protegida</span>
        </div>
      </div>
    </div>

    <!-- Avaliações do Produto -->
    <div class="product-reviews-section">
      <h4><i class="fa-solid fa-star" style="color: var(--color-gold);"></i> Avaliações de Clientes (${approvedReviews.length})</h4>
      <div class="reviews-list-box">
        ${approvedReviews.length
          ? approvedReviews.map(r => `
            <div class="review-item-card">
              <div class="review-item-head">
                <strong>${escapeHtml(r.author)}</strong>
                <span class="stars-icons">${renderStarsHtml(r.rating)}</span>
              </div>
              <p>${escapeHtml(r.comment)}</p>
              ${r.reply ? `<div class="review-owner-reply"><strong>Resposta ${escapeHtml(storeSettings.storeName)}:</strong> ${escapeHtml(r.reply)}</div>` : ''}
            </div>
          `).join('')
          : '<p style="font-size:12px; color:var(--text-muted);">Ainda não há avaliações aprovadas para este manto. Seja o primeiro a avaliar!</p>'}
      </div>

      <form id="modalReviewForm" class="review-submit-form">
        <div class="review-form-row">
          <input type="text" id="revAuthor" class="form-control" placeholder="Seu nome" required>
          <select id="revRating" class="form-control">
            <option value="5">★★★★★ (5 estrelas)</option>
            <option value="4">★★★★☆ (4 estrelas)</option>
            <option value="3">★★★☆☆ (3 estrelas)</option>
            <option value="2">★★☆☆☆ (2 estrelas)</option>
            <option value="1">★☆☆☆☆ (1 estrela)</option>
          </select>
        </div>
        <textarea id="revComment" class="form-control" rows="2" placeholder="Conte o que achou do manto..." required></textarea>
        <button type="submit" class="btn-secondary-outline" style="width: fit-content; font-size: 13px; padding: 10px 18px; min-height: 44px;">Enviar avaliação</button>
      </form>
    </div>

    <!-- Barra Inferior Fixa no Celular (preço + Adicionar à sacola sempre visíveis) -->
    <div class="product-modal-sticky-bar">
      <div class="sticky-bar-price">
        <strong>R$ ${price.toFixed(2).replace('.', ',')}</strong>
        ${storeSettings.pixEnabled !== false ? `<small>R$ ${pixPrice} no PIX</small>` : ''}
      </div>
      <button type="button" class="sticky-bar-cta" id="btnModalStickyAdd" ${allOut ? 'disabled' : ''}>
        <i class="fa-solid ${allOut ? 'fa-ban' : 'fa-bag-shopping'}"></i> ${allOut ? 'Esgotado' : 'Adicionar à sacola'}
      </button>
    </div>
  `;

  body.querySelectorAll('.modal-thumb-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      body.querySelectorAll('.modal-thumb-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mainImg = document.getElementById('modalMainImg');
      if (mainImg) mainImg.src = btn.getAttribute('data-thumb-src');
    });
  });

  body.querySelectorAll('.modal-size-pill:not([disabled])').forEach(btn => {
    btn.addEventListener('click', () => {
      body.querySelectorAll('.modal-size-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.getAttribute('data-size');
    });
  });

  const qtyValEl = document.getElementById('modalQtyVal');
  document.getElementById('modalQtyDec')?.addEventListener('click', () => {
    if (selectedQty > 1) qtyValEl.textContent = --selectedQty;
  });
  document.getElementById('modalQtyInc')?.addEventListener('click', () => {
    if (selectedQty < 20) qtyValEl.textContent = ++selectedQty;
  });

  const handleModalAdd = () => {
    if (allOut || !selectedSize) return;
    const customName = document.getElementById('customShirtName')?.value.trim() || '';
    const customNumber = document.getElementById('customShirtNumber')?.value.replace(/\D/g, '') || '';
    const customization = customName || customNumber ? { name: customName, number: customNumber } : null;

    closeProductModal();
    cart.addItem(product, selectedSize, customization, selectedQty);
    showToast(`✓ Produto adicionado à sacola (${product.name} — Tam. ${selectedSize})`);
  };

  document.getElementById('btnModalAddToCart')?.addEventListener('click', handleModalAdd);
  document.getElementById('btnModalStickyAdd')?.addEventListener('click', handleModalAdd);

  document.getElementById('modalReviewForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    API.submitReview({
      productId: product.id,
      author: document.getElementById('revAuthor').value,
      rating: document.getElementById('revRating').value,
      comment: document.getElementById('revComment').value
    });
    e.target.reset();
    showToast('⭐ Avaliação enviada! Ela aparecerá após aprovação no painel.');
  });

  // Salva posição da rolagem antes de abrir para voltar ao mesmo lugar depois
  savedScrollY = window.scrollY;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const modal = document.getElementById('productDetailModal');
  if (modal && modal.classList.contains('open')) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    window.scrollTo({ top: savedScrollY, behavior: 'instant' });
  }
}

// ========================================================
// ESCUDOS POR LIGA E FILTROS
// ========================================================
function renderTeamsShields(leagueKey) {
  activeTeamLeagueTab = leagueKey;
  const container = document.getElementById('teamsShieldsTrack');
  if (!container) return;

  const teams = allTeams.filter(t => t.league === leagueKey);
  const display = teams.length ? teams : allTeams;

  container.innerHTML = display
    .map(
      team => `
    <button type="button" class="team-circle-item" data-team-query="${escapeHtml(team.query)}" data-team-name="${escapeHtml(team.name)}">
      <div class="team-shield-circle">
        <img src="${resolveAssetPath(team.shield, 0)}" alt="${escapeHtml(team.name)}" class="team-shield-img" onerror="this.src='${CONFIG.PLACEHOLDER_IMAGE}'" />
      </div>
      <span class="team-circle-name">${escapeHtml(team.name)}</span>
    </button>
  `
    )
    .join('');

  container.querySelectorAll('.team-circle-item').forEach(btn => {
    btn.addEventListener('click', () => {
      applyTeamFilter(btn.getAttribute('data-team-query'), btn.getAttribute('data-team-name'));
    });
  });
}

function applyCategoryFilter(cat, shouldScroll = true) {
  activeCategory = cat || 'todos';
  activeTeamFilter = '';
  activeSearch = '';
  currentPage = 1;
  renderCatalog();
  if (shouldScroll) document.getElementById('lancamentos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function applyTeamFilter(query, label) {
  activeCategory = 'todos';
  activeTeamFilter = query;
  activeSearch = '';
  currentPage = 1;
  renderCatalog();
  showToast(`⚽ Filtrando mantos: ${label}`);
  document.getElementById('lancamentos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetFilters() {
  activeCategory = 'todos';
  activeTeamFilter = '';
  activeSearch = '';
  currentPage = 1;
  const searchInput = document.getElementById('storeSearchInput');
  if (searchInput) searchInput.value = '';
  renderCatalog();
}

function initUIEvents() {
  document.getElementById('openCartBtn')?.addEventListener('click', () => cart.openDrawer());
  document.getElementById('closeCartBtn')?.addEventListener('click', () => cart.closeDrawer());
  document.getElementById('cartOverlay')?.addEventListener('click', () => cart.closeDrawer());
  document.getElementById('btnEmptyCartExplore')?.addEventListener('click', () => {
    cart.closeDrawer();
    document.getElementById('lancamentos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Cabeçalho compacto ao rolar
  const navbar = document.querySelector('.header-navbar');
  window.addEventListener('scroll', () => {
    navbar?.classList.toggle('is-scrolled', window.scrollY > 40);
  }, { passive: true });

  const mobileMenu = document.getElementById('mobileNavDrawer');
  const mobileOverlay = document.getElementById('mobileNavOverlay');
  const closeMobileMenu = () => {
    mobileMenu?.classList.remove('open');
    mobileOverlay?.classList.remove('open');
    document.body.style.overflow = '';
  };
  document.getElementById('btnMobileMenu')?.addEventListener('click', () => {
    mobileMenu?.classList.add('open');
    mobileOverlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  document.getElementById('closeMobileNavBtn')?.addEventListener('click', closeMobileMenu);
  mobileOverlay?.addEventListener('click', closeMobileMenu);

  document.querySelectorAll('header [data-filter-trigger], #mobileNavDrawer [data-filter-trigger], footer [data-filter-trigger]').forEach(el => {
    el.addEventListener('click', (e) => {
      const cat = el.getAttribute('data-filter-trigger');
      if (cat) {
        e.preventDefault();
        closeMobileMenu();
        applyCategoryFilter(cat, true);
      }
    });
  });

  document.getElementById('btnClearFilter')?.addEventListener('click', resetFilters);
  document.getElementById('closeProductModalBtn')?.addEventListener('click', closeProductModal);
  document.getElementById('productDetailModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'productDetailModal') closeProductModal();
  });

  const searchModal = document.getElementById('searchOverlayModal');
  const searchInput = document.getElementById('storeSearchInput');
  const closeSearch = () => searchModal?.classList.remove('open');
  document.getElementById('btnSearchTrigger')?.addEventListener('click', () => {
    searchModal?.classList.add('open');
    setTimeout(() => searchInput?.focus(), 80);
  });
  document.getElementById('closeSearchModalBtn')?.addEventListener('click', closeSearch);
  searchModal?.addEventListener('click', (e) => { if (e.target.id === 'searchOverlayModal') closeSearch(); });

  document.getElementById('storeSearchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    activeCategory = 'todos';
    activeTeamFilter = '';
    activeSearch = searchInput?.value.trim() || '';
    currentPage = 1;
    closeSearch();
    renderCatalog();
    document.getElementById('lancamentos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeSearch();
      closeMobileMenu();
      cart.closeDrawer();
    }
  });

  // Setas no topo da vitrine navegam pelas páginas
  document.getElementById('btnCarouselPrev')?.addEventListener('click', () => {
    if (currentPage > 1) {
      currentPage -= 1;
      renderCatalog();
    }
  });
  document.getElementById('btnCarouselNext')?.addEventListener('click', () => {
    const totalPages = Math.max(1, Math.ceil(getFilteredProducts().length / STORE_PAGE_SIZE));
    if (currentPage < totalPages) {
      currentPage += 1;
      renderCatalog();
    }
  });

  const teamTabs = document.querySelectorAll('.team-tab-pill');
  teamTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      teamTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderTeamsShields(tab.getAttribute('data-league') || 'selecoes');
    });
  });

  const teamsTrack = document.getElementById('teamsShieldsCarousel');
  document.getElementById('btnTeamsPrev')?.addEventListener('click', () => teamsTrack?.scrollBy({ left: -260, behavior: 'smooth' }));
  document.getElementById('btnTeamsNext')?.addEventListener('click', () => teamsTrack?.scrollBy({ left: 260, behavior: 'smooth' }));
}

function initCarouselTouchDrag() {
  const slider = document.getElementById('lancamentosTrackContainer');
  if (!slider) return;
  let isDown = false, startX = 0, scrollLeft = 0;
  slider.addEventListener('mousedown', (e) => {
    if (e.target.closest('button')) return;
    isDown = true;
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });
  const stopDrag = () => { isDown = false; };
  slider.addEventListener('mouseleave', stopDrag);
  slider.addEventListener('mouseup', stopDrag);
  slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    slider.scrollLeft = scrollLeft - (e.pageX - slider.offsetLeft - startX) * 1.5;
  });
}

export function showToast(message) {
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
