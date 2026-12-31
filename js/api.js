import { CONFIG } from './config.js';

// Catálogo inicial oficial DEX IMPORTS (usado como fallback local quando a API está offline/prévia)
export const DEFAULT_PRODUCTS = [
  {
    id: 'manto-001',
    name: 'Camisa Flamengo I 24/25 All Sponsors - Titular',
    slug: 'camisa-flamengo-titular-24-25',
    team: 'flamengo',
    league: 'brasileirao',
    category: 'brasileirao',
    tags: ['pronta-entrega', 'brasileirao'],
    price: 149.90,
    originalPrice: 189.90,
    badge: '-21%',
    tag: 'Pronta Entrega',
    rating: 5.0,
    reviewsCount: 89,
    description: 'Manto Sagrado do Mengão versão Torcedor 2024/2025. Tecido tecnológico respirável com absorção de suor e acabamento tailandês 1:1.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    stockBySize: { P: 12, M: 18, G: 15, GG: 9, XGG: 5 },
    colors: [{ name: 'Rubro-Negro', hex: '#b91c1c' }],
    images: ['assets/jerseys/flamengo-home.jpg'],
    stock: 59,
    featured: true,
    active: true,
    allowsCustomization: true
  },
  {
    id: 'manto-002',
    name: 'Camisa Palmeiras I 24/25 All Sponsors - Titular',
    slug: 'camisa-palmeiras-titular-24-25',
    team: 'palmeiras',
    league: 'brasileirao',
    category: 'brasileirao',
    tags: ['pronta-entrega', 'brasileirao'],
    price: 149.90,
    originalPrice: 189.90,
    badge: '-21%',
    tag: 'Pronta Entrega',
    rating: 4.9,
    reviewsCount: 64,
    description: 'Manto Alviverde Imponente com textura jacquard refinada e acabamento premium. Tecido leve de alta durabilidade para jogo e dia a dia.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    stockBySize: { P: 10, M: 14, G: 16, GG: 8, XGG: 4 },
    colors: [{ name: 'Verde Esmeralda', hex: '#047857' }],
    images: ['assets/jerseys/palmeiras-home.jpg'],
    stock: 52,
    featured: true,
    active: true,
    allowsCustomization: true
  },
  {
    id: 'manto-003',
    name: 'Camisa Palmeiras II 24/25 All Sponsors - Branca',
    slug: 'camisa-palmeiras-away-24-25',
    team: 'palmeiras',
    league: 'brasileirao',
    category: 'brasileirao',
    tags: ['brasileirao'],
    price: 149.90,
    originalPrice: 189.90,
    badge: '-21%',
    tag: 'Patrocinadores',
    rating: 5.0,
    reviewsCount: 42,
    description: 'Manto reserva do Verdão na cor branca com detalhes em verde e dourado na gola e mangas. Caimento perfeito e costura reforçada.',
    sizes: ['P', 'M', 'G', 'GG'],
    stockBySize: { P: 8, M: 12, G: 10, GG: 6 },
    colors: [{ name: 'Branco e Verde', hex: '#f8fafc' }],
    images: ['assets/jerseys/palmeiras-away.jpg'],
    stock: 36,
    featured: true,
    active: true,
    allowsCustomization: true
  },
  {
    id: 'manto-004',
    name: 'Camisa Corinthians II 24/25 All Sponsors - Listrada',
    slug: 'camisa-corinthians-away-24-25',
    team: 'corinthians',
    league: 'brasileirao',
    category: 'brasileirao',
    tags: ['brasileirao', 'pronta-entrega'],
    price: 149.90,
    originalPrice: 189.90,
    badge: '-21%',
    tag: 'Mais Vendida',
    rating: 5.0,
    reviewsCount: 78,
    description: 'Camisa II do Timão com as tradicionais listras verticais em preto e branco. Gola esportiva moderna e tecido respirável premium.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    stockBySize: { P: 11, M: 15, G: 12, GG: 8, XGG: 3 },
    colors: [{ name: 'Preto Listrado', hex: '#111827' }],
    images: ['assets/jerseys/corinthians-away.jpg'],
    stock: 49,
    featured: true,
    active: true,
    allowsCustomization: true
  },
  {
    id: 'manto-005',
    name: 'Camisa Corinthians I 24/25 All Sponsors - Branca',
    slug: 'camisa-corinthians-home-24-25',
    team: 'corinthians',
    league: 'brasileirao',
    category: 'brasileirao',
    tags: ['brasileirao', 'pronta-entrega'],
    price: 149.90,
    originalPrice: 189.90,
    badge: '-21%',
    tag: 'Pronta Entrega',
    rating: 4.8,
    reviewsCount: 51,
    description: 'Manto branco oficial do Coringão. Visual limpo, elegante e fiel à história alvinegra com detalhes pretos na gola e punhos.',
    sizes: ['P', 'M', 'G', 'GG'],
    stockBySize: { P: 9, M: 13, G: 11, GG: 7 },
    colors: [{ name: 'Branco Neve', hex: '#ffffff' }],
    images: ['assets/jerseys/corinthians-home.jpg'],
    stock: 40,
    featured: true,
    active: true,
    allowsCustomization: true
  },
  {
    id: 'manto-006',
    name: 'Camisa Vasco da Gama I 24/25 All Sponsors - Cruz de Malta',
    slug: 'camisa-vasco-home-24-25',
    team: 'vasco',
    league: 'brasileirao',
    category: 'brasileirao',
    tags: ['brasileirao'],
    price: 149.90,
    originalPrice: 189.90,
    badge: '-21%',
    tag: 'Clássica',
    rating: 5.0,
    reviewsCount: 39,
    description: 'Camisa tradicional do Gigante da Colina com a icônica faixa diagonal branca sobre o manto preto. Tecido leve e confortável.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    stockBySize: { P: 7, M: 10, G: 12, GG: 6, XGG: 3 },
    colors: [{ name: 'Preto com Faixa Branca', hex: '#0a0a0a' }],
    images: ['assets/jerseys/vasco-home.jpg'],
    stock: 38,
    featured: true,
    active: true,
    allowsCustomization: true
  },
  {
    id: 'manto-007',
    name: 'Camisa Real Madrid I 24/25 Home - Champions League',
    slug: 'camisa-real-madrid-home-24-25',
    team: 'real madrid',
    league: 'laliga',
    category: 'laliga',
    tags: ['laliga', 'champions', 'pronta-entrega'],
    price: 159.90,
    originalPrice: 199.90,
    badge: '-20%',
    tag: 'Champions League',
    rating: 5.0,
    reviewsCount: 112,
    description: 'Camisa branca dos Reis da Europa com textura sutil no tecido e detalhes dourados. Ideal para personalização com nome e número.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    stockBySize: { P: 14, M: 20, G: 18, GG: 10, XGG: 6 },
    colors: [{ name: 'Branco e Dourado', hex: '#ffffff' }],
    images: ['assets/jerseys/real-madrid-home.jpg'],
    stock: 68,
    featured: true,
    active: true,
    allowsCustomization: true
  },
  {
    id: 'manto-008',
    name: 'Camisa Seleção Brasileira 2026 Canarinho Titular',
    slug: 'camisa-brasil-titular-2026',
    team: 'brasil',
    league: 'selecoes',
    category: 'selecoes',
    tags: ['selecoes', 'pronta-entrega'],
    price: 149.90,
    originalPrice: 199.90,
    badge: '-25%',
    tag: 'Seleção',
    rating: 5.0,
    reviewsCount: 140,
    description: 'A amarelinha pentacampeã com gola verde canelada, punhos contrastantes e tecido esportivo de alto desempenho.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    stockBySize: { P: 16, M: 22, G: 20, GG: 12, XGG: 5 },
    colors: [{ name: 'Amarelo Canarinho', hex: '#eab308' }],
    images: ['assets/jerseys/brasil-home.jpg'],
    stock: 75,
    featured: true,
    active: true,
    allowsCustomization: true
  },
  {
    id: 'manto-009',
    name: 'Camisa Manchester City I 24/25 Home - Premier League',
    slug: 'camisa-manchester-city-home-24-25',
    team: 'man. city',
    league: 'premier',
    category: 'premier',
    tags: ['premier', 'champions'],
    price: 159.90,
    originalPrice: 199.90,
    badge: '-20%',
    tag: 'Premier League',
    rating: 4.9,
    reviewsCount: 67,
    description: 'Manto azul celeste dos campeões ingleses com acabamento premium, gola branca estilizada e tecido dry-fit respirável.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    stockBySize: { P: 8, M: 14, G: 12, GG: 7, XGG: 4 },
    colors: [{ name: 'Azul Celeste', hex: '#38bdf8' }],
    images: ['assets/jerseys/mancity-home.jpg'],
    stock: 45,
    featured: true,
    active: true,
    allowsCustomization: true
  },
  {
    id: 'manto-010',
    name: 'Camisa Retrô Clássica Europa 90s - Edição Colecionador',
    slug: 'camisa-retro-classica-90s',
    team: 'retro',
    league: 'retro',
    category: 'retro',
    tags: ['retro', 'champions'],
    price: 179.90,
    originalPrice: 229.90,
    badge: '-22%',
    tag: 'Manto Retrô',
    rating: 5.0,
    reviewsCount: 54,
    description: 'Manto retrô anos 90 com gola polo branca clássica e listras em azul-marinho e vermelho. Peça exclusiva de colecionador DEX IMPORTS.',
    sizes: ['P', 'M', 'G', 'GG'],
    stockBySize: { P: 6, M: 9, G: 8, GG: 5 },
    colors: [{ name: 'Azul-Marinho e Vermelho', hex: '#1e3a8a' }],
    images: ['assets/jerseys/retro-classic.jpg'],
    stock: 28,
    featured: true,
    active: true,
    allowsCustomization: false
  }
];

