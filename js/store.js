import { CONFIG } from './config.js';
import { API, resolveAssetPath } from './api.js';
import { cart } from './cart.js';

// Escudos das ligas para a seção "Compre por Time"
const TEAMS_BY_LEAGUE = {
  selecoes: [
    { name: 'Brasil', query: 'brasil', shield: 'https://upload.wikimedia.org/wikipedia/commons/9/99/Brazilian_Football_Confederation_logo.svg' },
    { name: 'Argentina', query: 'argentina', shield: 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_Argentina.svg' },
    { name: 'França', query: 'franca', shield: 'https://upload.wikimedia.org/wikipedia/en/c/c3/Flag_of_France.svg' },
    { name: 'Alemanha', query: 'alemanha', shield: 'https://upload.wikimedia.org/wikipedia/en/b/ba/Flag_of_Germany.svg' },
    { name: 'Portugal', query: 'portugal', shield: 'https://upload.wikimedia.org/wikipedia/commons/5/5c/Flag_of_Portugal.svg' },
    { name: 'Itália', query: 'italia', shield: 'https://upload.wikimedia.org/wikipedia/en/0/03/Flag_of_Italy.svg' },
    { name: 'Espanha', query: 'espanha', shield: 'https://upload.wikimedia.org/wikipedia/en/9/9a/Flag_of_Spain.svg' },
    { name: 'Inglaterra', query: 'inglaterra', shield: 'https://upload.wikimedia.org/wikipedia/en/b/be/Flag_of_England.svg' }
  ],
  brasileirao: [
    { name: 'Flamengo', query: 'flamengo', shield: 'https://upload.wikimedia.org/wikipedia/commons/2/2e/Flamengo_braz_logo.svg' },
    { name: 'Palmeiras', query: 'palmeiras', shield: 'https://upload.wikimedia.org/wikipedia/commons/1/10/Palmeiras_logo.svg' },
    { name: 'Corinthians', query: 'corinthians', shield: 'https://upload.wikimedia.org/wikipedia/commons/c/c9/SC_Corinthians_Paulista.svg' },
    { name: 'Vasco', query: 'vasco', shield: 'https://upload.wikimedia.org/wikipedia/commons/4/43/CRVascodaGama.svg' },
    { name: 'São Paulo', query: 'sao paulo', shield: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Brasao_do_Sao_Paulo_Futebol_Clube.svg' },
    { name: 'Santos', query: 'santos', shield: 'https://upload.wikimedia.org/wikipedia/commons/3/35/Santos_logo.svg' },
    { name: 'Grêmio', query: 'gremio', shield: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Gremio-logo.svg' },
    { name: 'Botafogo', query: 'botafogo', shield: 'https://upload.wikimedia.org/wikipedia/commons/c/cb/Escudo_Botafogo.svg' }
  ],
  premier: [
    { name: 'Man. City', query: 'manchester city', shield: 'https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg' },
    { name: 'Real Madrid', query: 'real madrid', shield: 'https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg' },
    { name: 'Arsenal', query: 'arsenal', shield: 'https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg' },
    { name: 'Liverpool', query: 'liverpool', shield: 'https://upload.wikimedia.org/wikipedia/en/0/0c/Liverpool_FC.svg' },
    { name: 'Barcelona', query: 'barcelona', shield: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg' },
    { name: 'PSG', query: 'psg', shield: 'https://upload.wikimedia.org/wikipedia/en/a/a7/Paris_Saint-Germain_F.C..svg' },
    { name: 'Bayern', query: 'bayern', shield: 'https://upload.wikimedia.org/wikipedia/commons/1/1b/FC_Bayern_M%C3%BCnchen_logo_%282017%29.svg' }
  ]
};

const FILTER_LABELS = {
  todos: 'Todos os Mantos',
  brasileirao: 'Brasileirão Série A',
  premier: 'Premier League',
  laliga: 'La Liga Espanhola',
  champions: 'Champions League',
  selecoes: 'Seleções Mundiais',
  retro: 'Mantos Retrô',
  'pronta-entrega': 'Pronta Entrega',
  destaques: 'Destaques da Semana'
};

let allProducts = [];
let activeCategory = 'todos';
let activeTeamFilter = '';
let activeSearch = '';
let storeSettings = { ...CONFIG.DEFAULT_SETTINGS };

document.addEventListener('DOMContentLoaded', async () => {
  await loadStoreSettings();
  await loadCatalog();
  cart.renderDrawer();
  renderTeamsShields('selecoes');
  initUIEvents();
  initCarouselTouchDrag();

  // Sincronização em tempo real se o painel admin salvar alterações em outra aba
  window.addEventListener('storage', async (e) => {
    if (e.key === CONFIG.STORAGE_KEYS.PRODUCTS || e.key === CONFIG.STORAGE_KEYS.SETTINGS) {
      await loadStoreSettings();
      await loadCatalog();
    }
    if (e.key === CONFIG.STORAGE_KEYS.CART) {
      cart.items = cart.loadCart();
      cart.renderDrawer();
    }
  });
});

async function loadStoreSettings() {
  storeSettings = await API.getSettings();
  applyStoreSettingsToDOM(storeSettings);
}

function applyStoreSettingsToDOM(s) {
  const name = s.storeName || CONFIG.STORE_NAME;
  const words = name.trim().split(/\s+/);
  const firstWord = words[0] || 'DEX';
  const restWords = words.slice(1).join(' ') || 'IMPORTS';

  document.title = `${name} | Loja Oficial de Camisas de Time & Mantos Importados`;

  document.querySelectorAll('[data-brand-first]').forEach(el => (el.textContent = firstWord));
  document.querySelectorAll('[data-brand-rest]').forEach(el => (el.textContent = restWords));
  document.querySelectorAll('[data-store-name]').forEach(el => (el.textContent = name));

  const noticeEl = document.getElementById('topNoticeText');
  if (noticeEl && s.noticeBar) noticeEl.textContent = s.noticeBar;

  const heroBadge = document.getElementById('heroBadgeText');
  if (heroBadge && s.heroBadge) heroBadge.textContent = s.heroBadge;

  const heroLine1 = document.getElementById('heroTitleLine1');
  if (heroLine1 && s.heroTitleLine1) heroLine1.textContent = s.heroTitleLine1;

  const heroLine2 = document.getElementById('heroTitleLine2');
  if (heroLine2 && s.heroTitleLine2) heroLine2.textContent = s.heroTitleLine2;

  const heroSub = document.getElementById('heroSubtitleText');
  if (heroSub && s.heroSubtitle) heroSub.textContent = s.heroSubtitle;

  const waClean = String(s.whatsapp || '5511999999999').replace(/\D/g, '');
  const waMsg = encodeURIComponent(`Olá! Vim pelo site da ${name} e gostaria de saber mais sobre as camisas.`);
  const waUrl = `https://wa.me/${waClean}?text=${waMsg}`;
  document.querySelectorAll('[data-whatsapp-link]').forEach(a => (a.href = waUrl));

  const waDisplay = document.getElementById('footerWhatsappText');
  if (waDisplay) waDisplay.textContent = formatWhatsappDisplay(waClean);

  const igRaw = (s.instagram || '@deximports').trim();
  const igHandle = igRaw.startsWith('@') ? igRaw : `@${igRaw}`;
  const igSlug = igHandle.replace(/^@/, '');
  document.querySelectorAll('[data-instagram-link]').forEach(a => {
    a.href = `https://instagram.com/${igSlug}`;
  });
  const igDisplay = document.getElementById('footerInstagramText');
  if (igDisplay) igDisplay.textContent = igHandle;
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

async function loadCatalog() {
  allProducts = await API.getProducts({});
  renderCatalog();
}

function getFilteredProducts() {
  let list = [...allProducts];

  if (activeCategory === 'destaques') {
    list = list.filter(p => p.featured === true);
  } else if (activeCategory && activeCategory !== 'todos') {
    const cat = activeCategory.toLowerCase();
    list = list.filter(p => {
      const tags = Array.isArray(p.tags) ? p.tags.map(t => t.toLowerCase()) : [];
      return (
        (p.category || '').toLowerCase() === cat ||
        (p.league || '').toLowerCase() === cat ||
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

  // Atualiza pills de filtro de campeonato
  document.querySelectorAll('.league-filter-pill').forEach(btn => {
    const val = btn.getAttribute('data-filter');
    btn.classList.toggle('active', val === activeCategory && !activeTeamFilter && !activeSearch);
  });

  // Atualiza banner de filtro ativo
  const hasSpecialFilter = Boolean(activeTeamFilter || activeSearch || activeCategory !== 'todos');
  if (statusBar && statusText) {
    if (hasSpecialFilter) {
      let label = FILTER_LABELS[activeCategory] || activeCategory;
      if (activeTeamFilter) label = `Time: ${activeTeamFilter}`;
      if (activeSearch) label = `Busca: "${activeSearch}"`;
      statusText.textContent = `${label} (${products.length} ${products.length === 1 ? 'manto' : 'mantos'})`;
      statusBar.style.display = 'flex';
    } else {
      statusBar.style.display = 'none';
    }
  }

  if (titleEl && subtitleEl) {
    if (activeTeamFilter) {
      titleEl.textContent = `Mantos — ${activeTeamFilter}`;
      subtitleEl.textContent = 'Confira as camisas disponíveis para o time selecionado.';
    } else if (activeSearch) {
      titleEl.textContent = `Resultados para "${activeSearch}"`;
      subtitleEl.textContent = `${products.length} produto(s) encontrado(s) na ${storeSettings.storeName}.`;
    } else if (activeCategory !== 'todos') {
      titleEl.textContent = FILTER_LABELS[activeCategory] || 'Coleção';
      subtitleEl.textContent = 'Selecione o manto, escolha seu tamanho e garanta o desconto no PIX.';
    } else {
      titleEl.textContent = 'Lançamentos';
      subtitleEl.textContent = 'As camisas mais procuradas da semana com personalização grátis e 5% OFF no PIX.';
    }
  }

  if (products.length === 0) {
    const waClean = String(storeSettings.whatsapp || '5511999999999').replace(/\D/g, '');
    const waEncomenda = `https://wa.me/${waClean}?text=${encodeURIComponent(`Olá! Procurei "${activeTeamFilter || activeSearch || activeCategory}" na ${storeSettings.storeName} e gostaria de encomendar.`)}`;
    container.innerHTML = `
      <div class="empty-catalog-box">
        <i class="fa-solid fa-shirt"></i>
        <h3>Nenhum manto encontrado neste filtro</h3>
        <p>Trabalhamos sob encomenda com todos os clubes e seleções. Limpe o filtro ou chame no WhatsApp!</p>
        <div class="empty-catalog-actions">
          <button type="button" class="btn-sports-cta" id="btnResetEmptyFilter" style="padding: 11px 22px; font-size: 13px;">
            <i class="fa-solid fa-rotate-left"></i> Ver Todos os Mantos
          </button>
          <a href="${waEncomenda}" target="_blank" rel="noopener noreferrer" class="btn-secondary-outline">
            <i class="fa-brands fa-whatsapp"></i> Pedir por Encomenda
          </a>
        </div>
      </div>
    `;
    document.getElementById('btnResetEmptyFilter')?.addEventListener('click', resetFilters);
    return;
  }

  container.innerHTML = products.map(jersey => renderJerseyCard(jersey)).join('');

  // Eventos nos cards
  container.querySelectorAll('.jersey-card').forEach(card => {
    const id = card.getAttribute('data-id');

    // Abrir detalhes do produto ao clicar na foto, título ou botão "Ver Detalhes"
    card.querySelectorAll('[data-open-product]').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('.btn-wishlist')) return;
        openProductModal(id);
      });
    });

    // Seleção de tamanho no card
    card.querySelectorAll('.size-btn-mini').forEach(btn => {
      btn.addEventListener('click', () => {
        card.querySelectorAll('.size-btn-mini').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Adicionar direto à sacola
    card.querySelector('.btn-buy-jersey')?.addEventListener('click', () => {
      const jersey = allProducts.find(j => j.id === id);
      if (!jersey) return;
      const activeSizeBtn = card.querySelector('.size-btn-mini.active');
      const size = activeSizeBtn ? activeSizeBtn.textContent.trim() : (jersey.sizes?.[0] || 'M');
      cart.addItem(jersey, size, null, 1);
      showToast(`⚡ ${jersey.name} (Tam. ${size}) adicionado à sacola!`);
    });

    // Favoritar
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

  // Reseta posição do scroll do carrossel
  const trackWrap = document.getElementById('lancamentosTrackContainer');
  if (trackWrap) trackWrap.scrollLeft = 0;
}

function renderJerseyCard(jersey) {
  const price = Number(jersey.price) || 0;
  const orig = jersey.originalPrice ? Number(jersey.originalPrice) : null;
  const hasDiscount = orig && orig > price;
  const installmentVal = (price / 6).toFixed(2).replace('.', ',');
  const pixPrice = (price * (1 - CONFIG.PIX_DISCOUNT_RATE)).toFixed(2).replace('.', ',');
  const mainImg = resolveAssetPath(jersey.images?.[0], 0);
  const sizes = Array.isArray(jersey.sizes) && jersey.sizes.length ? jersey.sizes : ['P', 'M', 'G', 'GG'];
  const defaultIdx = sizes.includes('M') ? sizes.indexOf('M') : 0;

  return `
    <article class="jersey-card" data-id="${jersey.id}">
      <div class="jersey-thumb-box" data-open-product style="cursor: pointer;">
        ${jersey.badge ? `<span class="jersey-discount-pill">${escapeHtml(jersey.badge)}</span>` : ''}
        <button type="button" class="btn-wishlist" title="Favoritar" aria-label="Favoritar">
          <i class="fa-regular fa-heart"></i>
        </button>
        <img src="${mainImg}" alt="${escapeHtml(jersey.name)}" class="jersey-img" loading="lazy" onerror="this.src='${CONFIG.PLACEHOLDER_IMAGE}'" />
        ${jersey.tag ? `<span class="jersey-tag-bottom">${escapeHtml(jersey.tag)}</span>` : ''}
      </div>

      <div class="jersey-details">
        <h3 class="jersey-title" data-open-product style="cursor: pointer;" title="${escapeHtml(jersey.name)}">${escapeHtml(jersey.name)}</h3>

        <div class="stars-row">
          <span class="stars-icons">
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
            <i class="fa-solid fa-star"></i>
          </span>
          <span class="reviews-count">(${jersey.reviewsCount || 24})</span>
        </div>

        <div class="jersey-pricing">
          <div class="jersey-price-main">
            ${hasDiscount ? `<span class="price-de">R$ ${orig.toFixed(2).replace('.', ',')}</span>` : ''}
            <span class="price-por">R$ ${price.toFixed(2).replace('.', ',')}</span>
          </div>
          <span class="installments-info">em até <strong>6x de R$ ${installmentVal}</strong> sem juros</span>
          <span class="pix-save-badge"><i class="fa-brands fa-pix"></i> R$ ${pixPrice} no PIX</span>
        </div>

        <div class="sizes-grid-mini">
          ${sizes.map((s, idx) => `
            <button type="button" class="size-btn-mini ${idx === defaultIdx ? 'active' : ''}">${escapeHtml(s)}</button>
          `).join('')}
        </div>

        <div class="jersey-card-actions">
          <button type="button" class="btn-buy-jersey">
            <i class="fa-solid fa-bag-shopping"></i> Garantir Manto
          </button>
          <button type="button" class="btn-view-details" data-open-product title="Ver detalhes e personalizar">
            <i class="fa-regular fa-eye"></i>
          </button>
        </div>
      </div>
    </article>
  `;
}

// ========================================================
// MODAL DE DETALHES DO PRODUTO (GALERIA + TAMANHO + PERSONALIZAÇÃO)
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
  const pixPrice = (price * (1 - CONFIG.PIX_DISCOUNT_RATE)).toFixed(2).replace('.', ',');
  const installmentVal = (price / 6).toFixed(2).replace('.', ',');
  const sizes = Array.isArray(product.sizes) && product.sizes.length ? product.sizes : ['P', 'M', 'G', 'GG'];
  const stockBySize = product.stockBySize || {};
  const leagueLabel = FILTER_LABELS[product.league || product.category] || 'DEX IMPORTS';

  let selectedSize = sizes.find(s => stockBySize[s] !== 0) || sizes[0];
  let selectedQty = 1;

  body.innerHTML = `
    <div class="product-modal-grid">
      <div class="product-modal-gallery">
        <div class="product-modal-main-wrap">
          ${product.badge ? `<span class="jersey-discount-pill">${escapeHtml(product.badge)}</span>` : ''}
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

        <div class="product-modal-price-box">
          <div class="jersey-price-main">
            ${hasDiscount ? `<span class="price-de">R$ ${orig.toFixed(2).replace('.', ',')}</span>` : ''}
            <span class="price-por" style="font-size: 24px;">R$ ${price.toFixed(2).replace('.', ',')}</span>
          </div>
          <span class="installments-info">ou em até <strong>6x de R$ ${installmentVal}</strong> sem juros</span>
          <span class="pix-save-badge" style="margin-top: 6px;"><i class="fa-brands fa-pix"></i> R$ ${pixPrice} à vista no PIX (5% OFF)</span>
        </div>

        <p class="product-modal-desc">${escapeHtml(product.description || 'Manto oficial importado padrão 1:1 com tecido respirável de alta qualidade.')}</p>

        <div class="modal-field-block">
          <label class="modal-field-label">Escolha o tamanho:</label>
          <div class="modal-sizes-row" id="modalSizesRow">
            ${sizes.map(s => {
              const outOfStock = stockBySize[s] === 0;
              return `
                <button type="button" class="modal-size-pill ${s === selectedSize ? 'active' : ''}" data-size="${escapeHtml(s)}" ${outOfStock ? 'disabled title="Indisponível"' : ''}>
                  ${escapeHtml(s)}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${product.allowsCustomization !== false ? `
          <div class="modal-custom-box">
            <div class="modal-field-label" style="margin-bottom: 8px;">
              <i class="fa-solid fa-wand-magic-sparkles" style="color: var(--color-neon-hover);"></i>
              Personalização Grátis (opcional)
            </div>
            <div class="modal-custom-inputs">
              <input type="text" id="customShirtName" class="form-control" placeholder="Nome nas costas (ex: SILVA)" maxlength="14" />
              <input type="text" id="customShirtNumber" class="form-control" placeholder="Nº (ex: 10)" maxlength="2" />
            </div>
          </div>
        ` : ''}

        <div class="modal-buy-row">
          <div class="quantity-controller modal-qty">
            <button type="button" class="qty-btn" id="modalQtyDec">-</button>
            <span class="qty-value" id="modalQtyVal">1</span>
            <button type="button" class="qty-btn" id="modalQtyInc">+</button>
          </div>
          <button type="button" class="btn-buy-jersey modal-add-btn" id="btnModalAddToCart">
            <i class="fa-solid fa-bag-shopping"></i> Adicionar à Sacola
          </button>
        </div>

        <div class="modal-trust-row">
          <span><i class="fa-solid fa-truck-fast"></i> Envio com rastreio</span>
          <span><i class="fa-solid fa-shield-halved"></i> Compra protegida</span>
          <span><i class="fa-solid fa-arrows-rotate"></i> 1ª troca facilitada</span>
        </div>
      </div>
    </div>
  `;

  // Miniaturas
  body.querySelectorAll('.modal-thumb-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      body.querySelectorAll('.modal-thumb-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mainImg = document.getElementById('modalMainImg');
      if (mainImg) mainImg.src = btn.getAttribute('data-thumb-src');
    });
  });

  // Tamanhos
  body.querySelectorAll('.modal-size-pill:not([disabled])').forEach(btn => {
    btn.addEventListener('click', () => {
      body.querySelectorAll('.modal-size-pill').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSize = btn.getAttribute('data-size');
    });
  });

  // Quantidade
  const qtyValEl = document.getElementById('modalQtyVal');
  document.getElementById('modalQtyDec')?.addEventListener('click', () => {
    if (selectedQty > 1) {
      selectedQty -= 1;
      qtyValEl.textContent = selectedQty;
    }
  });
  document.getElementById('modalQtyInc')?.addEventListener('click', () => {
    if (selectedQty < 20) {
      selectedQty += 1;
      qtyValEl.textContent = selectedQty;
    }
  });

  // Adicionar à sacola
  document.getElementById('btnModalAddToCart')?.addEventListener('click', () => {
    const customName = document.getElementById('customShirtName')?.value.trim() || '';
    const customNumber = document.getElementById('customShirtNumber')?.value.replace(/\D/g, '') || '';
    const customization = customName || customNumber ? { name: customName, number: customNumber } : null;

    modal.classList.remove('open');
    document.body.style.overflow = '';
    cart.addItem(product, selectedSize, customization, selectedQty);
    showToast(`⚡ ${product.name} (Tam. ${selectedSize}) adicionado à sacola!`);
  });

  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const modal = document.getElementById('productDetailModal');
  if (modal) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// ========================================================
// ESCUDOS POR LIGA E FILTROS
// ========================================================
function renderTeamsShields(leagueKey) {
  const container = document.getElementById('teamsShieldsTrack');
  if (!container) return;

  const teams = TEAMS_BY_LEAGUE[leagueKey] || TEAMS_BY_LEAGUE.selecoes;
  container.innerHTML = teams
    .map(
      team => `
    <button type="button" class="team-circle-item" data-team-query="${escapeHtml(team.query)}" data-team-name="${escapeHtml(team.name)}">
      <div class="team-shield-circle">
        <img src="${team.shield}" alt="${escapeHtml(team.name)}" class="team-shield-img" onerror="this.src='${CONFIG.PLACEHOLDER_IMAGE}'" />
      </div>
      <span class="team-circle-name">${escapeHtml(team.name)}</span>
    </button>
  `
    )
    .join('');

  container.querySelectorAll('.team-circle-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = btn.getAttribute('data-team-query');
      const name = btn.getAttribute('data-team-name');
      applyTeamFilter(q, name);
    });
  });
}

function applyCategoryFilter(cat, shouldScroll = true) {
  activeCategory = cat || 'todos';
  activeTeamFilter = '';
  activeSearch = '';
  renderCatalog();
  if (shouldScroll) {
    document.getElementById('lancamentos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

function applyTeamFilter(query, label) {
  activeCategory = 'todos';
  activeTeamFilter = query;
  activeSearch = '';
  renderCatalog();
  showToast(`⚽ Filtrando mantos: ${label}`);
  document.getElementById('lancamentos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function resetFilters() {
  activeCategory = 'todos';
  activeTeamFilter = '';
  activeSearch = '';
  const searchInput = document.getElementById('storeSearchInput');
  if (searchInput) searchInput.value = '';
  renderCatalog();
}

// ========================================================
// EVENTOS GERAIS DA INTERFACE
// ========================================================
function initUIEvents() {
  // Sacola
  document.getElementById('openCartBtn')?.addEventListener('click', () => cart.openDrawer());
  document.getElementById('closeCartBtn')?.addEventListener('click', () => cart.closeDrawer());
  document.getElementById('cartOverlay')?.addEventListener('click', () => cart.closeDrawer());

  // Menu mobile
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

  // Links com data-filter-trigger (navbar, mobile menu, categorias e ligas)
  document.querySelectorAll('[data-filter-trigger]').forEach(el => {
    el.addEventListener('click', (e) => {
      const cat = el.getAttribute('data-filter-trigger');
      if (cat) {
        e.preventDefault();
        closeMobileMenu();
        applyCategoryFilter(cat, true);
      }
    });
  });

  // Pills de filtro de campeonato acima da vitrine
  document.querySelectorAll('.league-filter-pill').forEach(btn => {
    btn.addEventListener('click', () => {
      applyCategoryFilter(btn.getAttribute('data-filter'), false);
    });
  });

  // Botão limpar filtro
  document.getElementById('btnClearFilter')?.addEventListener('click', resetFilters);

  // Modal de Produto
  document.getElementById('closeProductModalBtn')?.addEventListener('click', closeProductModal);
  document.getElementById('productDetailModal')?.addEventListener('click', (e) => {
    if (e.target.id === 'productDetailModal') closeProductModal();
  });

  // Busca
  const searchModal = document.getElementById('searchOverlayModal');
  const searchInput = document.getElementById('storeSearchInput');
  const openSearch = () => {
    searchModal?.classList.add('open');
    setTimeout(() => searchInput?.focus(), 80);
  };
  const closeSearch = () => searchModal?.classList.remove('open');

  document.getElementById('btnSearchTrigger')?.addEventListener('click', openSearch);
  document.getElementById('closeSearchModalBtn')?.addEventListener('click', closeSearch);
  searchModal?.addEventListener('click', (e) => {
    if (e.target.id === 'searchOverlayModal') closeSearch();
  });

  document.getElementById('storeSearchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const term = searchInput?.value.trim() || '';
    activeCategory = 'todos';
    activeTeamFilter = '';
    activeSearch = term;
    closeSearch();
    renderCatalog();
    document.getElementById('lancamentos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  // Fechar modais com ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProductModal();
      closeSearch();
      closeMobileMenu();
      cart.closeDrawer();
    }
  });

  // Setas do Carrossel de Lançamentos
  const track = document.getElementById('lancamentosTrackContainer');
  document.getElementById('btnCarouselPrev')?.addEventListener('click', () => {
    track?.scrollBy({ left: -300, behavior: 'smooth' });
  });
  document.getElementById('btnCarouselNext')?.addEventListener('click', () => {
    track?.scrollBy({ left: 300, behavior: 'smooth' });
  });

  if (track) {
    track.addEventListener('scroll', () => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      const progress = maxScroll > 0 ? (track.scrollLeft / maxScroll) * 100 : 100;
      const fill = document.getElementById('lancamentosProgressFill');
      if (fill) fill.style.width = `${Math.max(15, progress)}%`;
    });
  }

  // Abas de Ligas na seção "Compre por Time"
  const teamTabs = document.querySelectorAll('.team-tab-pill');
  teamTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      teamTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderTeamsShields(tab.getAttribute('data-league') || 'selecoes');
    });
  });

  // Setas do Carrossel de Escudos
  const teamsTrack = document.getElementById('teamsShieldsCarousel');
  document.getElementById('btnTeamsPrev')?.addEventListener('click', () => {
    teamsTrack?.scrollBy({ left: -260, behavior: 'smooth' });
  });
  document.getElementById('btnTeamsNext')?.addEventListener('click', () => {
    teamsTrack?.scrollBy({ left: 260, behavior: 'smooth' });
  });
}

function initCarouselTouchDrag() {
  const slider = document.getElementById('lancamentosTrackContainer');
  if (!slider) return;

  let isDown = false;
  let startX = 0;
  let scrollLeft = 0;

  slider.addEventListener('mousedown', (e) => {
    if (e.target.closest('button')) return;
    isDown = true;
    startX = e.pageX - slider.offsetLeft;
    scrollLeft = slider.scrollLeft;
  });

  const stopDrag = () => {
    isDown = false;
  };
  slider.addEventListener('mouseleave', stopDrag);
  slider.addEventListener('mouseup', stopDrag);

  slider.addEventListener('mousemove', (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - startX) * 1.5;
    slider.scrollLeft = scrollLeft - walk;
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
  toast._timer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