const DEFAULT_DEMO_ORDERS = [
  {
    orderId: 'DEX-DEMO-1001',
    status: 'novo',
    isSimulated: true,
    simulationNotice: 'Pedido de exemplo — prévia',
    paymentMethod: 'pix',
    customer: {
      name: 'Lucas Ferreira (Exemplo)',
      email: 'lucas.exemplo@deximports.com.br',
      phone: '(11) 98765-4321',
      cpf: '123.456.789-00',
      address: { street: 'Av. Paulista', number: '1000', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP', cep: '01310-100' }
    },
    items: [
      { id: 'manto-001', name: 'Camisa Flamengo I 24/25 All Sponsors - Titular', size: 'G', quantity: 1, price: 149.90, total: 149.90 }
    ],
    pricing: { subtotal: 149.90, shipping: 19.90, discount: 7.50, total: 162.30 },
    createdAt: new Date(Date.now() - 3600 * 1000 * 3).toISOString()
  },
  {
    orderId: 'DEX-DEMO-1002',
    status: 'pago',
    isSimulated: true,
    simulationNotice: 'Pedido de exemplo — prévia',
    paymentMethod: 'credit_card',
    customer: {
      name: 'Camila Andrade (Exemplo)',
      email: 'camila.exemplo@deximports.com.br',
      phone: '(21) 99812-3344',
      cpf: '987.654.321-11',
      address: { street: 'Rua Voluntários da Pátria', number: '450', neighborhood: 'Botafogo', city: 'Rio de Janeiro', state: 'RJ', cep: '22270-010' }
    },
    items: [
      { id: 'manto-007', name: 'Camisa Real Madrid I 24/25 Home - Champions League', size: 'M', quantity: 1, price: 159.90, total: 159.90 },
      { id: 'manto-008', name: 'Camisa Seleção Brasileira 2026 Canarinho Titular', size: 'P', quantity: 1, price: 149.90, total: 149.90 }
    ],
    pricing: { subtotal: 309.80, shipping: 0, discount: 0, total: 309.80 },
    createdAt: new Date(Date.now() - 3600 * 1000 * 18).toISOString()
  }
];

// Hash SHA-256 com salt do acesso de demonstração da prévia (senha NUNCA em texto puro no frontend)
const PREVIEW_AUTH_SALT = 'dex-imports-v1-salt';
const PREVIEW_DEFAULT_HASH = '9e27b86eb2bee2bcf50fc36eba07759c899ca9b7e25ee8dbcee76bb80d1c9ebe';
const PREVIEW_ADMIN_IDS = ['admin', 'admin@deximports.com.br'];

// --- Helpers de Armazenamento Local (Modo Prévia) ---
function readLocal(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getLocalProducts() {
  const stored = readLocal(CONFIG.STORAGE_KEYS.PRODUCTS, null);
  if (Array.isArray(stored) && stored.length > 0) return stored;
  writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
  return [...DEFAULT_PRODUCTS];
}

function getLocalOrders() {
  const stored = readLocal(CONFIG.STORAGE_KEYS.ORDERS, null);
  if (Array.isArray(stored)) return stored;
  writeLocal(CONFIG.STORAGE_KEYS.ORDERS, DEFAULT_DEMO_ORDERS);
  return [...DEFAULT_DEMO_ORDERS];
}

function getLocalSettings() {
  const stored = readLocal(CONFIG.STORAGE_KEYS.SETTINGS, null);
  return { ...CONFIG.DEFAULT_SETTINGS, ...(stored || {}) };
}

async function sha256Hex(text) {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const data = new TextEncoder().encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }
  return '';
}

async function fetchWithTimeout(url, options = {}, timeoutMs = 1800) {
  if (!CONFIG.API_BASE_URL) {
    throw new Error('PREVIEW_OFFLINE_MODE');
  }
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return resp;
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

export function resolveAssetPath(src, depth = 0) {
  if (!src) {
    return `${'../'.repeat(depth)}${CONFIG.PLACEHOLDER_IMAGE}`;
  }
  if (/^(https?:|data:|blob:|\/)/i.test(src)) {
    return src;
  }
  return `${'../'.repeat(depth)}${src}`;
}

function applyProductFilters(list, { category, league, team, search, sort, featured, includeHidden } = {}) {
  let result = [...list];
  if (!includeHidden) {
    result = result.filter(p => p.active !== false);
  }
  if (category && category !== 'todos') {
    const cat = category.toLowerCase();
    result = result.filter(p => {
      const tags = Array.isArray(p.tags) ? p.tags.map(t => t.toLowerCase()) : [];
      return (
        (p.category || '').toLowerCase() === cat ||
        (p.league || '').toLowerCase() === cat ||
        tags.includes(cat)
      );
    });
  }
  if (league && league !== 'todos') {
    const lg = league.toLowerCase();
    result = result.filter(p => {
      const tags = Array.isArray(p.tags) ? p.tags.map(t => t.toLowerCase()) : [];
      return (
        (p.league || '').toLowerCase() === lg ||
        (p.category || '').toLowerCase() === lg ||
        tags.includes(lg)
      );
    });
  }
  if (team) {
    const tm = team.toLowerCase().trim();
    result = result.filter(
      p => (p.team || '').toLowerCase().includes(tm) || (p.name || '').toLowerCase().includes(tm)
    );
  }
  if (search) {
    const term = search.toLowerCase().trim();
    result = result.filter(
      p =>
        (p.name || '').toLowerCase().includes(term) ||
        (p.description || '').toLowerCase().includes(term) ||
        (p.team || '').toLowerCase().includes(term) ||
        (p.league || '').toLowerCase().includes(term) ||
        (p.category || '').toLowerCase().includes(term)
    );
  }
  if (featured === true || featured === 'true') {
    result = result.filter(p => p.featured === true);
  }
  if (sort === 'menor-preco') {
    result.sort((a, b) => a.price - b.price);
  } else if (sort === 'maior-preco') {
    result.sort((a, b) => b.price - a.price);
  }
  return result;
}

export const API = {
  // --- CONFIGURAÇÕES PÚBLICAS DA LOJA ---
  async getSettings() {
    try {
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/settings`);
      if (!resp.ok) throw new Error('offline');
      const json = await resp.json();
      const merged = { ...CONFIG.DEFAULT_SETTINGS, ...(json.data || {}) };
      writeLocal(CONFIG.STORAGE_KEYS.SETTINGS, merged);
      return merged;
    } catch {
      return getLocalSettings();
    }
  },

  // --- PRODUTOS PÚBLICOS (VITRINE) ---
  async getProducts(filters = {}) {
    const params = new URLSearchParams();
    if (filters.category) params.append('category', filters.category);
    if (filters.league) params.append('league', filters.league);
    if (filters.team) params.append('team', filters.team);
    if (filters.search) params.append('search', filters.search);
    if (filters.sort) params.append('sort', filters.sort);
    if (filters.featured) params.append('featured', String(filters.featured));

    try {
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/products?${params.toString()}`, {
        headers: { Accept: 'application/json' }
      });
      if (!resp.ok) throw new Error('API offline');
      const json = await resp.json();
      return json.data || [];
    } catch {
      return applyProductFilters(getLocalProducts(), filters);
    }
  },

  // --- CÁLCULO DO CHECKOUT ---
  async calculateCart(items, paymentMethod = 'pix') {
    try {
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/checkout/calculate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items, paymentMethod })
      });
      if (!resp.ok) throw new Error('Falha no cálculo do servidor');
      const json = await resp.json();
      return json.data;
    } catch {
      const catalog = getLocalProducts();
      let subtotal = 0;
      const verifiedItems = items.map(it => {
        const p = catalog.find(prod => prod.id === it.productId);
        const price = p ? Number(p.price) : Number(it.price || 149.90);
        const total = Number((price * it.quantity).toFixed(2));
        subtotal += total;
        return {
          ...it,
          id: it.productId,
          price,
          total,
          name: p ? p.name : (it.name || 'Camisa DEX IMPORTS'),
          image: p?.images?.[0] || it.image || CONFIG.PLACEHOLDER_IMAGE
        };
      });
      subtotal = Number(subtotal.toFixed(2));
      const shipping = subtotal >= CONFIG.FREE_SHIPPING_THRESHOLD ? 0 : CONFIG.DEFAULT_SHIPPING_COST;
      const discount = paymentMethod === 'pix' ? Number((subtotal * CONFIG.PIX_DISCOUNT_RATE).toFixed(2)) : 0;
      const total = Number((subtotal + shipping - discount).toFixed(2));
      return { verifiedItems, subtotal, shipping, discount, total };
    }
  },

  // --- CHECKOUT E PIX SIMULADO DEX IMPORTS ---
  async createCheckoutSession(payload) {
    try {
      const resp = await fetchWithTimeout(
        `${CONFIG.API_BASE_URL}/checkout/session`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        },
        3000
      );
      const json = await resp.json();
      if (!resp.ok) throw new Error(json.error || 'Falha ao criar cobrança');
      return json;
    } catch {
      const calc = await this.calculateCart(payload.items, payload.paymentMethod);
      const orderId = `DEX-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
      const receiver = 'DEX IMPORTS';
      const pixKey = 'pix@deximports.com.br';
      const copyCode = `00020126580014br.gov.bcb.pix0121${pixKey}520400005303986540${calc.total.toFixed(2)}5802BR5911${receiver}6009SAO PAULO62070503***6304DEX1`;

      const pixPayload = {
        receiver,
        isSimulated: true,
        simulationNotice: 'Pagamento simulado — prévia',
        qrCodeImage: `https://api.qrserver.com/v1/create-qr-code/?size=260x260&data=${encodeURIComponent(copyCode)}`,
        copyAndPaste: copyCode,
        expiresInMinutes: 30
      };

      const orderData = {
        orderId,
        status: 'novo',
        isSimulated: true,
        simulationNotice: 'Pagamento simulado — prévia',
        customer: payload.customer,
        paymentMethod: payload.paymentMethod,
        items: calc.verifiedItems,
        pricing: calc,
        createdAt: new Date().toISOString()
      };

      // Salva o pedido localmente para aparecer imediatamente no Painel Admin
      const orders = getLocalOrders();
      orders.unshift(orderData);
      writeLocal(CONFIG.STORAGE_KEYS.ORDERS, orders);

      return {
        success: true,
        orderId,
        paymentMethod: payload.paymentMethod,
        isSimulated: true,
        simulationNotice: 'Pagamento simulado — prévia',
        total: calc.total,
        pix: payload.paymentMethod === 'pix' ? pixPayload : null,
        orderData
      };
    }
  },

  // ========================================================
  // PAINEL ADMINISTRATIVO — AUTENTICAÇÃO E CRUD
  // ========================================================
  getAdminSession() {
    const session = readLocal(CONFIG.STORAGE_KEYS.ADMIN_SESSION, null);
    if (!session || !session.token) return null;
    if (session.expiresAt && Date.now() > new Date(session.expiresAt).getTime()) {
      localStorage.removeItem(CONFIG.STORAGE_KEYS.ADMIN_SESSION);
      return null;
    }
    return session;
  },

  isAdminAuthenticated() {
    return Boolean(this.getAdminSession());
  },

  adminLogout() {
    localStorage.removeItem(CONFIG.STORAGE_KEYS.ADMIN_SESSION);
  },

  async adminLogin(identifier, password) {
    // 1. Tenta autenticar no backend com hash scrypt
    try {
      const resp = await fetchWithTimeout(
        `${CONFIG.API_BASE_URL}/admin/login`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: identifier, password })
        },
        2200
      );
      const json = await resp.json();
      if (!resp.ok) {
        return { success: false, error: json.error || 'Usuário ou senha inválidos.' };
      }
      const session = { ...json, mode: 'backend' };
      writeLocal(CONFIG.STORAGE_KEYS.ADMIN_SESSION, session);
      return { success: true, session };
    } catch {
      // 2. Fallback seguro de prévia (compara apenas hash SHA-256 com salt; nunca senha em texto puro)
      const idNorm = String(identifier || '').trim().toLowerCase();
      const expectedHash = localStorage.getItem(CONFIG.STORAGE_KEYS.ADMIN_HASH) || PREVIEW_DEFAULT_HASH;
      const candidateHash = await sha256Hex(`${PREVIEW_AUTH_SALT}:${password}`);

      if (!PREVIEW_ADMIN_IDS.includes(idNorm) || candidateHash !== expectedHash) {
        return { success: false, error: 'Usuário ou senha inválidos.' };
      }

      const tokenBytes = new Uint8Array(24);
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
        crypto.getRandomValues(tokenBytes);
      }
      const token = 'dex_prev_' + Array.from(tokenBytes, b => b.toString(16).padStart(2, '0')).join('');
      const session = {
        token,
        mode: 'preview_local',
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        user: {
          username: 'admin',
          email: 'admin@deximports.com.br',
          name: 'Administrador DEX IMPORTS',
          role: 'owner'
        }
      };
      writeLocal(CONFIG.STORAGE_KEYS.ADMIN_SESSION, session);
      return { success: true, session };
    }
  },

  async adminChangePassword(currentPassword, newPassword) {
    if (!newPassword || newPassword.length < 6) {
      throw new Error('A nova senha deve ter pelo menos 6 caracteres.');
    }
    const session = this.getAdminSession();
    if (!session) throw new Error('Sessão expirada.');

    if (session.mode === 'backend') {
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/change-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session.token}`
        },
        body: JSON.stringify({ currentPassword, newPassword })
      });
      const json = await resp.json();
      if (!resp.ok) throw new Error(json.error || 'Erro ao alterar senha.');
      return true;
    }

    const expectedHash = localStorage.getItem(CONFIG.STORAGE_KEYS.ADMIN_HASH) || PREVIEW_DEFAULT_HASH;
    const currentHash = await sha256Hex(`${PREVIEW_AUTH_SALT}:${currentPassword}`);
    if (currentHash !== expectedHash) {
      throw new Error('Senha atual incorreta.');
    }
    const nextHash = await sha256Hex(`${PREVIEW_AUTH_SALT}:${newPassword}`);
    localStorage.setItem(CONFIG.STORAGE_KEYS.ADMIN_HASH, nextHash);
    return true;
  },

  async adminGetProducts() {
    const session = this.getAdminSession();
    try {
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/products`, {
        headers: { Authorization: `Bearer ${session?.token || ''}` }
      });
      if (!resp.ok) throw new Error('offline');
      const json = await resp.json();
      return { mode: 'backend', data: json.data || [] };
    } catch {
      return { mode: 'preview_local', data: getLocalProducts() };
    }
  },

  async adminSaveProduct(productData, existingId = null) {
    const session = this.getAdminSession();
    try {
      const url = existingId
        ? `${CONFIG.API_BASE_URL}/admin/products/${existingId}`
        : `${CONFIG.API_BASE_URL}/admin/products`;
      const resp = await fetchWithTimeout(
        url,
        {
          method: existingId ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session?.token || ''}`
          },
          body: JSON.stringify(productData)
        },
        3000
      );
      if (!resp.ok) throw new Error('offline');
      const json = await resp.json();
      return json.data;
    } catch {
      const list = getLocalProducts();
      const price = Number(productData.price) || 0;
      const originalPrice = productData.originalPrice ? Number(productData.originalPrice) : null;
      const badge =
        originalPrice && originalPrice > price
          ? `-${Math.round(((originalPrice - price) / originalPrice) * 100)}%`
          : (productData.badge || '');

      const normalized = {
        name: String(productData.name || '').trim(),
        description: String(productData.description || '').trim(),
        price,
        originalPrice: originalPrice && originalPrice > price ? originalPrice : null,
        badge,
        category: (productData.category || 'brasileirao').toLowerCase(),
        league: (productData.league || productData.category || 'brasileirao').toLowerCase(),
        tags: Array.isArray(productData.tags) && productData.tags.length
          ? productData.tags
          : [(productData.category || 'brasileirao').toLowerCase()],
        tag: productData.tag || CONFIG.CATEGORIES.find(c => c.id === (productData.category || '').toLowerCase())?.label || 'DEX IMPORTS',
        sizes: Array.isArray(productData.sizes) && productData.sizes.length ? productData.sizes : ['P', 'M', 'G', 'GG'],
        stockBySize: productData.stockBySize || {},
        images: Array.isArray(productData.images) && productData.images.length ? productData.images : [CONFIG.PLACEHOLDER_IMAGE],
        featured: Boolean(productData.featured),
        active: productData.active !== false,
        allowsCustomization: productData.allowsCustomization !== false,
        rating: Number(productData.rating) || 5.0,
        reviewsCount: Number(productData.reviewsCount) || 1,
        updatedAt: new Date().toISOString()
      };

      if (existingId) {
        const idx = list.findIndex(p => p.id === existingId);
        if (idx > -1) {
          list[idx] = { ...list[idx], ...normalized, id: existingId };
          writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, list);
          return list[idx];
        }
      }

      const created = {
        id: `manto-${Date.now()}`,
        slug: normalized.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        team: normalized.name.toLowerCase(),
        colors: [{ name: 'Oficial', hex: '#0a0a0a' }],
        createdAt: new Date().toISOString(),
        ...normalized
      };
      list.unshift(created);
      writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, list);
      return created;
    }
  },

  async adminToggleProduct(id) {
    const session = this.getAdminSession();
    try {
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/products/${id}/toggle`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${session?.token || ''}` }
      });
      if (!resp.ok) throw new Error('offline');
      const json = await resp.json();
      return json.data;
    } catch {
      const list = getLocalProducts();
      const idx = list.findIndex(p => p.id === id);
      if (idx === -1) return null;
      list[idx].active = list[idx].active === false;
      list[idx].updatedAt = new Date().toISOString();
      writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, list);
      return list[idx];
    }
  },

  async adminDeleteProduct(id) {
    const session = this.getAdminSession();
    try {
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/products/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${session?.token || ''}` }
      });
      if (!resp.ok) throw new Error('offline');
      return true;
    } catch {
      const list = getLocalProducts().filter(p => p.id !== id);
      writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, list);
      return true;
    }
  },

  async adminUploadImage(file) {
    const compressedDataUrl = await compressImageFile(file, 850, 0.82);
    const session = this.getAdminSession();

    try {
      const resp = await fetchWithTimeout(
        `${CONFIG.API_BASE_URL}/admin/upload`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session?.token || ''}`
          },
          body: JSON.stringify({ dataUrl: compressedDataUrl, filename: file.name })
        },
        4000
      );
      if (!resp.ok) throw new Error('offline');
      const json = await resp.json();
      // Backend retorna caminho /uploads/... -> monta URL completa do servidor backend
      const origin = CONFIG.API_BASE_URL.replace(/\/api\/v1\/?$/, '');
      return `${origin}${json.url}`;
    } catch {
      return compressedDataUrl;
    }
  },

  async adminSaveSettings(settingsData) {
    const session = this.getAdminSession();
    const merged = { ...getLocalSettings(), ...settingsData };
    writeLocal(CONFIG.STORAGE_KEYS.SETTINGS, merged);

    try {
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/settings`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.token || ''}`
        },
        body: JSON.stringify(merged)
      });
      if (!resp.ok) throw new Error('offline');
      const json = await resp.json();
      writeLocal(CONFIG.STORAGE_KEYS.SETTINGS, json.data);
      return json.data;
    } catch {
      return merged;
    }
  },

  async adminGetOrders() {
    const session = this.getAdminSession();
    try {
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/orders`, {
        headers: { Authorization: `Bearer ${session?.token || ''}` }
      });
      if (!resp.ok) throw new Error('offline');
      const json = await resp.json();
      return json.data || [];
    } catch {
      return getLocalOrders();
    }
  },

  async adminUpdateOrderStatus(orderId, status) {
    const session = this.getAdminSession();
    try {
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/orders/${orderId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${session?.token || ''}`
        },
        body: JSON.stringify({ status })
      });
      if (!resp.ok) throw new Error('offline');
      const json = await resp.json();
      return json.data;
    } catch {
      const orders = getLocalOrders();
      const idx = orders.findIndex(o => o.orderId === orderId);
      if (idx === -1) return null;
      orders[idx].status = status;
      orders[idx].updatedAt = new Date().toISOString();
      writeLocal(CONFIG.STORAGE_KEYS.ORDERS, orders);
      return orders[idx];
    }
  }
};

function compressImageFile(file, maxSize = 850, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Falha ao ler arquivo de imagem.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Arquivo selecionado não é uma imagem válida.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxSize || height > maxSize) {
          if (width >= height) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          } else {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
