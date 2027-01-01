import { CONFIG } from './config.js';

// ========================================================
// SEEDS INICIAIS DEX IMPORTS (V2)
// ========================================================
export const DEFAULT_PRODUCTS = [
  {
    id: 'manto-001',
    name: 'Camisa Flamengo I 24/25 All Sponsors - Titular',
    slug: 'camisa-flamengo-titular-24-25',
    team: 'flamengo',
    league: 'brasileirao',
    category: 'brasileirao',
    categories: ['brasileirao', 'pronta-entrega'],
    tags: ['pronta-entrega', 'brasileirao'],
    price: 149.90,
    originalPrice: 189.90,
    badge: '-21%',
    tag: 'Pronta Entrega',
    rating: 5.0,
    reviewsCount: 89,
    description: 'Manto Sagrado do Mengão versão Torcedor 2024/2025. Tecido tecnológico respirável com absorção de suor e acabamento tailandês 1:1.',
    seoTitle: 'Camisa Flamengo I 24/25 Titular | DEX IMPORTS',
    seoDescription: 'Compre a Camisa Flamengo I 24/25 na DEX IMPORTS com personalização grátis e 5% OFF no PIX.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    stockBySize: { P: 12, M: 18, G: 15, GG: 2, XGG: 0 },
    colors: [{ name: 'Rubro-Negro', hex: '#b91c1c' }],
    images: ['assets/jerseys/flamengo-home.jpg'],
    stock: 47,
    featured: true,
    featuredOrder: 1,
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
    categories: ['brasileirao', 'pronta-entrega'],
    tags: ['pronta-entrega', 'brasileirao'],
    price: 149.90,
    originalPrice: 189.90,
    badge: '-21%',
    tag: 'Pronta Entrega',
    rating: 4.9,
    reviewsCount: 64,
    description: 'Manto Alviverde Imponente com textura jacquard refinada e acabamento premium. Tecido leve de alta durabilidade para jogo e dia a dia.',
    seoTitle: 'Camisa Palmeiras I 24/25 Titular | DEX IMPORTS',
    seoDescription: 'Manto Alviverde 24/25 importado 1:1 com envio para todo o Brasil.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    stockBySize: { P: 10, M: 14, G: 16, GG: 8, XGG: 2 },
    colors: [{ name: 'Verde Esmeralda', hex: '#047857' }],
    images: ['assets/jerseys/palmeiras-home.jpg'],
    stock: 50,
    featured: true,
    featuredOrder: 2,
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
    categories: ['brasileirao'],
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
    featuredOrder: 3,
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
    categories: ['brasileirao', 'pronta-entrega'],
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
    featuredOrder: 4,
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
    categories: ['brasileirao', 'pronta-entrega'],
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
    featuredOrder: 5,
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
    categories: ['brasileirao'],
    tags: ['brasileirao'],
    price: 149.90,
    originalPrice: 189.90,
    badge: '-21%',
    tag: 'Clássica',
    rating: 5.0,
    reviewsCount: 39,
    description: 'Camisa tradicional do Gigante da Colina com a icônica faixa diagonal branca sobre o manto preto. Tecido leve e confortável.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    stockBySize: { P: 7, M: 10, G: 12, GG: 1, XGG: 3 },
    colors: [{ name: 'Preto com Faixa Branca', hex: '#0a0a0a' }],
    images: ['assets/jerseys/vasco-home.jpg'],
    stock: 33,
    featured: true,
    featuredOrder: 6,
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
    categories: ['laliga', 'champions', 'pronta-entrega'],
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
    featuredOrder: 7,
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
    categories: ['selecoes', 'pronta-entrega'],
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
    featuredOrder: 8,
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
    categories: ['premier', 'champions'],
    tags: ['premier', 'champions'],
    price: 159.90,
    originalPrice: 199.90,
    badge: '-20%',
    tag: 'Premier League',
    rating: 4.9,
    reviewsCount: 67,
    description: 'Manto azul celeste dos campeões ingleses com acabamento premium, gola branca estilizada e tecido dry-fit respirável.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    stockBySize: { P: 2, M: 14, G: 12, GG: 7, XGG: 4 },
    colors: [{ name: 'Azul Celeste', hex: '#38bdf8' }],
    images: ['assets/jerseys/mancity-home.jpg'],
    stock: 39,
    featured: true,
    featuredOrder: 9,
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
    categories: ['retro', 'champions'],
    tags: ['retro', 'champions'],
    price: 179.90,
    originalPrice: 229.90,
    badge: '-22%',
    tag: 'Manto Retrô',
    rating: 5.0,
    reviewsCount: 54,
    description: 'Manto retrô anos 90 com gola polo branca clássica e listras em azul-marinho e vermelho. Peça exclusiva de colecionador DEX IMPORTS.',
    sizes: ['P', 'M', 'G', 'GG'],
    stockBySize: { P: 6, M: 2, G: 8, GG: 1 },
    colors: [{ name: 'Azul-Marinho e Vermelho', hex: '#1e3a8a' }],
    images: ['assets/jerseys/retro-classic.jpg'],
    stock: 17,
    featured: true,
    featuredOrder: 10,
    active: true,
    allowsCustomization: false
  },
  {
    id: 'manto-011',
    name: 'Camisa São Paulo I 24/25 Tricolor - Titular',
    slug: 'camisa-sao-paulo-home-24-25',
    team: 'sao paulo',
    league: 'brasileirao',
    category: 'brasileirao',
    categories: ['brasileirao', 'pronta-entrega'],
    tags: ['brasileirao', 'pronta-entrega'],
    price: 149.90,
    originalPrice: 189.90,
    badge: '-21%',
    tag: 'Brasileirão',
    rating: 4.9,
    reviewsCount: 48,
    description: 'Manto tricolor paulista com faixas clássicas no peito e tecido dry-fit respirável padrão 1:1.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    stockBySize: { P: 10, M: 14, G: 12, GG: 7, XGG: 3 },
    colors: [{ name: 'Branco Tricolor', hex: '#ffffff' }],
    images: ['assets/jerseys/corinthians-home.jpg'],
    stock: 46,
    featured: true,
    featuredOrder: 11,
    active: true,
    allowsCustomization: true
  },
  {
    id: 'manto-012',
    name: 'Camisa Botafogo I 24/25 Alvinegra - Titular',
    slug: 'camisa-botafogo-home-24-25',
    team: 'botafogo',
    league: 'brasileirao',
    category: 'brasileirao',
    categories: ['brasileirao'],
    tags: ['brasileirao'],
    price: 149.90,
    originalPrice: 189.90,
    badge: '-21%',
    tag: 'Campeão',
    rating: 5.0,
    reviewsCount: 62,
    description: 'Manto listrado em preto e branco da Estrela Solitária com acabamento premium e personalização oficial.',
    sizes: ['P', 'M', 'G', 'GG'],
    stockBySize: { P: 9, M: 13, G: 11, GG: 5 },
    colors: [{ name: 'Preto e Branco', hex: '#111827' }],
    images: ['assets/jerseys/corinthians-away.jpg'],
    stock: 38,
    featured: true,
    featuredOrder: 12,
    active: true,
    allowsCustomization: true
  },
  {
    id: 'manto-013',
    name: 'Camisa Barcelona I 24/25 Home - La Liga',
    slug: 'camisa-barcelona-home-24-25',
    team: 'barcelona',
    league: 'laliga',
    category: 'laliga',
    categories: ['laliga', 'champions'],
    tags: ['laliga', 'champions'],
    price: 159.90,
    originalPrice: 199.90,
    badge: '-20%',
    tag: 'La Liga',
    rating: 4.9,
    reviewsCount: 71,
    description: 'Manto blaugrana versão 24/25 com detalhes clássicos e tecido de alta respirabilidade.',
    sizes: ['P', 'M', 'G', 'GG', 'XGG'],
    stockBySize: { P: 8, M: 12, G: 15, GG: 6, XGG: 2 },
    colors: [{ name: 'Azul e Grená', hex: '#1d4ed8' }],
    images: ['assets/jerseys/retro-classic.jpg'],
    stock: 43,
    featured: true,
    featuredOrder: 13,
    active: true,
    allowsCustomization: true
  },
  {
    id: 'manto-014',
    name: 'Camisa Arsenal I 24/25 Home - Premier League',
    slug: 'camisa-arsenal-home-24-25',
    team: 'arsenal',
    league: 'premier',
    category: 'premier',
    categories: ['premier', 'champions'],
    tags: ['premier', 'champions'],
    price: 159.90,
    originalPrice: 199.90,
    badge: '-20%',
    tag: 'Premier League',
    rating: 5.0,
    reviewsCount: 55,
    description: 'Manto dos Gunners temporada 24/25 em tecido leve tailandês 1:1 com detalhes contrastantes.',
    sizes: ['P', 'M', 'G', 'GG'],
    stockBySize: { P: 7, M: 11, G: 10, GG: 4 },
    colors: [{ name: 'Vermelho e Branco', hex: '#dc2626' }],
    images: ['assets/jerseys/flamengo-home.jpg'],
    stock: 32,
    featured: true,
    featuredOrder: 14,
    active: true,
    allowsCustomization: true
  }
];

const DEFAULT_COUPONS = [
  {
    id: 'cup-001',
    code: 'BEMVINDO10',
    type: 'percent',
    value: 10,
    minOrder: 100,
    startDate: '2026-01-01',
    endDate: '2027-12-31',
    maxUses: 500,
    maxPerCustomer: 1,
    usedCount: 14,
    usedBy: [],
    active: true,
    description: '10% OFF na primeira compra acima de R$ 100'
  },
  {
    id: 'cup-002',
    code: 'FRETEGRATIS',
    type: 'free_shipping',
    value: 0,
    minOrder: 0,
    startDate: '2026-01-01',
    endDate: '2027-12-31',
    maxUses: 200,
    maxPerCustomer: 2,
    usedCount: 9,
    usedBy: [],
    active: true,
    description: 'Frete grátis em qualquer pedido'
  },
  {
    id: 'cup-003',
    code: 'DEX20',
    type: 'fixed',
    value: 20,
    minOrder: 140,
    startDate: '2026-01-01',
    endDate: '2027-12-31',
    maxUses: 100,
    maxPerCustomer: 1,
    usedCount: 4,
    usedBy: [],
    active: true,
    description: 'R$ 20 de desconto em compras acima de R$ 140'
  }
];

const DEFAULT_PROMOTIONS = [
  {
    id: 'promo-001',
    title: 'Premier League com 15% OFF',
    targetType: 'category', // 'category' | 'product'
    targetId: 'premier',
    discountPercent: 15,
    startDate: '2026-01-01',
    endDate: '2027-12-31',
    active: false
  }
];

const DEFAULT_BANNERS = [
  {
    id: 'ban-001',
    badge: 'DEX IMPORTS • MANTOS IMPORTADOS 1:1',
    titleLine1: 'VISTA O MANTO',
    titleLine2: 'DO SEU TIME',
    subtitle: 'As melhores camisas de time tailandesas 1:1 com qualidade premium, descontos no PIX e personalização com nome e número oficial.',
    ctaText: 'Garanta Já o Seu!',
    link: '#lancamentos',
    filterTarget: 'todos',
    image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=1200&auto=format&fit=crop&q=80',
    order: 1,
    active: true
  },
  {
    id: 'ban-002',
    badge: 'COLEÇÃO EUROPA 24/25',
    titleLine1: 'CHAMPIONS',
    titleLine2: 'LEAGUE 1:1',
    subtitle: 'Real Madrid, Manchester City e clássicos retrô europeus com 5% OFF no PIX e cupom BEMVINDO10.',
    ctaText: 'Ver Europeus',
    link: '#lancamentos',
    filterTarget: 'champions',
    image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=1200&auto=format&fit=crop&q=80',
    order: 2,
    active: true
  }
];

function makeShieldSvg(abbr, bg1, bg2, fg = '#ffffff') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${bg1}"/><stop offset="100%" stop-color="${bg2}"/></linearGradient></defs><path d="M40 6 L68 16 V42 C68 58 56 69 40 75 C24 69 12 58 12 42 V16 Z" fill="url(#g)" stroke="#0f172a" stroke-width="2.5"/><text x="40" y="48" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="18" fill="${fg}">${abbr}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const DEFAULT_TEAMS = [
  { id: 't-brasil', name: 'Brasil', query: 'brasil', league: 'selecoes', shield: makeShieldSvg('BRA', '#facc15', '#16a34a', '#052e16') },
  { id: 't-arg', name: 'Argentina', query: 'argentina', league: 'selecoes', shield: makeShieldSvg('ARG', '#38bdf8', '#ffffff', '#0f172a') },
  { id: 't-fra', name: 'França', query: 'franca', league: 'selecoes', shield: makeShieldSvg('FRA', '#1d4ed8', '#dc2626') },
  { id: 't-ale', name: 'Alemanha', query: 'alemanha', league: 'selecoes', shield: makeShieldSvg('ALE', '#111827', '#eab308') },
  { id: 't-por', name: 'Portugal', query: 'portugal', league: 'selecoes', shield: makeShieldSvg('POR', '#dc2626', '#15803d') },
  { id: 't-fla', name: 'Flamengo', query: 'flamengo', league: 'brasileirao', shield: makeShieldSvg('FLA', '#dc2626', '#0a0a0a') },
  { id: 't-pal', name: 'Palmeiras', query: 'palmeiras', league: 'brasileirao', shield: makeShieldSvg('PAL', '#15803d', '#065f46') },
  { id: 't-cor', name: 'Corinthians', query: 'corinthians', league: 'brasileirao', shield: makeShieldSvg('COR', '#111827', '#334155') },
  { id: 't-vas', name: 'Vasco', query: 'vasco', league: 'brasileirao', shield: makeShieldSvg('VAS', '#0a0a0a', '#475569') },
  { id: 't-spfc', name: 'São Paulo', query: 'sao paulo', league: 'brasileirao', shield: makeShieldSvg('SPFC', '#dc2626', '#111827') },
  { id: 't-city', name: 'Man. City', query: 'manchester city', league: 'premier', shield: makeShieldSvg('MCI', '#38bdf8', '#0284c7') },
  { id: 't-real', name: 'Real Madrid', query: 'real madrid', league: 'premier', shield: makeShieldSvg('RMA', '#f8fafc', '#f59e0b', '#0f172a') },
  { id: 't-ars', name: 'Arsenal', query: 'arsenal', league: 'premier', shield: makeShieldSvg('ARS', '#ef4444', '#991b1b') },
  { id: 't-bar', name: 'Barcelona', query: 'barcelona', league: 'premier', shield: makeShieldSvg('BAR', '#1d4ed8', '#b91c1c') }
];

const daysAgo = (d) => new Date(Date.now() - d * 24 * 3600 * 1000).toISOString();

const DEFAULT_DEMO_ORDERS = [
  {
    orderId: 'DEX-DEMO-1001',
    status: 'aguardando_pagamento',
    isSimulated: true,
    simulationNotice: 'Pagamento simulado — prévia',
    paymentGateway: 'mercadopago',
    paymentMethod: 'pix',
    pixExpiresAt: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
    shippingMethod: 'entrega',
    trackingCode: '',
    couponCode: 'BEMVINDO10',
    couponDiscount: 14.99,
    customer: {
      name: 'Lucas Ferreira',
      email: 'lucas.ferreira@exemplo.com',
      phone: '(11) 98765-4321',
      cpf: '123.456.789-00',
      address: { street: 'Av. Paulista', number: '1000', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP', cep: '01310-100' }
    },
    items: [
      { id: 'manto-001', name: 'Camisa Flamengo I 24/25 All Sponsors - Titular', size: 'G', quantity: 1, price: 149.90, total: 149.90 }
    ],
    pricing: { subtotal: 149.90, shipping: 19.90, discount: 7.50, couponDiscount: 14.99, total: 147.31 },
    createdAt: daysAgo(0.1)
  },
  {
    orderId: 'DEX-DEMO-1002',
    status: 'pago',
    isSimulated: true,
    simulationNotice: 'Pedido de exemplo — prévia',
    paymentGateway: 'mercadopago',
    paymentMethod: 'credit_card',
    installments: 3,
    installmentAmount: 103.27,
    interestFree: true,
    shippingMethod: 'entrega',
    trackingCode: '',
    couponCode: '',
    couponDiscount: 0,
    customer: {
      name: 'Camila Andrade',
      email: 'camila.andrade@exemplo.com',
      phone: '(21) 99812-3344',
      cpf: '987.654.321-11',
      address: { street: 'Rua Voluntários da Pátria', number: '450', neighborhood: 'Botafogo', city: 'Rio de Janeiro', state: 'RJ', cep: '22270-010' }
    },
    items: [
      { id: 'manto-007', name: 'Camisa Real Madrid I 24/25 Home - Champions League', size: 'M', quantity: 1, price: 159.90, total: 159.90 },
      { id: 'manto-008', name: 'Camisa Seleção Brasileira 2026 Canarinho Titular', size: 'P', quantity: 1, price: 149.90, total: 149.90 }
    ],
    pricing: { subtotal: 309.80, shipping: 0, discount: 0, couponDiscount: 0, total: 309.80 },
    createdAt: daysAgo(1)
  },
  {
    orderId: 'DEX-DEMO-1003',
    status: 'enviado',
    isSimulated: true,
    simulationNotice: 'Pedido de exemplo — prévia',
    paymentMethod: 'pix',
    shippingMethod: 'entrega',
    trackingCode: 'BR458921004BR',
    couponCode: 'FRETEGRATIS',
    couponDiscount: 19.90,
    customer: {
      name: 'Matheus Oliveira',
      email: 'matheus.oliveira@exemplo.com',
      phone: '(31) 99123-7788',
      cpf: '456.123.789-22',
      address: { street: 'Av. Afonso Pena', number: '820', neighborhood: 'Centro', city: 'Belo Horizonte', state: 'MG', cep: '30130-003' }
    },
    items: [
      { id: 'manto-002', name: 'Camisa Palmeiras I 24/25 All Sponsors - Titular', size: 'GG', quantity: 1, price: 149.90, total: 149.90 }
    ],
    pricing: { subtotal: 149.90, shipping: 0, discount: 7.50, couponDiscount: 0, total: 142.40 },
    createdAt: daysAgo(4)
  },
  {
    orderId: 'DEX-DEMO-1004',
    status: 'entregue',
    isSimulated: true,
    simulationNotice: 'Pedido de exemplo — prévia',
    paymentMethod: 'pix',
    shippingMethod: 'entrega',
    trackingCode: 'BR991245780BR',
    couponCode: '',
    couponDiscount: 0,
    customer: {
      name: 'Camila Andrade',
      email: 'camila.andrade@exemplo.com',
      phone: '(21) 99812-3344',
      cpf: '987.654.321-11',
      address: { street: 'Rua Voluntários da Pátria', number: '450', neighborhood: 'Botafogo', city: 'Rio de Janeiro', state: 'RJ', cep: '22270-010' }
    },
    items: [
      { id: 'manto-009', name: 'Camisa Manchester City I 24/25 Home - Premier League', size: 'G', quantity: 1, price: 159.90, total: 159.90 },
      { id: 'manto-010', name: 'Camisa Retrô Clássica Europa 90s - Edição Colecionador', size: 'M', quantity: 1, price: 179.90, total: 179.90 }
    ],
    pricing: { subtotal: 339.80, shipping: 0, discount: 16.99, couponDiscount: 0, total: 322.81 },
    createdAt: daysAgo(11)
  },
  {
    orderId: 'DEX-DEMO-1005',
    status: 'entregue',
    isSimulated: true,
    simulationNotice: 'Pedido de exemplo — prévia',
    paymentMethod: 'credit_card',
    shippingMethod: 'retirada',
    trackingCode: '',
    couponCode: 'DEX20',
    couponDiscount: 20,
    customer: {
      name: 'Bruno Henrique Costa',
      email: 'bruno.costa@exemplo.com',
      phone: '(11) 97445-1209',
      cpf: '321.654.987-33',
      address: { street: 'Retirada no Local', number: '-', neighborhood: 'Centro', city: 'São Paulo', state: 'SP', cep: '01310-100' }
    },
    items: [
      { id: 'manto-004', name: 'Camisa Corinthians II 24/25 All Sponsors - Listrada', size: 'M', quantity: 2, price: 149.90, total: 299.80 }
    ],
    pricing: { subtotal: 299.80, shipping: 0, discount: 0, couponDiscount: 20, total: 279.80 },
    createdAt: daysAgo(19)
  }
];

const DEFAULT_REVIEWS = [
  {
    id: 'rev-001',
    productId: 'manto-001',
    author: 'Gabriel M.',
    rating: 5,
    comment: 'Qualidade absurda! Tecido muito confortável e chegou rapidinho com rastreio.',
    reply: 'Valeu Gabriel! Tamo junto, aproveite seu manto novo!',
    status: 'aprovada',
    createdAt: daysAgo(5)
  },
  {
    id: 'rev-002',
    productId: 'manto-007',
    author: 'Thiago S.',
    rating: 5,
    comment: 'A camisa do Real Madrid ficou perfeita com a personalização. Recomendo demais a DEX IMPORTS!',
    reply: '',
    status: 'aprovada',
    createdAt: daysAgo(3)
  },
  {
    id: 'rev-003',
    productId: 'manto-002',
    author: 'Fernanda R.',
    rating: 4,
    comment: 'Linda demais, comprei de presente para meu namorado e serviu certinho.',
    reply: '',
    status: 'pendente',
    createdAt: daysAgo(0.5)
  }
];

const DEFAULT_PAGES = [
  {
    slug: 'sobre',
    title: 'Sobre a DEX IMPORTS',
    seoTitle: 'Sobre a DEX IMPORTS | Camisas de Time 1:1',
    seoDescription: 'Conheça a história e o padrão de qualidade das camisas importadas da DEX IMPORTS.',
    content: 'A DEX IMPORTS nasceu da paixão pelo futebol e pela qualidade. Trabalhamos com camisas tailandesas padrão 1:1, tecidos respiráveis de alta durabilidade, personalização oficial e envio rastreado para todo o Brasil.\n\nNosso compromisso é entregar o manto do seu time com atendimento humano no WhatsApp e transparência em cada etapa do pedido.'
  },
  {
    slug: 'trocas',
    title: 'Trocas e Devoluções',
    seoTitle: 'Política de Trocas e Devoluções | DEX IMPORTS',
    seoDescription: 'Saiba como funciona a primeira troca grátis e devolução de produtos na DEX IMPORTS.',
    content: 'Você tem até 7 dias corridos após o recebimento para solicitar troca ou devolução por arrependimento (produtos sem uso, com etiqueta e sem personalização).\n\nEm caso de defeito de fabricação, realizamos a substituição sem nenhum custo adicional. Basta chamar nossa equipe no WhatsApp informando o número do pedido.'
  },
  {
    slug: 'faq',
    title: 'Perguntas Frequentes',
    seoTitle: 'Perguntas Frequentes (FAQ) | DEX IMPORTS',
    seoDescription: 'Tire suas dúvidas sobre tamanhos, prazos de entrega, PIX e personalização.',
    content: '1. Qual a qualidade das camisas?\nTrabalhamos com padrão tailandês 1:1, tecido leve dry-fit e acabamento fiel.\n\n2. Como escolho o tamanho ideal?\nRecomendamos conferir nossas medidas ou pedir um tamanho acima se preferir caimento mais solto.\n\n3. Qual o prazo de envio?\nPedidos em pronta entrega são postados em até 24h úteis com código de rastreio.\n\n4. Tem desconto no PIX?\nSim! Desconto automático aplicado no checkout.'
  },
  {
    slug: 'privacidade',
    title: 'Política de Privacidade',
    seoTitle: 'Política de Privacidade | DEX IMPORTS',
    seoDescription: 'Como protegemos seus dados pessoais em conformidade com a LGPD.',
    content: 'A DEX IMPORTS respeita a sua privacidade e cumpre integralmente a Lei Geral de Proteção de Dados (LGPD).\n\nSeus dados cadastrais são utilizados exclusivamente para processamento de pedidos, emissão de entrega e comunicação de rastreamento. Jamais vendemos ou compartilhamos suas informações com terceiros não autorizados.'
  }
];

const DEFAULT_ABANDONED = [
  {
    id: 'ab-001',
    name: 'Pedro Augusto',
    phone: '5511988221144',
    email: 'pedro.augusto@exemplo.com',
    items: [{ name: 'Camisa Flamengo I 24/25 All Sponsors - Titular', size: 'G', quantity: 1, price: 149.90 }],
    total: 149.90,
    recovered: false,
    updatedAt: daysAgo(0.2)
  },
  {
    id: 'ab-002',
    name: 'Mariana Lopes',
    phone: '5521994432211',
    email: 'mariana.lopes@exemplo.com',
    items: [{ name: 'Camisa Seleção Brasileira 2026 Canarinho Titular', size: 'P', quantity: 2, price: 149.90 }],
    total: 299.80,
    recovered: false,
    updatedAt: daysAgo(1.2)
  }
];

// Hashes SHA-256 com salt (nenhuma senha em texto puro no frontend!)
const PREVIEW_AUTH_SALT = 'dex-imports-v1-salt';
const DEFAULT_ADMIN_USERS = [
  {
    id: 'usr-owner-1',
    name: 'Dono DEX IMPORTS',
    username: 'admin',
    email: 'contato@rwcdigital.com.br',
    role: 'owner',
    active: true,
    passwordHash: '9e27b86eb2bee2bcf50fc36eba07759c899ca9b7e25ee8dbcee76bb80d1c9ebe',
    createdAt: daysAgo(30)
  },
  {
    id: 'usr-staff-1',
    name: 'Atendimento / Equipe',
    username: 'equipe',
    email: 'equipe@deximports.com.br',
    role: 'staff',
    active: true,
    passwordHash: '87bed29dc7e57b4b1fd498e373ef43ea55e2e60b32710611eda796c96cb235bf',
    createdAt: daysAgo(15)
  }
];

// ========================================================
// HELPERS LOCALSTORAGE & CRYPTO
// ========================================================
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

function ensureSeed(key, seedValue) {
  const stored = readLocal(key, null);
  if (stored !== null) return stored;
  writeLocal(key, seedValue);
  return JSON.parse(JSON.stringify(seedValue));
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

let _backendOfflineMemo = false;

async function fetchWithTimeout(url, options = {}, timeoutMs = 1200) {
  if (!CONFIG.API_BASE_URL || _backendOfflineMemo) throw new Error('PREVIEW_OFFLINE_MODE');
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(id);
    return resp;
  } catch (err) {
    clearTimeout(id);
    _backendOfflineMemo = true;
    throw err;
  }
}

export function resolveAssetPath(src, depth = 0) {
  if (!src) return `${'../'.repeat(depth)}${CONFIG.PLACEHOLDER_IMAGE}`;
  if (/^(https?:|data:|blob:|\/)/i.test(src)) return src;
  return `${'../'.repeat(depth)}${src}`;
}

export function formatBRL(val) {
  return `R$ ${Number(val || 0).toFixed(2).replace('.', ',')}`;
}

// ========================================================
// MERCADO PAGO — HELPERS DE CREDENCIAIS, PARCELAMENTO E SEGURANÇA
// ========================================================
export function detectMercadoPagoEnv(credential) {
  const clean = String(credential || '').trim();
  if (!clean) return 'empty';
  if (/^TEST-[A-Za-z0-9_-]{12,}$/.test(clean)) return 'test';
  if (/^APP_USR-[A-Za-z0-9_-]{12,}$/.test(clean)) return 'production';
  return 'invalid';
}

export function maskMercadoPagoToken(token) {
  const clean = String(token || '').trim();
  if (!clean) return '';
  const prefix = clean.startsWith('APP_USR-')
    ? 'APP_USR-'
    : clean.startsWith('TEST-')
      ? 'TEST-'
      : '';
  const tail = clean.slice(-4);
  return `${prefix}••••••••••••••••${tail}`;
}

export function getWebhookEndpointUrl() {
  if (CONFIG.API_BASE_URL === '/api/v1' && typeof window !== 'undefined') {
    return `${window.location.origin}/api/v1/webhooks/mercadopago`;
  }
  if (CONFIG.API_BASE_URL) {
    return `${CONFIG.API_BASE_URL.replace(/\/$/, '')}/webhooks/mercadopago`;
  }
  return 'https://dex-imports.vercel.app/api/v1/webhooks/mercadopago';
}

export function calculateInstallmentOptions(baseAmount, settings = null) {
  const s = settings || getLocalSettings();
  const amount = Math.max(0, Number(baseAmount) || 0);
  const maxInst = Math.min(12, Math.max(1, parseInt(s.maxInstallments ?? 12, 10) || 12));
  const minVal = Math.max(0, Number(s.minInstallmentValue ?? 30));
  const mode = s.installmentInterestMode || 'merchant_until_x';
  const freeUntil = mode === 'merchant_all'
    ? maxInst
    : mode === 'customer_all'
      ? 1
      : Math.min(maxInst, Math.max(1, parseInt(s.interestFreeInstallments ?? 6, 10) || 6));
  const monthlyRate = Math.max(0, Number(s.installmentMonthlyInterestRate ?? 2.99)) / 100;

  const options = [];
  for (let n = 1; n <= maxInst; n++) {
    const interestFree = n === 1 || n <= freeUntil;
    let installmentAmount;
    let totalAmount;

    if (interestFree || monthlyRate === 0) {
      totalAmount = Number(amount.toFixed(2));
      installmentAmount = Number((amount / n).toFixed(2));
    } else {
      const factor = (monthlyRate * Math.pow(1 + monthlyRate, n)) / (Math.pow(1 + monthlyRate, n) - 1);
      installmentAmount = Number((amount * factor).toFixed(2));
      totalAmount = Number((installmentAmount * n).toFixed(2));
    }

    if (n > 1 && minVal > 0 && installmentAmount < minVal) {
      break;
    }

    const interestAmount = Number(Math.max(0, totalAmount - amount).toFixed(2));
    options.push({
      count: n,
      installmentAmount,
      totalAmount,
      interestFree,
      interestAmount,
      label: `${n}x de ${formatBRL(installmentAmount)} ${interestFree ? 'sem juros' : 'com juros'} (Total: ${formatBRL(totalAmount)})`
    });
  }

  if (!options.length) {
    options.push({
      count: 1,
      installmentAmount: Number(amount.toFixed(2)),
      totalAmount: Number(amount.toFixed(2)),
      interestFree: true,
      interestAmount: 0,
      label: `1x de ${formatBRL(amount)} sem juros (Total: ${formatBRL(amount)})`
    });
  }

  return options;
}

export function getBestProductInstallment(price, settings = null) {
  const opts = calculateInstallmentOptions(price, settings);
  const freeOpts = opts.filter(o => o.interestFree);
  if (freeOpts.length) return freeOpts[freeOpts.length - 1];
  return opts[opts.length - 1];
}

const DEFAULT_PAYMENT_GATEWAY_STATE = {
  provider: 'mercadopago',
  status: 'disconnected', // 'disconnected' | 'connected_test' | 'connected_production'
  environment: 'none', // 'none' | 'test' | 'production'
  publicKey: '',
  hasAccessToken: false,
  accessTokenMasked: '',
  hasWebhookSecret: false,
  webhookSecretMasked: '',
  accountLabel: '',
  connectedAt: null,
  lastTestedAt: null,
  lastTestMessage: '',
  backendSynced: false
};

function getLocalPaymentGatewayState() {
  const stored = readLocal(CONFIG.STORAGE_KEYS.PAYMENT_GATEWAY, null) || {};
  // SEGURANÇA: nunca lê nem expõe accessToken bruto no frontend/localStorage
  const { accessToken: _drop1, webhookSecret: _drop2, ...safeStored } = stored;
  return { ...DEFAULT_PAYMENT_GATEWAY_STATE, ...safeStored };
}

function restoreOrderStockInternal(order, reason = 'Devolução de estoque') {
  if (!order || order.stockRestored) return false;
  const products = getLocalProducts();
  let stockChanged = false;
  const logs = readLocal(CONFIG.STORAGE_KEYS.STOCK_LOGS, []);

  for (const item of order.items || []) {
    const p = products.find(pr => pr.id === (item.id || item.productId));
    if (p && p.stockBySize && p.stockBySize[item.size] !== undefined) {
      const prev = Number(p.stockBySize[item.size]) || 0;
      const qty = Number(item.quantity) || 1;
      p.stockBySize[item.size] = prev + qty;
      p.stock = Object.values(p.stockBySize).reduce((a, b) => a + (Number(b) || 0), 0);
      stockChanged = true;
      logs.unshift({
        id: `stk-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        productId: p.id,
        productName: p.name,
        size: item.size,
        type: 'entrada',
        delta: qty,
        previousQty: prev,
        newQty: p.stockBySize[item.size],
        reason: `${reason} (${order.orderId})`,
        user: 'Sistema / Pagamentos',
        createdAt: new Date().toISOString()
      });
    }
  }

  if (stockChanged) {
    writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, products);
    writeLocal(CONFIG.STORAGE_KEYS.STOCK_LOGS, logs.slice(0, 200));
  }
  order.stockRestored = true;
  return stockChanged;
}

// ========================================================
// NOTIFICAÇÕES, PUSH, SOM/VIBRAÇÃO, E-MAILS & WHATSAPP (FASE 1 + FASE 2)
// ========================================================
export function formatIntlWhatsApp(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 15);
  if (!digits) return '';
  if (digits.startsWith('55')) {
    const rest = digits.slice(2);
    if (rest.length <= 2) return `+55 (${rest}`;
    if (rest.length <= 6) return `+55 (${rest.slice(0, 2)}) ${rest.slice(2)}`;
    if (rest.length <= 10) return `+55 (${rest.slice(0, 2)}) ${rest.slice(2, 6)}-${rest.slice(6)}`;
    return `+55 (${rest.slice(0, 2)}) ${rest.slice(2, 7)}-${rest.slice(7, 11)}`;
  }
  if (digits.length <= 2) return `+${digits}`;
  return `+${digits.slice(0, 2)} ${digits.slice(2)}`;
}

export function validateIntlWhatsApp(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return { valid: false, digits: '', error: 'Informe o WhatsApp do dono com DDI e DDD (ex.: +55 (11) 98765-4321).' };
  if (digits.startsWith('55')) {
    if (digits.length < 12 || digits.length > 13) {
      return { valid: false, digits, error: 'Para Brasil (+55), informe DDI + DDD + número completo (12 ou 13 dígitos).' };
    }
    return { valid: true, digits, error: '' };
  }
  if (digits.length < 10 || digits.length > 15) {
    return { valid: false, digits, error: 'Informe um número internacional válido com DDI e DDD (10 a 15 dígitos).' };
  }
  return { valid: true, digits, error: '' };
}

export function maskGenericSecret(secret) {
  const clean = String(secret || '').trim();
  if (!clean) return '';
  const prefix = clean.slice(0, Math.min(4, clean.length));
  const tail = clean.slice(-4);
  return `${prefix}••••••••••••••••${tail}`;
}

export function playNotificationChime() {
  try {
    const settings = getLocalSettings();
    if (settings.notifications?.ownerSoundEnabled === false) return;
    if (typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [880, 1174.66];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.13);
      gain.gain.setValueAtTime(0.001, now + idx * 0.13);
      gain.gain.exponentialRampToValueAtTime(0.16, now + idx * 0.13 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.13 + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.13);
      osc.stop(now + idx * 0.13 + 0.25);
    });
    setTimeout(() => ctx.close().catch(() => {}), 700);
  } catch {
    // Alguns navegadores exigem interação prévia do usuário para reproduzir áudio
  }
}

export function triggerDeviceVibration() {
  try {
    const settings = getLocalSettings();
    if (settings.notifications?.ownerVibrationEnabled === false) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([180, 90, 180]);
    }
  } catch {
    // ignore
  }
}

export async function dispatchBrowserPushNotification({ title, body, section = 'pedidos', orderId = '', productId = '', tag = '' }) {
  const settings = getLocalSettings();
  if (settings.notifications?.ownerPushEnabled === false) {
    return { delivered: false, reason: 'push_disabled_in_settings' };
  }

  playNotificationChime();
  triggerDeviceVibration();

  if (typeof window === 'undefined' || !('Notification' in window)) {
    return { delivered: false, reason: 'unsupported' };
  }
  if (Notification.permission !== 'granted') {
    return { delivered: false, reason: Notification.permission };
  }

  const payload = { title, body, section, orderId, productId, tag: tag || `dex-${Date.now()}` };

  const iconPath = window.location.pathname.includes('/admin')
    ? './icons/icon-192.png'
    : './admin/icons/icon-192.png';

  // Preferir Service Worker quando registrado (suporte completo em PWA / Android / tela cheia)
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && reg.active) {
        reg.active.postMessage({ type: 'DEX_SHOW_PUSH', payload });
        return { delivered: true, channel: 'service_worker' };
      }
      if (reg && typeof reg.showNotification === 'function') {
        const params = new URLSearchParams();
        if (section) params.set('section', section);
        if (orderId) params.set('order', orderId);
        if (productId) params.set('product', productId);
        await reg.showNotification(title, {
          body,
          icon: iconPath,
          badge: iconPath,
          vibrate: [200, 90, 200],
          tag: payload.tag,
          data: { url: `./?${params.toString()}`, section, orderId, productId }
        });
        return { delivered: true, channel: 'sw_registration' };
      }
    }
  } catch {
    // Fallback para Notification direta
  }

  try {
    const n = new Notification(title, {
      body,
      icon: iconPath,
      tag: payload.tag
    });
    n.onclick = () => {
      window.focus();
      window.dispatchEvent(new CustomEvent('dex:open-from-notification', {
        detail: { section, orderId, productId }
      }));
      n.close();
    };
    return { delivered: true, channel: 'browser_notification' };
  } catch (err) {
    return { delivered: false, reason: err.message };
  }
}

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'ntf-demo-1',
    type: 'new_order',
    title: 'Novo pedido recebido — DEX-DEMO-1001',
    body: 'Lucas Ferreira fez um pedido via PIX de R$ 147,31 (aguardando pagamento).',
    section: 'pedidos',
    targetId: 'DEX-DEMO-1001',
    read: false,
    createdAt: daysAgo(0.08)
  },
  {
    id: 'ntf-demo-2',
    type: 'payment_approved',
    title: 'Pagamento aprovado — DEX-DEMO-1002',
    body: 'Camila Andrade pagou R$ 309,80 no Cartão (3x). Pronto para separação!',
    section: 'pedidos',
    targetId: 'DEX-DEMO-1002',
    read: false,
    createdAt: daysAgo(0.9)
  },
  {
    id: 'ntf-demo-3',
    type: 'low_stock',
    title: 'Estoque baixo — Camisa Flamengo I 24/25',
    body: 'Tamanho GG está com apenas 2 unidade(s) e XGG esgotado.',
    section: 'estoque',
    targetId: 'manto-001',
    read: false,
    createdAt: daysAgo(0.3)
  }
];

const DEFAULT_EMAIL_OUTBOX = [
  {
    id: 'eml-demo-1',
    recipientType: 'owner',
    to: 'contato@rwcdigital.com.br',
    subject: '[DEX IMPORTS] Novo pedido DEX-DEMO-1001 — R$ 147,31 (PIX)',
    event: 'newOrder',
    orderId: 'DEX-DEMO-1001',
    status: 'simulado_previa',
    html: '<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;"><div style="background:#0a0a0a;color:#fff;padding:16px 20px;"><strong style="color:#00e65b;">DEX IMPORTS</strong> • Novo pedido recebido</div><div style="padding:18px 20px;color:#0f172a;font-size:14px;"><p><strong>Pedido:</strong> DEX-DEMO-1001</p><p><strong>Cliente:</strong> Lucas Ferreira ((11) 98765-4321)</p><p><strong>Itens:</strong> 1x Camisa Flamengo I 24/25 (Tam. G)</p><p><strong>Pagamento:</strong> PIX • <strong>Total:</strong> R$ 147,31</p></div></div>',
    createdAt: daysAgo(0.08)
  },
  {
    id: 'eml-demo-2',
    recipientType: 'customer',
    to: 'camila.andrade@exemplo.com',
    subject: 'Pagamento aprovado! Pedido DEX-DEMO-1002 — DEX IMPORTS',
    event: 'paymentApproved',
    orderId: 'DEX-DEMO-1002',
    status: 'simulado_previa',
    html: '<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;border:1px solid #e2e8f0;border-radius:10px;overflow:hidden;"><div style="background:#0a0a0a;color:#fff;padding:16px 20px;"><strong style="color:#00e65b;">DEX IMPORTS</strong> • Pagamento aprovado</div><div style="padding:18px 20px;color:#0f172a;font-size:14px;"><p>Olá <strong>Camila Andrade</strong>! Seu pagamento do pedido <strong>DEX-DEMO-1002</strong> (R$ 309,80) foi confirmado.</p><p>Assim que postarmos seu manto, enviaremos o código de rastreio por aqui e no WhatsApp.</p></div></div>',
    createdAt: daysAgo(0.9)
  }
];

const DEFAULT_WA_BUSINESS_PHASE2 = {
  provider: 'meta_whatsapp_cloud_api',
  phase: 2,
  autoSendActive: false, // REGRA DE OURO: nunca envia WhatsApp automático sem credencial oficial Meta no servidor
  status: 'inactive', // 'inactive' | 'configured_preview' | 'connected_server'
  phoneNumberId: '',
  wabaId: '',
  hasAccessToken: false,
  accessTokenMasked: '',
  updatedAt: null
};

function getLocalNotifications() {
  return ensureSeed(CONFIG.STORAGE_KEYS.NOTIFICATIONS, DEFAULT_NOTIFICATIONS);
}

function getLocalEmailOutbox() {
  return ensureSeed(CONFIG.STORAGE_KEYS.EMAIL_OUTBOX, DEFAULT_EMAIL_OUTBOX);
}

function getLocalWaBusinessConfig() {
  const stored = readLocal(CONFIG.STORAGE_KEYS.WA_BUSINESS_PHASE2, null) || {};
  // SEGURANÇA: nunca persiste nem devolve token bruto no frontend
  const { accessToken: _drop, ...safe } = stored;
  return { ...DEFAULT_WA_BUSINESS_PHASE2, ...safe, autoSendActive: Boolean(safe.status === 'connected_server') };
}

function getLocalSettings() {
  const stored = readLocal(CONFIG.STORAGE_KEYS.SETTINGS, null) || {};
  const defNotif = CONFIG.DEFAULT_SETTINGS.notifications;
  const stNotif = stored.notifications || {};
  // Remove número fictício antigo se ainda existir no localStorage da prévia
  const cleanWhatsapp = String(stored.whatsapp ?? CONFIG.DEFAULT_SETTINGS.whatsapp ?? '').replace(/\D/g, '') === '5511999999999'
    ? ''
    : (stored.whatsapp ?? CONFIG.DEFAULT_SETTINGS.whatsapp ?? '');
  const cleanOwnerEmail = stored.ownerEmail === 'admin@deximports.com.br'
    ? CONFIG.DEFAULT_SETTINGS.ownerEmail
    : (stored.ownerEmail || CONFIG.DEFAULT_SETTINGS.ownerEmail);
  return {
    ...CONFIG.DEFAULT_SETTINGS,
    ...stored,
    whatsapp: cleanWhatsapp,
    ownerEmail: cleanOwnerEmail,
    sections: { ...CONFIG.DEFAULT_SETTINGS.sections, ...(stored.sections || {}) },
    whatsappTemplates: { ...CONFIG.DEFAULT_SETTINGS.whatsappTemplates, ...(stored.whatsappTemplates || {}) },
    notifications: {
      ...defNotif,
      ...stNotif,
      events: { ...defNotif.events, ...(stNotif.events || {}) }
    }
  };
}

function getLocalProducts() {
  const list = ensureSeed(CONFIG.STORAGE_KEYS.PRODUCTS, DEFAULT_PRODUCTS);
  return list.map((p, idx) => ({
    categories: Array.isArray(p.categories) && p.categories.length
      ? p.categories
      : Array.from(new Set([p.category, p.league, ...(p.tags || [])].filter(Boolean))),
    stockBySize: p.stockBySize || {},
    featuredOrder: p.featuredOrder ?? (idx + 1),
    active: p.active !== false,
    isDemoExample: p.isDemoExample !== undefined ? Boolean(p.isDemoExample) : /^manto-0\d\d$/.test(String(p.id || '')),
    ...p
  }));
}

function getLocalOrders() {
  return ensureSeed(CONFIG.STORAGE_KEYS.ORDERS, DEFAULT_DEMO_ORDERS);
}

function getLocalCoupons() {
  return ensureSeed(CONFIG.STORAGE_KEYS.COUPONS, DEFAULT_COUPONS);
}

function getLocalPromotions() {
  return ensureSeed(CONFIG.STORAGE_KEYS.PROMOTIONS, DEFAULT_PROMOTIONS);
}

function getLocalBanners() {
  return ensureSeed(CONFIG.STORAGE_KEYS.BANNERS, DEFAULT_BANNERS).sort((a, b) => (a.order || 0) - (b.order || 0));
}

function getLocalCategories() {
  return ensureSeed(CONFIG.STORAGE_KEYS.CATEGORIES, CONFIG.CATEGORIES);
}

function getLocalTeams() {
  return ensureSeed(CONFIG.STORAGE_KEYS.TEAMS, DEFAULT_TEAMS);
}

function getLocalReviews() {
  return ensureSeed(CONFIG.STORAGE_KEYS.REVIEWS, DEFAULT_REVIEWS);
}

function getLocalPages() {
  return ensureSeed(CONFIG.STORAGE_KEYS.PAGES, DEFAULT_PAGES);
}

function getLocalAbandoned() {
  return ensureSeed(CONFIG.STORAGE_KEYS.ABANDONED, DEFAULT_ABANDONED);
}

function getLocalAdminUsers() {
  const users = ensureSeed(CONFIG.STORAGE_KEYS.ADMIN_USERS, DEFAULT_ADMIN_USERS);
  // Migra alteração de senha antiga caso exista
  const legacyHash = localStorage.getItem(CONFIG.STORAGE_KEYS.ADMIN_HASH);
  if (legacyHash && users[0] && users[0].id === 'usr-owner-1') {
    users[0].passwordHash = legacyHash;
  }
  return users;
}

function recordActivity(action, target = '') {
  const session = API.getAdminSession();
  const logs = readLocal(CONFIG.STORAGE_KEYS.ACTIVITY_LOGS, []);
  logs.unshift({
    id: `act-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
    user: session?.user?.name || session?.user?.username || 'Sistema',
    role: session?.user?.role || 'owner',
    action,
    target,
    createdAt: new Date().toISOString()
  });
  writeLocal(CONFIG.STORAGE_KEYS.ACTIVITY_LOGS, logs.slice(0, 150));
}

function isDateWithinRange(startDate, endDate) {
  const today = new Date().toISOString().slice(0, 10);
  if (startDate && today < startDate) return false;
  if (endDate && today > endDate) return false;
  return true;
}

export function getEffectiveProductPricing(product, promotions = null) {
  const promos = promotions || getLocalPromotions();
  const basePrice = Number(product.price) || 0;
  let effectivePrice = basePrice;
  let effectiveOriginal = product.originalPrice ? Number(product.originalPrice) : null;
  let promoLabel = '';

  const productCats = Array.isArray(product.categories) && product.categories.length
    ? product.categories.map(c => c.toLowerCase())
    : [product.category, product.league].filter(Boolean).map(c => c.toLowerCase());

  const activePromos = promos.filter(pr => pr.active && isDateWithinRange(pr.startDate, pr.endDate));
  for (const pr of activePromos) {
    const matchesProduct = pr.targetType === 'product' && pr.targetId === product.id;
    const matchesCategory = pr.targetType === 'category' && productCats.includes(String(pr.targetId || '').toLowerCase());
    if (matchesProduct || matchesCategory) {
      const pct = Number(pr.discountPercent) || 0;
      if (pct > 0 && pct < 95) {
        const discounted = Number((basePrice * (1 - pct / 100)).toFixed(2));
        if (discounted < effectivePrice) {
          effectiveOriginal = Math.max(effectiveOriginal || 0, basePrice);
          effectivePrice = discounted;
          promoLabel = pr.title;
        }
      }
    }
  }

  const badge =
    effectiveOriginal && effectiveOriginal > effectivePrice
      ? `-${Math.round(((effectiveOriginal - effectivePrice) / effectiveOriginal) * 100)}%`
      : (product.badge || '');

  return {
    price: effectivePrice,
    originalPrice: effectiveOriginal && effectiveOriginal > effectivePrice ? effectiveOriginal : null,
    badge,
    promoLabel
  };
}

export function isProductOutOfStock(product) {
  const sizes = Array.isArray(product.sizes) ? product.sizes : [];
  const sbs = product.stockBySize || {};
  if (!sizes.length) return false;
  const trackedSizes = sizes.filter(s => sbs[s] !== undefined && sbs[s] !== '');
  if (!trackedSizes.length) return false;
  return sizes.every(s => sbs[s] !== undefined && Number(sbs[s]) <= 0);
}

function applyProductFilters(list, { category, league, team, search, sort, featured, includeHidden } = {}) {
  let result = [...list];
  if (!includeHidden) {
    result = result.filter(p => p.active !== false);
  }
  const catFilter = (category && category !== 'todos' ? category : league && league !== 'todos' ? league : '').toLowerCase();
  if (catFilter) {
    result = result.filter(p => {
      const cats = Array.isArray(p.categories) ? p.categories.map(c => c.toLowerCase()) : [];
      const tags = Array.isArray(p.tags) ? p.tags.map(t => t.toLowerCase()) : [];
      return (
        (p.category || '').toLowerCase() === catFilter ||
        (p.league || '').toLowerCase() === catFilter ||
        cats.includes(catFilter) ||
        tags.includes(catFilter)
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
        (p.league || '').toLowerCase().includes(term)
    );
  }
  if (featured === true || featured === 'true') {
    result = result.filter(p => p.featured === true);
    result.sort((a, b) => (a.featuredOrder || 999) - (b.featuredOrder || 999));
  }
  if (sort === 'menor-preco') result.sort((a, b) => a.price - b.price);
  if (sort === 'maior-preco') result.sort((a, b) => b.price - a.price);
  return result;
}

// ========================================================
// API PRINCIPAL DEX IMPORTS
// ========================================================
export const API = {
  // --- CONFIGURAÇÕES ---
  async getSettings() {
    try {
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/settings`);
      if (!resp.ok) throw new Error('offline');
      const json = await resp.json();
      const merged = { ...getLocalSettings(), ...(json.data || {}) };
      writeLocal(CONFIG.STORAGE_KEYS.SETTINGS, merged);
      return merged;
    } catch {
      return getLocalSettings();
    }
  },

  async adminSaveSettings(settingsData) {
    const current = getLocalSettings();
    const nextNotif = settingsData.notifications
      ? {
          ...current.notifications,
          ...settingsData.notifications,
          events: { ...current.notifications.events, ...(settingsData.notifications.events || {}) }
        }
      : current.notifications;
    const merged = {
      ...current,
      ...settingsData,
      sections: { ...current.sections, ...(settingsData.sections || {}) },
      whatsappTemplates: { ...current.whatsappTemplates, ...(settingsData.whatsappTemplates || {}) },
      notifications: nextNotif
    };
    writeLocal(CONFIG.STORAGE_KEYS.SETTINGS, merged);
    recordActivity('Atualizou configurações da loja', merged.storeName);

    try {
      const session = this.getAdminSession();
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/settings`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.token || ''}` },
        body: JSON.stringify(merged)
      });
      if (resp.ok) {
        const json = await resp.json();
        writeLocal(CONFIG.STORAGE_KEYS.SETTINGS, { ...merged, ...(json.data || {}) });
      }
    } catch {
      // modo prévia
    }
    return merged;
  },

  // --- PRODUTOS ---
  async getProducts(filters = {}) {
    let rawList;
    try {
      const params = new URLSearchParams();
      if (filters.category) params.append('category', filters.category);
      if (filters.search) params.append('search', filters.search);
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/products?${params.toString()}`);
      if (!resp.ok) throw new Error('offline');
      const json = await resp.json();
      rawList = json.data || [];
    } catch {
      rawList = applyProductFilters(getLocalProducts(), filters);
    }

    const promos = getLocalPromotions();
    const reviews = getLocalReviews().filter(r => r.status === 'aprovada');
    return rawList.map(p => {
      const eff = getEffectiveProductPricing(p, promos);
      const prodRevs = reviews.filter(r => r.productId === p.id);
      const avgRating = prodRevs.length
        ? Number((prodRevs.reduce((s, r) => s + Number(r.rating), 0) / prodRevs.length).toFixed(1))
        : (p.rating || 5.0);
      return {
        ...p,
        basePrice: p.price,
        price: eff.price,
        originalPrice: eff.originalPrice,
        badge: eff.badge,
        promoLabel: eff.promoLabel,
        rating: avgRating,
        reviewsCount: prodRevs.length || p.reviewsCount || 0
      };
    });
  },

  // --- CUPONS ---
  getCoupons() {
    return getLocalCoupons();
  },

  saveCoupon(couponData, existingId = null) {
    const list = getLocalCoupons();
    const code = String(couponData.code || '').trim().toUpperCase().replace(/\s+/g, '');
    if (!code) throw new Error('Informe o código do cupom.');
    const duplicate = list.find(c => c.code === code && c.id !== existingId);
    if (duplicate) throw new Error(`Já existe um cupom com o código "${code}".`);

    const normalized = {
      code,
      type: couponData.type || 'percent', // 'percent' | 'fixed' | 'free_shipping'
      value: couponData.type === 'free_shipping' ? 0 : Math.max(0, Number(couponData.value) || 0),
      minOrder: Math.max(0, Number(couponData.minOrder) || 0),
      startDate: couponData.startDate || '',
      endDate: couponData.endDate || '',
      maxUses: Number(couponData.maxUses) || 0, // 0 = ilimitado
      maxPerCustomer: Number(couponData.maxPerCustomer) || 0,
      active: couponData.active !== false,
      description: String(couponData.description || '').trim()
    };

    if (existingId) {
      const idx = list.findIndex(c => c.id === existingId);
      if (idx > -1) {
        list[idx] = { ...list[idx], ...normalized };
        writeLocal(CONFIG.STORAGE_KEYS.COUPONS, list);
        recordActivity('Editou cupom', code);
        return list[idx];
      }
    }

    const created = {
      id: `cup-${Date.now()}`,
      usedCount: 0,
      usedBy: [],
      createdAt: new Date().toISOString(),
      ...normalized
    };
    list.unshift(created);
    writeLocal(CONFIG.STORAGE_KEYS.COUPONS, list);
    recordActivity('Criou cupom', code);
    return created;
  },

  toggleCoupon(id) {
    const list = getLocalCoupons();
    const idx = list.findIndex(c => c.id === id);
    if (idx === -1) return null;
    list[idx].active = !list[idx].active;
    writeLocal(CONFIG.STORAGE_KEYS.COUPONS, list);
    recordActivity(list[idx].active ? 'Ativou cupom' : 'Desativou cupom', list[idx].code);
    return list[idx];
  },

  deleteCoupon(id) {
    const list = getLocalCoupons();
    const target = list.find(c => c.id === id);
    writeLocal(CONFIG.STORAGE_KEYS.COUPONS, list.filter(c => c.id !== id));
    if (target) recordActivity('Excluiu cupom', target.code);
    return true;
  },

  validateCoupon(rawCode, subtotal, customerEmail = '') {
    const code = String(rawCode || '').trim().toUpperCase();
    if (!code) return { valid: false, error: 'Digite um código de cupom.' };

    const coupon = getLocalCoupons().find(c => c.code === code);
    if (!coupon) return { valid: false, error: 'Cupom não encontrado.' };
    if (!coupon.active) return { valid: false, error: 'Este cupom está inativo no momento.' };
    if (!isDateWithinRange(coupon.startDate, coupon.endDate)) {
      return { valid: false, error: 'Cupom fora do prazo de validade.' };
    }
    if (coupon.minOrder > 0 && subtotal < coupon.minOrder) {
      return {
        valid: false,
        error: `Pedido mínimo de ${formatBRL(coupon.minOrder)} para usar este cupom.`
      };
    }
    if (coupon.maxUses > 0 && (coupon.usedCount || 0) >= coupon.maxUses) {
      return { valid: false, error: 'Limite total de usos deste cupom foi atingido.' };
    }
    if (coupon.maxPerCustomer > 0 && customerEmail) {
      const emailNorm = customerEmail.trim().toLowerCase();
      const customerUses = (coupon.usedBy || []).filter(e => e === emailNorm).length;
      if (customerUses >= coupon.maxPerCustomer) {
        return { valid: false, error: 'Você já atingiu o limite de uso deste cupom.' };
      }
    }

    let discount = 0;
    let freeShipping = false;
    if (coupon.type === 'percent') {
      discount = Number(((subtotal * coupon.value) / 100).toFixed(2));
    } else if (coupon.type === 'fixed') {
      discount = Number(Math.min(subtotal, coupon.value).toFixed(2));
    } else if (coupon.type === 'free_shipping') {
      freeShipping = true;
    }

    return { valid: true, coupon, discount, freeShipping };
  },

  // --- PROMOÇÕES ---
  getPromotions() {
    return getLocalPromotions();
  },

  savePromotion(promoData, existingId = null) {
    const list = getLocalPromotions();
    const normalized = {
      title: String(promoData.title || '').trim(),
      targetType: promoData.targetType || 'category',
      targetId: String(promoData.targetId || '').trim(),
      discountPercent: Math.min(90, Math.max(1, Number(promoData.discountPercent) || 10)),
      startDate: promoData.startDate || '',
      endDate: promoData.endDate || '',
      active: promoData.active !== false
    };
    if (!normalized.title || !normalized.targetId) throw new Error('Informe título e alvo da promoção.');

    if (existingId) {
      const idx = list.findIndex(p => p.id === existingId);
      if (idx > -1) {
        list[idx] = { ...list[idx], ...normalized };
        writeLocal(CONFIG.STORAGE_KEYS.PROMOTIONS, list);
        recordActivity('Editou promoção', normalized.title);
        return list[idx];
      }
    }

    const created = { id: `promo-${Date.now()}`, ...normalized };
    list.unshift(created);
    writeLocal(CONFIG.STORAGE_KEYS.PROMOTIONS, list);
    recordActivity('Criou promoção', normalized.title);
    return created;
  },

  togglePromotion(id) {
    const list = getLocalPromotions();
    const idx = list.findIndex(p => p.id === id);
    if (idx === -1) return null;
    list[idx].active = !list[idx].active;
    writeLocal(CONFIG.STORAGE_KEYS.PROMOTIONS, list);
    recordActivity(list[idx].active ? 'Ativou promoção' : 'Pausou promoção', list[idx].title);
    return list[idx];
  },

  deletePromotion(id) {
    const list = getLocalPromotions();
    const target = list.find(p => p.id === id);
    writeLocal(CONFIG.STORAGE_KEYS.PROMOTIONS, list.filter(p => p.id !== id));
    if (target) recordActivity('Excluiu promoção', target.title);
    return true;
  },

  // --- BANNERS ---
  getBanners() {
    return getLocalBanners();
  },

  saveBanner(data, existingId = null) {
    const list = getLocalBanners();
    const normalized = {
      badge: String(data.badge || '').trim(),
      titleLine1: String(data.titleLine1 || '').trim(),
      titleLine2: String(data.titleLine2 || '').trim(),
      subtitle: String(data.subtitle || '').trim(),
      ctaText: String(data.ctaText || 'Ver Ofertas').trim(),
      link: String(data.link || '#lancamentos').trim(),
      filterTarget: String(data.filterTarget || 'todos').trim(),
      image: data.image || CONFIG.PLACEHOLDER_IMAGE,
      order: Number(data.order) || list.length + 1,
      active: data.active !== false
    };

    if (existingId) {
      const idx = list.findIndex(b => b.id === existingId);
      if (idx > -1) {
        list[idx] = { ...list[idx], ...normalized };
        writeLocal(CONFIG.STORAGE_KEYS.BANNERS, list);
        recordActivity('Editou banner da home', normalized.titleLine1);
        return list[idx];
      }
    }

    const created = { id: `ban-${Date.now()}`, ...normalized };
    list.push(created);
    writeLocal(CONFIG.STORAGE_KEYS.BANNERS, list);
    recordActivity('Adicionou banner da home', normalized.titleLine1);
    return created;
  },

  moveBanner(id, direction) {
    const list = getLocalBanners();
    const idx = list.findIndex(b => b.id === id);
    const swapIdx = idx + direction;
    if (idx < 0 || swapIdx < 0 || swapIdx >= list.length) return list;
    [list[idx], list[swapIdx]] = [list[swapIdx], list[idx]];
    list.forEach((b, i) => (b.order = i + 1));
    writeLocal(CONFIG.STORAGE_KEYS.BANNERS, list);
    return list;
  },

  toggleBanner(id) {
    const list = getLocalBanners();
    const idx = list.findIndex(b => b.id === id);
    if (idx === -1) return null;
    list[idx].active = !list[idx].active;
    writeLocal(CONFIG.STORAGE_KEYS.BANNERS, list);
    recordActivity(list[idx].active ? 'Ativou banner' : 'Desativou banner', list[idx].titleLine1);
    return list[idx];
  },

  deleteBanner(id) {
    const list = getLocalBanners().filter(b => b.id !== id);
    list.forEach((b, i) => (b.order = i + 1));
    writeLocal(CONFIG.STORAGE_KEYS.BANNERS, list);
    recordActivity('Excluiu banner', id);
    return true;
  },

  // --- ORDEM DOS DESTAQUES NA HOME ---
  moveFeaturedProduct(productId, direction) {
    const list = getLocalProducts();
    const featured = list
      .filter(p => p.featured)
      .sort((a, b) => (a.featuredOrder || 999) - (b.featuredOrder || 999));
    const idx = featured.findIndex(p => p.id === productId);
    const swapIdx = idx + direction;
    if (idx < 0 || swapIdx < 0 || swapIdx >= featured.length) return featured;
    [featured[idx], featured[swapIdx]] = [featured[swapIdx], featured[idx]];
    featured.forEach((fp, i) => {
      const target = list.find(p => p.id === fp.id);
      if (target) target.featuredOrder = i + 1;
    });
    writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, list);
    recordActivity('Reordenou destaques da home', featured[swapIdx].name);
    return featured;
  },

  // --- CATEGORIAS E TIMES ---
  getCategories() {
    return getLocalCategories();
  },

  saveCategory(data, existingId = null) {
    const list = getLocalCategories();
    const label = String(data.label || '').trim();
    if (!label) throw new Error('Informe o nome da categoria.');
    const slug = (data.id || label)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    if (existingId) {
      const idx = list.findIndex(c => c.id === existingId);
      if (idx > -1) {
        list[idx] = { ...list[idx], label, type: data.type || list[idx].type || 'category', image: data.image || list[idx].image };
        writeLocal(CONFIG.STORAGE_KEYS.CATEGORIES, list);
        recordActivity('Editou categoria', label);
        return list[idx];
      }
    }

    const created = {
      id: slug || `cat-${Date.now()}`,
      label,
      type: data.type || 'category',
      image: data.image || CONFIG.PLACEHOLDER_IMAGE
    };
    list.push(created);
    writeLocal(CONFIG.STORAGE_KEYS.CATEGORIES, list);
    recordActivity('Criou categoria', label);
    return created;
  },

  deleteCategory(id) {
    const list = getLocalCategories();
    const found = list.find(c => c.id === id);
    writeLocal(CONFIG.STORAGE_KEYS.CATEGORIES, list.filter(c => c.id !== id));
    if (found) recordActivity('Excluiu categoria', found.label);
    return true;
  },

  getTeams() {
    return getLocalTeams();
  },

  saveTeam(data, existingId = null) {
    const list = getLocalTeams();
    const name = String(data.name || '').trim();
    if (!name) throw new Error('Informe o nome do time.');
    const query = String(data.query || name).trim().toLowerCase();

    if (existingId) {
      const idx = list.findIndex(t => t.id === existingId);
      if (idx > -1) {
        list[idx] = { ...list[idx], name, query, league: data.league || 'brasileirao', shield: data.shield || list[idx].shield };
        writeLocal(CONFIG.STORAGE_KEYS.TEAMS, list);
        recordActivity('Editou time', name);
        return list[idx];
      }
    }

    const created = {
      id: `t-${Date.now()}`,
      name,
      query,
      league: data.league || 'brasileirao',
      shield: data.shield || CONFIG.PLACEHOLDER_IMAGE
    };
    list.push(created);
    writeLocal(CONFIG.STORAGE_KEYS.TEAMS, list);
    recordActivity('Adicionou time', name);
    return created;
  },

  deleteTeam(id) {
    const list = getLocalTeams();
    const found = list.find(t => t.id === id);
    writeLocal(CONFIG.STORAGE_KEYS.TEAMS, list.filter(t => t.id !== id));
    if (found) recordActivity('Excluiu time', found.name);
    return true;
  },

  // --- ESTOQUE & HISTÓRICO ---
  getStockLogs() {
    return readLocal(CONFIG.STORAGE_KEYS.STOCK_LOGS, []);
  },

  adjustStock(productId, size, delta, reason = 'Ajuste manual') {
    const list = getLocalProducts();
    const idx = list.findIndex(p => p.id === productId);
    if (idx === -1) throw new Error('Produto não encontrado.');

    const prod = list[idx];
    const sbs = { ...(prod.stockBySize || {}) };
    const prevQty = Number(sbs[size] ?? 0);
    const nextQty = Math.max(0, prevQty + Number(delta));
    sbs[size] = nextQty;
    prod.stockBySize = sbs;
    prod.stock = Object.values(sbs).reduce((a, b) => a + (Number(b) || 0), 0);
    prod.updatedAt = new Date().toISOString();
    writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, list);

    const session = this.getAdminSession();
    const logs = readLocal(CONFIG.STORAGE_KEYS.STOCK_LOGS, []);
    logs.unshift({
      id: `stk-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      productId: prod.id,
      productName: prod.name,
      size,
      type: delta >= 0 ? 'entrada' : 'saida',
      delta: Number(delta),
      previousQty: prevQty,
      newQty: nextQty,
      reason: String(reason || 'Ajuste manual').trim(),
      user: session?.user?.name || 'Sistema',
      createdAt: new Date().toISOString()
    });
    writeLocal(CONFIG.STORAGE_KEYS.STOCK_LOGS, logs.slice(0, 200));
    recordActivity(`Ajustou estoque (${delta >= 0 ? '+' : ''}${delta})`, `${prod.name} [Tam ${size}]`);
    return prod;
  },

  getLowStockItems() {
    const settings = getLocalSettings();
    const threshold = Number(settings.lowStockThreshold ?? 3);
    const products = getLocalProducts();
    const alerts = [];
    for (const p of products) {
      const sbs = p.stockBySize || {};
      for (const size of p.sizes || []) {
        if (sbs[size] !== undefined && sbs[size] !== '') {
          const qty = Number(sbs[size]);
          if (qty <= threshold) {
            alerts.push({
              productId: p.id,
              productName: p.name,
              image: p.images?.[0] || CONFIG.PLACEHOLDER_IMAGE,
              size,
              qty,
              outOfStock: qty === 0
            });
          }
        }
      }
    }
    return alerts.sort((a, b) => a.qty - b.qty);
  },

  // --- GATEWAY MERCADO PAGO (CREDENCIAIS MASCARADAS — ACCESS TOKEN NUNCA NO FRONTEND) ---
  async getPaymentGatewayConfig() {
    // CHAMADA REAL AO SERVIDOR:
    // Em produção, GET /api/v1/admin/payments/config retorna apenas Public Key e status mascarado.
    // O Access Token permanece exclusivo no servidor / tabela payment_credentials com RLS negando leitura pública.
    try {
      const session = this.getAdminSession();
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/payments/config`, {
        headers: { Authorization: `Bearer ${session?.token || ''}` }
      });
      if (resp.ok) {
        const json = await resp.json();
        if (json.data) {
          const safe = { ...DEFAULT_PAYMENT_GATEWAY_STATE, ...json.data, backendSynced: true };
          delete safe.accessToken;
          delete safe.webhookSecret;
          writeLocal(CONFIG.STORAGE_KEYS.PAYMENT_GATEWAY, safe);
          return safe;
        }
      }
    } catch {
      // Modo prévia local
    }
    return getLocalPaymentGatewayState();
  },

  getPublicPaymentStatus() {
    const gw = getLocalPaymentGatewayState();
    // Na prévia estática sem backend sincronizado em produção, o checkout SEMPRE mantém o selo de prévia simulada.
    const isProductionLive = Boolean(gw.backendSynced && gw.status === 'connected_production' && gw.environment === 'production');
    return {
      provider: 'mercadopago',
      publicKey: gw.publicKey || '',
      status: gw.status,
      environment: gw.environment,
      isProductionLive,
      isSimulated: !isProductionLive,
      badgeText: isProductionLive ? 'Mercado Pago — Produção' : 'Pagamento simulado — prévia'
    };
  },

  async saveMercadoPagoCredentials({ publicKey, accessToken, webhookSecret = '' }) {
    const pk = String(publicKey || '').trim();
    const at = String(accessToken || '').trim();
    const ws = String(webhookSecret || '').trim();
    const current = getLocalPaymentGatewayState();

    const pkEnv = detectMercadoPagoEnv(pk);
    if (pkEnv === 'empty') {
      throw new Error('Informe a Public Key do Mercado Pago (começa com TEST- ou APP_USR-).');
    }
    if (pkEnv === 'invalid') {
      throw new Error('Public Key inválida. Cole a chave completa copiada do painel de desenvolvedor do Mercado Pago (TEST-... ou APP_USR-...).');
    }

    let tokenEnv = current.environment;
    if (at) {
      tokenEnv = detectMercadoPagoEnv(at);
      if (tokenEnv === 'invalid') {
        throw new Error('Access Token inválido. Ele deve começar com TEST- (teste) ou APP_USR- (produção).');
      }
      if (tokenEnv !== pkEnv) {
        throw new Error(
          `Incompatibilidade de ambiente: a Public Key é de ${pkEnv === 'production' ? 'Produção' : 'Teste'}, mas o Access Token é de ${tokenEnv === 'production' ? 'Produção' : 'Teste'}. Use o par do mesmo ambiente.`
        );
      }
    } else if (!current.hasAccessToken) {
      throw new Error('Informe o Access Token da aplicação no Mercado Pago para conectar a conta.');
    } else if (current.environment && current.environment !== 'none' && current.environment !== pkEnv) {
      throw new Error('Você mudou o ambiente da Public Key. Informe também o novo Access Token correspondente.');
    }

    // CHAMADA REAL AO SERVIDOR:
    // Em produção, envia para PUT /api/v1/admin/payments/credentials (HTTPS + Bearer Admin).
    // O servidor criptografa/armazena em variável de ambiente ou tabela protegida por RLS e devolve somente o mascarado.
    try {
      const session = this.getAdminSession();
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/payments/credentials`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.token || ''}` },
        body: JSON.stringify({ publicKey: pk, accessToken: at || undefined, webhookSecret: ws || undefined })
      }, 4000);
      if (resp.ok) {
        const json = await resp.json();
        const safe = { ...DEFAULT_PAYMENT_GATEWAY_STATE, ...(json.data || {}), backendSynced: true };
        delete safe.accessToken;
        delete safe.webhookSecret;
        writeLocal(CONFIG.STORAGE_KEYS.PAYMENT_GATEWAY, safe);
        recordActivity(`Salvou credenciais Mercado Pago (${safe.environment === 'production' ? 'Produção' : 'Teste'})`, 'Pagamentos');
        return { saved: safe, mode: 'server' };
      }
      const errJson = await resp.json().catch(() => ({}));
      if (resp.status >= 400 && resp.status < 500) {
        throw new Error(errJson.error || 'Falha ao salvar credenciais no servidor.');
      }
    } catch (err) {
      if (err.message && !['PREVIEW_OFFLINE_MODE', 'Failed to fetch', 'The user aborted a request.'].some(m => err.message.includes(m)) && err.name !== 'AbortError') {
        throw err;
      }
    }

    // MODO PRÉVIA LOCAL (SEM SERVIDOR ATIVO):
    // NUNCA gravamos o Access Token em texto puro no localStorage!
    // Apenas salvamos a Public Key e o preview mascarado; o valor real é descartado imediatamente da memória.
    const env = at ? tokenEnv : pkEnv;
    const maskedToken = at ? maskMercadoPagoToken(at) : current.accessTokenMasked;
    const maskedWebhook = ws ? maskMercadoPagoToken(ws) : current.webhookSecretMasked;
    const nextState = {
      provider: 'mercadopago',
      status: env === 'production' ? 'connected_production' : 'connected_test',
      environment: env,
      publicKey: pk,
      hasAccessToken: true,
      accessTokenMasked: maskedToken,
      hasWebhookSecret: Boolean(ws || current.hasWebhookSecret),
      webhookSecretMasked: maskedWebhook,
      accountLabel: env === 'production' ? 'Conta do Lojista (Produção — prévia)' : 'Conta Sandbox (Teste — prévia)',
      connectedAt: new Date().toISOString(),
      lastTestedAt: current.lastTestedAt,
      lastTestMessage: current.lastTestMessage,
      backendSynced: false
    };

    writeLocal(CONFIG.STORAGE_KEYS.PAYMENT_GATEWAY, nextState);
    recordActivity(`Salvou credenciais Mercado Pago (${env === 'production' ? 'Produção' : 'Teste'} - simulado)`, 'Pagamentos');
    return { saved: nextState, mode: 'preview_simulated' };
  },

  async testMercadoPagoConnection({ publicKey = '', accessToken = '' } = {}) {
    const current = getLocalPaymentGatewayState();
    const pk = String(publicKey || current.publicKey || '').trim();
    const at = String(accessToken || '').trim();

    // CHAMADA REAL AO SERVIDOR:
    // Em produção, POST /api/v1/admin/payments/test-connection valida o Access Token direto na API do Mercado Pago (GET /users/me).
    try {
      const session = this.getAdminSession();
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/payments/test-connection`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.token || ''}` },
        body: JSON.stringify({ publicKey: pk, accessToken: at || undefined })
      }, 6000);
      if (resp.ok || (resp.status >= 400 && resp.status < 500)) {
        const json = await resp.json();
        if (json.ok && json.gateway) {
          const safe = { ...DEFAULT_PAYMENT_GATEWAY_STATE, ...json.gateway, backendSynced: true };
          delete safe.accessToken;
          writeLocal(CONFIG.STORAGE_KEYS.PAYMENT_GATEWAY, safe);
        }
        return json;
      }
    } catch {
      // Fallback para validação simulada na prévia local
    }

    // MODO PRÉVIA LOCAL (validação de formato e consistência simulando resposta do servidor)
    if (!pk && !at && !current.hasAccessToken) {
      return {
        ok: false,
        status: 'disconnected',
        environment: 'none',
        simulated: true,
        message: 'Nenhuma credencial informada. Cole sua Public Key e Access Token do Mercado Pago para testar.'
      };
    }

    const pkEnv = detectMercadoPagoEnv(pk);
    if (pkEnv === 'empty' || pkEnv === 'invalid') {
      return {
        ok: false,
        status: 'error',
        environment: 'none',
        simulated: true,
        message: 'Public Key com formato inválido. Verifique se ela começa com TEST- (teste) ou APP_USR- (produção).'
      };
    }

    let tokenEnv = current.environment;
    if (at) {
      tokenEnv = detectMercadoPagoEnv(at);
      if (tokenEnv === 'invalid') {
        return {
          ok: false,
          status: 'error',
          environment: 'none',
          simulated: true,
          message: 'Access Token com formato inválido. Copie o token completo em Suas integrações → Credenciais no Mercado Pago.'
        };
      }
      if (tokenEnv !== pkEnv) {
        return {
          ok: false,
          status: 'error',
          environment: 'none',
          simulated: true,
          message: `Credenciais de ambientes diferentes: Public Key de ${pkEnv === 'production' ? 'Produção' : 'Teste'} com Access Token de ${tokenEnv === 'production' ? 'Produção' : 'Teste'}.`
        };
      }
    } else if (!current.hasAccessToken) {
      return {
        ok: false,
        status: 'error',
        environment: 'none',
        simulated: true,
        message: 'Informe também o Access Token para validar a conexão no servidor.'
      };
    } else if (current.environment !== pkEnv) {
      return {
        ok: false,
        status: 'error',
        environment: 'none',
        simulated: true,
        message: 'O ambiente da Public Key não corresponde ao Access Token salvo. Informe o novo Access Token.'
      };
    }

    const env = at ? tokenEnv : pkEnv;
    const isProd = env === 'production';
    const testedAt = new Date().toISOString();
    const message = isProd
      ? 'Credenciais de PRODUÇÃO válidas no formato Mercado Pago (validação simulada na prévia — em produção o servidor consulta /users/me do Mercado Pago).'
      : 'Credenciais de TESTE (Sandbox) válidas no formato Mercado Pago (validação simulada na prévia — pronto para testes sem cobrança real).';

    if (current.hasAccessToken) {
      writeLocal(CONFIG.STORAGE_KEYS.PAYMENT_GATEWAY, {
        ...current,
        lastTestedAt: testedAt,
        lastTestMessage: message
      });
    }

    recordActivity('Testou conexão Mercado Pago (prévia)', isProd ? 'Produção' : 'Teste');
    return {
      ok: true,
      status: isProd ? 'connected_production' : 'connected_test',
      environment: env,
      simulated: true,
      testedAt,
      message
    };
  },

  async disconnectMercadoPago() {
    try {
      const session = this.getAdminSession();
      await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/payments/credentials`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${session?.token || ''}` }
      });
    } catch {
      // Modo prévia local
    }
    writeLocal(CONFIG.STORAGE_KEYS.PAYMENT_GATEWAY, { ...DEFAULT_PAYMENT_GATEWAY_STATE });
    recordActivity('Desconectou conta Mercado Pago', 'Pagamentos');
    return { ...DEFAULT_PAYMENT_GATEWAY_STATE };
  },

  // --- CÁLCULO DO CHECKOUT (COM CUPOM, PROMOÇÃO, FRETE, RETIRADA, PIX, BOLETO E PARCELAS) ---
  async calculateCart(items, paymentMethod = 'pix', { couponCode = '', shippingMethod = 'entrega', customerEmail = '', installments = 1 } = {}) {
    const settings = getLocalSettings();
    const catalog = getLocalProducts();
    const promos = getLocalPromotions();

    let subtotal = 0;
    const verifiedItems = items.map(it => {
      const p = catalog.find(prod => prod.id === it.productId);
      const eff = p ? getEffectiveProductPricing(p, promos) : { price: Number(it.price || 149.90) };
      const price = eff.price;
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

    let couponResult = { valid: false, discount: 0, freeShipping: false, coupon: null };
    if (couponCode) {
      couponResult = this.validateCoupon(couponCode, subtotal, customerEmail);
    }

    const freeThreshold = Number(settings.freeShippingThreshold ?? CONFIG.FREE_SHIPPING_THRESHOLD);
    const fixedShipping = Number(settings.fixedShippingCost ?? CONFIG.DEFAULT_SHIPPING_COST);

    let shipping = 0;
    if (shippingMethod === 'retirada' && settings.pickupEnabled) {
      shipping = 0;
    } else if (couponResult.valid && couponResult.freeShipping) {
      shipping = 0;
    } else {
      shipping = subtotal >= freeThreshold ? 0 : fixedShipping;
    }

    const couponDiscount = couponResult.valid ? couponResult.discount : 0;
    const baseAfterCoupon = Math.max(0, subtotal - couponDiscount);
    const pixPct = Number(settings.pixDiscountPercent ?? 5);
    const discount = paymentMethod === 'pix' && settings.pixEnabled !== false && pixPct > 0
      ? Number((baseAfterCoupon * (pixPct / 100)).toFixed(2))
      : 0;
    const baseTotal = Number(Math.max(0, baseAfterCoupon + shipping - discount).toFixed(2));

    // Parcelamento no cartão respeitando máximo, parcela mínima e regra de juros
    const installmentOptions = calculateInstallmentOptions(baseTotal, settings);
    const requestedInst = Math.max(1, parseInt(installments, 10) || 1);
    const chosenInstallment = paymentMethod === 'credit_card'
      ? (installmentOptions.find(o => o.count === requestedInst) || installmentOptions[installmentOptions.length - 1])
      : installmentOptions[0];

    const interestAmount = paymentMethod === 'credit_card' ? chosenInstallment.interestAmount : 0;
    const total = paymentMethod === 'credit_card' ? chosenInstallment.totalAmount : baseTotal;

    return {
      verifiedItems,
      subtotal,
      shipping,
      discount,
      couponDiscount,
      couponCode: couponResult.valid ? couponResult.coupon.code : '',
      couponFreeShipping: Boolean(couponResult.valid && couponResult.freeShipping),
      pixDiscountPercent: pixPct,
      baseTotal,
      interestAmount,
      installments: chosenInstallment.count,
      installmentAmount: chosenInstallment.installmentAmount,
      interestFree: chosenInstallment.interestFree,
      installmentOptions,
      total
    };
  },

  // --- CHECKOUT E GERAÇÃO DE COBRANÇA MERCADO PAGO (SERVIDOR VERCEL/SUPABASE OU PRÉVIA LOCAL) ---
  async createCheckoutSession(payload) {
    // Em produção (Vercel / backend ativo), cria o pedido e a cobrança direto no servidor
    try {
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/checkout/create-session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }, 6000);
      if (resp.ok) {
        const serverResult = await resp.json();
        if (serverResult.success && serverResult.orderData) {
          const orders = getLocalOrders();
          orders.unshift(serverResult.orderData);
          writeLocal(CONFIG.STORAGE_KEYS.ORDERS, orders);
          this.triggerStoreEventNotification('newOrder', { order: serverResult.orderData });
          return serverResult;
        }
      }
    } catch {
      // Fallback para modo prévia local (GitHub Pages / sem backend)
    }

    const settings = getLocalSettings();
    const pubPay = this.getPublicPaymentStatus();
    const calc = await this.calculateCart(payload.items, payload.paymentMethod, {
      couponCode: payload.couponCode || '',
      shippingMethod: payload.shippingMethod || 'entrega',
      customerEmail: payload.customer?.email || '',
      installments: payload.installments || 1
    });

    const orderId = `DEX-${Date.now().toString().slice(-6)}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`;
    const receiver = (settings.storeName || 'DEX IMPORTS').toUpperCase();
    const expiresMinutes = Math.max(5, parseInt(settings.pixExpirationMinutes ?? 30, 10) || 30);
    const pixExpiresAt = new Date(Date.now() + expiresMinutes * 60 * 1000).toISOString();
    const simulatedGatewayPaymentId = `MP-SIM-${Date.now().toString().slice(-8)}`;

    // CHAMADA REAL AO SERVIDOR:
    // Em produção, POST /api/v1/checkout/create-session envia o pedido ao backend,
    // que usa o MERCADOPAGO_ACCESS_TOKEN do servidor para chamar POST https://api.mercadopago.com/v1/payments
    // e retorna o QR Code Pix oficial (point_of_interaction.transaction_data.qr_code / qr_code_base64)
    // ou preferência/cobrança de cartão e boleto diretamente na conta do dono da loja.
    const copyCode = `00020101021226790014br.gov.bcb.pix2557pix.mercadopago.com/qr/v2/simulado/${orderId.toLowerCase()}520400005303986540${calc.total.toFixed(2)}5802BR5915${receiver.slice(0, 15)}6009SAO PAULO62140510${orderId.replace(/[^A-Z0-9]/g, '').slice(0, 10)}6304MP99`;

    const qrSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 220" width="220" height="220"><rect width="220" height="220" fill="#fff"/><g fill="#0a0a0a"><rect x="14" y="14" width="54" height="54"/><rect x="22" y="22" width="38" height="38" fill="#fff"/><rect x="30" y="30" width="22" height="22"/><rect x="152" y="14" width="54" height="54"/><rect x="160" y="22" width="38" height="38" fill="#fff"/><rect x="168" y="30" width="22" height="22"/><rect x="14" y="152" width="54" height="54"/><rect x="22" y="160" width="38" height="38" fill="#fff"/><rect x="30" y="168" width="22" height="22"/><rect x="82" y="18" width="10" height="10"/><rect x="102" y="18" width="12" height="10"/><rect x="124" y="18" width="14" height="10"/><rect x="82" y="38" width="18" height="10"/><rect x="112" y="38" width="12" height="12"/><rect x="134" y="42" width="10" height="18"/><rect x="18" y="82" width="14" height="10"/><rect x="42" y="82" width="20" height="10"/><rect x="18" y="102" width="10" height="18"/><rect x="38" y="106" width="16" height="12"/><rect x="18" y="130" width="26" height="10"/><rect x="154" y="82" width="14" height="14"/><rect x="178" y="82" width="24" height="10"/><rect x="162" y="106" width="18" height="12"/><rect x="190" y="106" width="14" height="24"/><rect x="154" y="130" width="22" height="10"/><rect x="82" y="154" width="14" height="12"/><rect x="106" y="154" width="20" height="10"/><rect x="136" y="154" width="12" height="22"/><rect x="82" y="176" width="24" height="12"/><rect x="116" y="178" width="14" height="22"/><rect x="156" y="160" width="16" height="16"/><rect x="182" y="160" width="20" height="12"/><rect x="156" y="186" width="46" height="14"/><rect x="82" y="194" width="22" height="10"/></g><rect x="66" y="84" width="88" height="52" rx="8" fill="#0a0a0a" stroke="#00e65b" stroke-width="2.5"/><text x="110" y="107" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="12" fill="#fff">PIX • MP</text><text x="110" y="123" text-anchor="middle" font-family="Arial,sans-serif" font-weight="800" font-size="9.5" fill="#00e65b">PRÉVIA</text></svg>`;

    const pixPayload = {
      receiver,
      gateway: 'Mercado Pago',
      gatewayPaymentId: simulatedGatewayPaymentId,
      isSimulated: pubPay.isSimulated,
      simulationNotice: pubPay.badgeText,
      qrCodeImage: `data:image/svg+xml;utf8,${encodeURIComponent(qrSvg)}`,
      copyAndPaste: copyCode,
      expiresInMinutes: expiresMinutes,
      expiresAt: pixExpiresAt,
      autoCancelRestock: settings.pixAutoCancelRestock !== false
    };

    const boletoDueDate = new Date(Date.now() + 3 * 24 * 3600 * 1000);
    const boletoPayload = {
      receiver,
      gateway: 'Mercado Pago',
      gatewayPaymentId: simulatedGatewayPaymentId,
      isSimulated: pubPay.isSimulated,
      simulationNotice: pubPay.badgeText,
      digitableLine: `23793.38128 60000.000003 00000.000408 1 999900000${String(Math.round(calc.total * 100)).padStart(5, '0')}`,
      dueDate: boletoDueDate.toLocaleDateString('pt-BR')
    };

    const orderData = {
      orderId,
      status: 'aguardando_pagamento',
      isSimulated: pubPay.isSimulated,
      simulationNotice: pubPay.badgeText,
      paymentGateway: 'mercadopago',
      gatewayPaymentId: simulatedGatewayPaymentId,
      customer: payload.customer,
      paymentMethod: payload.paymentMethod,
      installments: payload.paymentMethod === 'credit_card' ? calc.installments : 1,
      installmentAmount: payload.paymentMethod === 'credit_card' ? calc.installmentAmount : calc.total,
      interestFree: payload.paymentMethod === 'credit_card' ? calc.interestFree : true,
      pixExpiresAt: payload.paymentMethod === 'pix' ? pixExpiresAt : null,
      pixAutoCancelRestock: settings.pixAutoCancelRestock !== false,
      stockRestored: false,
      shippingMethod: payload.shippingMethod || 'entrega',
      trackingCode: '',
      cancelReason: '',
      couponCode: calc.couponCode || '',
      couponDiscount: calc.couponDiscount || 0,
      items: calc.verifiedItems,
      pricing: calc,
      createdAt: new Date().toISOString()
    };

    // 1. Salva pedido no status 'aguardando_pagamento'
    const orders = getLocalOrders();
    orders.unshift(orderData);
    writeLocal(CONFIG.STORAGE_KEYS.ORDERS, orders);

    // 2. Incrementa uso do cupom (se usado)
    if (calc.couponCode) {
      const coupons = getLocalCoupons();
      const cIdx = coupons.findIndex(c => c.code === calc.couponCode);
      if (cIdx > -1) {
        coupons[cIdx].usedCount = (coupons[cIdx].usedCount || 0) + 1;
        coupons[cIdx].usedBy = coupons[cIdx].usedBy || [];
        if (payload.customer?.email) {
          coupons[cIdx].usedBy.push(payload.customer.email.trim().toLowerCase());
        }
        writeLocal(CONFIG.STORAGE_KEYS.COUPONS, coupons);
      }
    }

    // 3. Reserva / baixa automática no estoque por tamanho
    const products = getLocalProducts();
    let stockChanged = false;
    for (const item of calc.verifiedItems) {
      const p = products.find(pr => pr.id === item.id);
      if (p && p.stockBySize && p.stockBySize[item.size] !== undefined) {
        const prev = Number(p.stockBySize[item.size]) || 0;
        p.stockBySize[item.size] = Math.max(0, prev - Number(item.quantity));
        p.stock = Object.values(p.stockBySize).reduce((a, b) => a + (Number(b) || 0), 0);
        stockChanged = true;
        const logs = readLocal(CONFIG.STORAGE_KEYS.STOCK_LOGS, []);
        logs.unshift({
          id: `stk-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
          productId: p.id,
          productName: p.name,
          size: item.size,
          type: 'saida',
          delta: -Number(item.quantity),
          previousQty: prev,
          newQty: p.stockBySize[item.size],
          reason: `Reserva pedido ${orderId}`,
          user: 'Checkout',
          createdAt: new Date().toISOString()
        });
        writeLocal(CONFIG.STORAGE_KEYS.STOCK_LOGS, logs.slice(0, 200));
      }
    }
    if (stockChanged) writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, products);

    // 4. Marca carrinho abandonado como recuperado
    this.resolveAbandonedByContact(payload.customer?.email, payload.customer?.phone);

    // 5. Dispara notificações automáticas (Central, Push, E-mail dono + cliente, e alerta de estoque baixo)
    this.triggerStoreEventNotification('newOrder', { order: orderData });
    const lowThreshold = Number(settings.lowStockThreshold ?? 3);
    for (const item of calc.verifiedItems) {
      const p = products.find(pr => pr.id === item.id);
      if (p && p.stockBySize && p.stockBySize[item.size] !== undefined && Number(p.stockBySize[item.size]) <= lowThreshold) {
        this.triggerStoreEventNotification('lowStock', {
          productId: p.id,
          productName: p.name,
          size: item.size,
          qty: Number(p.stockBySize[item.size])
        });
      }
    }

    return {
      success: true,
      orderId,
      status: 'aguardando_pagamento',
      paymentMethod: payload.paymentMethod,
      installments: orderData.installments,
      installmentAmount: orderData.installmentAmount,
      interestFree: orderData.interestFree,
      isSimulated: pubPay.isSimulated,
      simulationNotice: pubPay.badgeText,
      total: calc.total,
      pix: payload.paymentMethod === 'pix' ? pixPayload : null,
      boleto: payload.paymentMethod === 'boleto' ? boletoPayload : null,
      orderData
    };
  },

  // --- SIMULAÇÃO DE WEBHOOK MERCADO PAGO (PRÉVIA) ---
  async simulatePaymentWebhook(orderId, action = 'approve') {
    const orders = getLocalOrders();
    const idx = orders.findIndex(o => o.orderId === orderId);
    if (idx === -1) return null;

    const order = orders[idx];
    const now = new Date().toISOString();
    const settings = getLocalSettings();

    if (action === 'approve') {
      order.status = 'pago';
      order.paidAt = now;
      order.webhookLog = {
        event: 'payment.updated (approved)',
        gateway: 'mercadopago',
        simulated: true,
        receivedAt: now
      };
      order.updatedAt = now;
      writeLocal(CONFIG.STORAGE_KEYS.ORDERS, orders);
      recordActivity('Webhook simulado: pagamento APROVADO', orderId);
      this.triggerStoreEventNotification('paymentApproved', { order });
    } else if (action === 'expire') {
      const shouldRestock = settings.pixAutoCancelRestock !== false;
      order.status = 'cancelado';
      order.cancelReason = shouldRestock
        ? 'Pix expirado sem pagamento — estoque devolvido automaticamente'
        : 'Pix expirado sem pagamento (revisão manual)';
      order.webhookLog = {
        event: 'payment.updated (cancelled/expired)',
        gateway: 'mercadopago',
        simulated: true,
        receivedAt: now
      };
      if (shouldRestock) {
        restoreOrderStockInternal(order, 'Estorno Pix expirado');
      }
      order.updatedAt = now;
      writeLocal(CONFIG.STORAGE_KEYS.ORDERS, orders);
      recordActivity('Pix expirado — pedido cancelado automaticamente', orderId);
      this.triggerStoreEventNotification('pixExpiredOrCancelled', { order });
    }

    // Sincroniza LAST_ORDER para a tela pedido-sucesso.html refletir o status atualizado
    const lastOrder = readLocal(CONFIG.STORAGE_KEYS.LAST_ORDER, null);
    if (lastOrder && lastOrder.orderId === orderId) {
      lastOrder.status = order.status;
      lastOrder.orderData = order;
      writeLocal(CONFIG.STORAGE_KEYS.LAST_ORDER, lastOrder);
    }

    return order;
  },

  // --- PEDIDOS ADMIN ---
  async adminGetOrders() {
    try {
      const session = this.getAdminSession();
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/orders`, {
        headers: { Authorization: `Bearer ${session?.token || ''}` }
      });
      if (resp.ok) {
        const json = await resp.json();
        if (Array.isArray(json.data)) {
          writeLocal(CONFIG.STORAGE_KEYS.ORDERS, json.data);
          return json.data;
        }
      }
    } catch {
      // modo prévia local
    }
    return getLocalOrders();
  },

  async adminUpdateOrderStatus(orderId, status) {
    const orders = getLocalOrders();
    const idx = orders.findIndex(o => o.orderId === orderId);
    if (idx === -1) return null;
    const prevStatus = orders[idx].status;
    orders[idx].status = status;
    if (status === 'pago' && !orders[idx].paidAt) {
      orders[idx].paidAt = new Date().toISOString();
    }
    orders[idx].updatedAt = new Date().toISOString();
    writeLocal(CONFIG.STORAGE_KEYS.ORDERS, orders);
    recordActivity(`Alterou status do pedido para ${status.toUpperCase()}`, orderId);

    if (status === 'pago' && prevStatus !== 'pago') {
      this.triggerStoreEventNotification('paymentApproved', { order: orders[idx] });
    } else if (status === 'enviado' && prevStatus !== 'enviado') {
      this.triggerStoreEventNotification('orderShipped', { order: orders[idx] });
    }
    return orders[idx];
  },

  adminUpdateOrderTracking(orderId, trackingCode) {
    const orders = getLocalOrders();
    const idx = orders.findIndex(o => o.orderId === orderId);
    if (idx === -1) return null;
    orders[idx].trackingCode = String(trackingCode || '').trim().toUpperCase();
    orders[idx].updatedAt = new Date().toISOString();
    writeLocal(CONFIG.STORAGE_KEYS.ORDERS, orders);
    recordActivity('Atualizou código de rastreio', `${orderId}: ${orders[idx].trackingCode}`);
    return orders[idx];
  },

  adminCancelOrder(orderId, reason, { restoreStock = true } = {}) {
    const orders = getLocalOrders();
    const idx = orders.findIndex(o => o.orderId === orderId);
    if (idx === -1) return null;
    orders[idx].status = 'cancelado';
    orders[idx].cancelReason = String(reason || 'Cancelado pelo administrador').trim();
    if (restoreStock) {
      restoreOrderStockInternal(orders[idx], 'Estorno cancelamento');
    }
    orders[idx].updatedAt = new Date().toISOString();
    writeLocal(CONFIG.STORAGE_KEYS.ORDERS, orders);
    recordActivity('Cancelou pedido', `${orderId} (${orders[idx].cancelReason})`);
    this.triggerStoreEventNotification('pixExpiredOrCancelled', { order: orders[idx] });
    return orders[idx];
  },

  // --- CLIENTES ---
  getCustomers() {
    const orders = getLocalOrders();
    const savedMeta = readLocal(CONFIG.STORAGE_KEYS.CUSTOMERS, {});
    const map = new Map();

    for (const o of orders) {
      const c = o.customer || {};
      const key = (c.email || c.phone || c.name || o.orderId).trim().toLowerCase();
      if (!key) continue;
      const existing = map.get(key) || {
        key,
        name: c.name || 'Cliente',
        email: c.email || '',
        phone: c.phone || '',
        city: c.address?.city ? `${c.address.city}${c.address.state ? '/' + c.address.state : ''}` : 'Não informada',
        ordersCount: 0,
        totalSpent: 0,
        lastOrderAt: o.createdAt,
        tags: []
      };
      existing.ordersCount += 1;
      if (o.status !== 'cancelado') {
        existing.totalSpent += Number(o.pricing?.total ?? o.total ?? 0);
      }
      if (new Date(o.createdAt) > new Date(existing.lastOrderAt)) {
        existing.lastOrderAt = o.createdAt;
      }
      map.set(key, existing);
    }

    return Array.from(map.values())
      .map(cust => {
        const meta = savedMeta[cust.key];
        const autoTags = [];
        if (cust.ordersCount === 1) autoTags.push('Primeira compra');
        if (cust.totalSpent >= 300 || cust.ordersCount >= 2) autoTags.push('VIP');
        return {
          ...cust,
          totalSpent: Number(cust.totalSpent.toFixed(2)),
          tags: meta && Array.isArray(meta.tags) ? meta.tags : autoTags
        };
      })
      .sort((a, b) => b.totalSpent - a.totalSpent);
  },

  saveCustomerTags(customerKey, tags) {
    const savedMeta = readLocal(CONFIG.STORAGE_KEYS.CUSTOMERS, {});
    savedMeta[customerKey] = {
      ...(savedMeta[customerKey] || {}),
      tags: Array.from(new Set(tags.map(t => t.trim()).filter(Boolean)))
    };
    writeLocal(CONFIG.STORAGE_KEYS.CUSTOMERS, savedMeta);
    recordActivity('Atualizou etiquetas do cliente', customerKey);
    return savedMeta[customerKey].tags;
  },

  // --- AVALIAÇÕES ---
  getReviews({ onlyApproved = false, productId = null } = {}) {
    let list = getLocalReviews();
    if (onlyApproved) list = list.filter(r => r.status === 'aprovada');
    if (productId) list = list.filter(r => r.productId === productId);
    return list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  submitReview({ productId, author, rating, comment }) {
    const list = getLocalReviews();
    const created = {
      id: `rev-${Date.now()}`,
      productId,
      author: String(author || 'Cliente').trim(),
      rating: Math.min(5, Math.max(1, Number(rating) || 5)),
      comment: String(comment || '').trim(),
      reply: '',
      status: 'pendente',
      createdAt: new Date().toISOString()
    };
    list.unshift(created);
    writeLocal(CONFIG.STORAGE_KEYS.REVIEWS, list);
    this.triggerStoreEventNotification('newReview', { review: created });
    return created;
  },

  moderateReview(id, status) {
    const list = getLocalReviews();
    const idx = list.findIndex(r => r.id === id);
    if (idx === -1) return null;
    list[idx].status = status; // 'aprovada' | 'oculta' | 'pendente'
    writeLocal(CONFIG.STORAGE_KEYS.REVIEWS, list);
    recordActivity(`Moderou avaliação (${status})`, list[idx].author);
    return list[idx];
  },

  replyReview(id, replyText) {
    const list = getLocalReviews();
    const idx = list.findIndex(r => r.id === id);
    if (idx === -1) return null;
    list[idx].reply = String(replyText || '').trim();
    list[idx].status = 'aprovada';
    writeLocal(CONFIG.STORAGE_KEYS.REVIEWS, list);
    recordActivity('Respondeu avaliação', list[idx].author);
    return list[idx];
  },

  deleteReview(id) {
    const list = getLocalReviews().filter(r => r.id !== id);
    writeLocal(CONFIG.STORAGE_KEYS.REVIEWS, list);
    recordActivity('Excluiu avaliação', id);
    return true;
  },

  // --- PÁGINAS INSTITUCIONAIS ---
  getPages() {
    return getLocalPages();
  },

  getPageBySlug(slug) {
    return getLocalPages().find(p => p.slug === slug) || getLocalPages()[0];
  },

  savePage(slug, data) {
    const list = getLocalPages();
    const idx = list.findIndex(p => p.slug === slug);
    const updated = {
      slug,
      title: String(data.title || '').trim(),
      seoTitle: String(data.seoTitle || '').trim(),
      seoDescription: String(data.seoDescription || '').trim(),
      content: String(data.content || '').trim(),
      updatedAt: new Date().toISOString()
    };
    if (idx > -1) list[idx] = { ...list[idx], ...updated };
    else list.push(updated);
    writeLocal(CONFIG.STORAGE_KEYS.PAGES, list);
    recordActivity('Editou página institucional', updated.title);
    return updated;
  },

  // --- CARRINHOS ABANDONADOS ---
  getAbandonedCarts() {
    return getLocalAbandoned().sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  },

  trackAbandonedCart({ name, phone, email, items, total }) {
    if ((!phone && !email) || !items || !items.length) return;
    const list = getLocalAbandoned();
    const key = (phone || email).replace(/\D/g, '') || email.toLowerCase();
    const idx = list.findIndex(a => ((a.phone || '').replace(/\D/g, '') === key || (a.email || '').toLowerCase() === (email || '').toLowerCase()) && !a.recovered);
    const entry = {
      id: idx > -1 ? list[idx].id : `ab-${Date.now()}`,
      name: name || 'Visitante',
      phone: phone || '',
      email: email || '',
      items: items.map(i => ({ name: i.name, size: i.size, quantity: i.quantity, price: i.price })),
      total: Number(total || 0),
      recovered: false,
      updatedAt: new Date().toISOString()
    };
    if (idx > -1) list[idx] = entry;
    else list.unshift(entry);
    writeLocal(CONFIG.STORAGE_KEYS.ABANDONED, list.slice(0, 50));
  },

  resolveAbandonedByContact(email, phone) {
    const list = getLocalAbandoned();
    const phoneDigits = String(phone || '').replace(/\D/g, '');
    const emailNorm = String(email || '').trim().toLowerCase();
    let changed = false;
    list.forEach(a => {
      const aPhone = String(a.phone || '').replace(/\D/g, '');
      const aEmail = String(a.email || '').trim().toLowerCase();
      if ((phoneDigits && aPhone.endsWith(phoneDigits.slice(-8))) || (emailNorm && aEmail === emailNorm)) {
        a.recovered = true;
        changed = true;
      }
    });
    if (changed) writeLocal(CONFIG.STORAGE_KEYS.ABANDONED, list);
  },

  markAbandonedRecovered(id) {
    const list = getLocalAbandoned();
    const idx = list.findIndex(a => a.id === id);
    if (idx > -1) {
      list[idx].recovered = true;
      writeLocal(CONFIG.STORAGE_KEYS.ABANDONED, list);
      recordActivity('Marcou carrinho como recuperado', list[idx].name);
    }
    return list;
  },

  // --- AUTENTICAÇÃO, MULTI-USUÁRIOS & LOG DE ATIVIDADES ---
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
    recordActivity('Saiu do painel', '');
    localStorage.removeItem(CONFIG.STORAGE_KEYS.ADMIN_SESSION);
  },

  async adminLogin(identifier, password) {
    try {
      const resp = await fetchWithTimeout(
        `${CONFIG.API_BASE_URL}/admin/login`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: identifier, password })
        },
        1800
      );
      const json = await resp.json();
      if (!resp.ok) return { success: false, error: json.error || 'Usuário ou senha inválidos.' };
      const session = { ...json, mode: 'backend' };
      writeLocal(CONFIG.STORAGE_KEYS.ADMIN_SESSION, session);
      return { success: true, session };
    } catch {
      const idNorm = String(identifier || '').trim().toLowerCase();
      const users = getLocalAdminUsers();
      const user = users.find(
        u => u.active !== false && (u.email.toLowerCase() === idNorm || u.username.toLowerCase() === idNorm)
      );
      if (!user) return { success: false, error: 'Usuário ou senha inválidos.' };

      const candidateHash = await sha256Hex(`${PREVIEW_AUTH_SALT}:${password}`);
      if (candidateHash !== user.passwordHash) {
        return { success: false, error: 'Usuário ou senha inválidos.' };
      }

      const tokenBytes = new Uint8Array(24);
      if (typeof crypto !== 'undefined' && crypto.getRandomValues) crypto.getRandomValues(tokenBytes);
      const token = 'dex_v2_' + Array.from(tokenBytes, b => b.toString(16).padStart(2, '0')).join('');
      const session = {
        token,
        mode: 'preview_local',
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          name: user.name,
          role: user.role
        }
      };
      writeLocal(CONFIG.STORAGE_KEYS.ADMIN_SESSION, session);
      recordActivity('Entrou no painel administrativo', user.email);
      return { success: true, session };
    }
  },

  getAdminUsers() {
    return getLocalAdminUsers().map(({ passwordHash, ...safe }) => safe);
  },

  async createAdminUser({ name, username, email, password, role }) {
    const users = getLocalAdminUsers();
    const uNorm = String(username || '').trim().toLowerCase();
    const eNorm = String(email || '').trim().toLowerCase();
    if (!name || !uNorm || !eNorm || !password || password.length < 6) {
      throw new Error('Preencha todos os campos e defina uma senha com no mínimo 6 caracteres.');
    }
    if (users.some(u => u.username.toLowerCase() === uNorm || u.email.toLowerCase() === eNorm)) {
      throw new Error('Já existe um usuário com esse login ou e-mail.');
    }
    const passwordHash = await sha256Hex(`${PREVIEW_AUTH_SALT}:${password}`);
    const created = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      username: uNorm,
      email: eNorm,
      role: role === 'owner' ? 'owner' : 'staff',
      active: true,
      passwordHash,
      createdAt: new Date().toISOString()
    };
    users.push(created);
    writeLocal(CONFIG.STORAGE_KEYS.ADMIN_USERS, users);
    recordActivity(`Cadastrou usuário (${created.role === 'owner' ? 'Dono' : 'Funcionário'})`, created.email);
    const { passwordHash: _, ...safe } = created;
    return safe;
  },

  deleteAdminUser(id) {
    const session = this.getAdminSession();
    if (session?.user?.id === id) throw new Error('Você não pode excluir o usuário logado.');
    const users = getLocalAdminUsers();
    const owners = users.filter(u => u.role === 'owner' && u.id !== id);
    if (owners.length === 0) throw new Error('A loja precisa ter pelo menos 1 usuário Dono.');
    const target = users.find(u => u.id === id);
    writeLocal(CONFIG.STORAGE_KEYS.ADMIN_USERS, users.filter(u => u.id !== id));
    if (target) recordActivity('Removeu usuário do painel', target.email);
    return true;
  },

  async adminChangePassword(currentPassword, newPassword) {
    if (!newPassword || newPassword.length < 6) {
      throw new Error('A nova senha deve ter pelo menos 6 caracteres.');
    }
    const session = this.getAdminSession();
    if (!session) throw new Error('Sessão expirada.');

    const users = getLocalAdminUsers();
    const idx = users.findIndex(u => u.id === session.user.id || u.email === session.user.email);
    if (idx === -1) throw new Error('Usuário não encontrado.');

    const currentHash = await sha256Hex(`${PREVIEW_AUTH_SALT}:${currentPassword}`);
    if (currentHash !== users[idx].passwordHash) throw new Error('Senha atual incorreta.');

    users[idx].passwordHash = await sha256Hex(`${PREVIEW_AUTH_SALT}:${newPassword}`);
    writeLocal(CONFIG.STORAGE_KEYS.ADMIN_USERS, users);
    if (users[idx].id === 'usr-owner-1') {
      localStorage.setItem(CONFIG.STORAGE_KEYS.ADMIN_HASH, users[idx].passwordHash);
    }
    recordActivity('Alterou a própria senha', users[idx].email);
    return true;
  },

  getActivityLogs() {
    return readLocal(CONFIG.STORAGE_KEYS.ACTIVITY_LOGS, []);
  },

  // --- PRODUTOS ADMIN CRUD + SUPABASE STORAGE + CSV ---
  async adminGetProducts() {
    try {
      const session = this.getAdminSession();
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/products`, {
        headers: { Authorization: `Bearer ${session?.token || ''}` }
      });
      if (resp.ok) {
        const json = await resp.json();
        if (Array.isArray(json.data)) {
          writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, json.data);
          return { mode: 'server', data: json.data };
        }
      }
    } catch {
      // modo prévia local
    }
    return { mode: 'preview_local', data: getLocalProducts() };
  },

  async adminSaveProduct(productData, existingId = null) {
    const list = getLocalProducts();
    const price = Number(productData.price) || 0;
    const originalPrice = productData.originalPrice ? Number(productData.originalPrice) : null;
    const badge =
      originalPrice && originalPrice > price
        ? `-${Math.round(((originalPrice - price) / originalPrice) * 100)}%`
        : (productData.badge || '');

    const categories = Array.isArray(productData.categories) && productData.categories.length
      ? productData.categories.map(c => c.toLowerCase())
      : [(productData.category || 'brasileirao').toLowerCase()];

    const primaryCat = categories[0];
    const catMeta = getLocalCategories().find(c => c.id === primaryCat);
    const sbs = productData.stockBySize || {};
    const totalStock = Object.values(sbs).reduce((a, b) => a + (Number(b) || 0), 0);

    const normalized = {
      name: String(productData.name || '').trim(),
      description: String(productData.description || '').trim(),
      seoTitle: String(productData.seoTitle || '').trim(),
      seoDescription: String(productData.seoDescription || '').trim(),
      price,
      originalPrice: originalPrice && originalPrice > price ? originalPrice : null,
      badge,
      category: primaryCat,
      league: primaryCat,
      categories,
      tags: categories,
      tag: productData.tag || catMeta?.label || 'DEX IMPORTS',
      sizes: Array.isArray(productData.sizes) && productData.sizes.length ? productData.sizes : ['P', 'M', 'G', 'GG'],
      stockBySize: sbs,
      stock: totalStock || Number(productData.stock || 50),
      images: Array.isArray(productData.images) && productData.images.length ? productData.images : [CONFIG.PLACEHOLDER_IMAGE],
      featured: Boolean(productData.featured),
      active: productData.active !== false,
      allowsCustomization: productData.allowsCustomization !== false,
      isDemoExample: false,
      updatedAt: new Date().toISOString()
    };

    try {
      const session = this.getAdminSession();
      const endpoint = existingId
        ? `${CONFIG.API_BASE_URL}/admin/products/${encodeURIComponent(existingId)}`
        : `${CONFIG.API_BASE_URL}/admin/products`;
      const resp = await fetchWithTimeout(endpoint, {
        method: existingId ? 'PUT' : 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.token || ''}` },
        body: JSON.stringify(normalized)
      }, 4000);
      if (resp.ok) {
        const json = await resp.json();
        if (json.data) {
          recordActivity(existingId ? 'Editou produto' : 'Adicionou produto', normalized.name);
          return json.data;
        }
      }
    } catch {
      // fallback modo prévia local
    }

    if (existingId) {
      const idx = list.findIndex(p => p.id === existingId);
      if (idx > -1) {
        list[idx] = { ...list[idx], ...normalized, id: existingId };
        writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, list);
        recordActivity('Editou produto', normalized.name);
        return list[idx];
      }
    }

    const created = {
      id: `manto-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      slug: normalized.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'),
      team: normalized.name.toLowerCase(),
      colors: [{ name: 'Oficial', hex: '#0a0a0a' }],
      rating: 5.0,
      reviewsCount: 0,
      featuredOrder: 1,
      createdAt: new Date().toISOString(),
      ...normalized
    };
    list.unshift(created);
    writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, list);
    recordActivity('Adicionou produto', created.name);
    return created;
  },

  async adminToggleProduct(id) {
    try {
      const session = this.getAdminSession();
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/products/${encodeURIComponent(id)}/toggle`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${session?.token || ''}` }
      }, 3000);
      if (resp.ok) {
        const json = await resp.json();
        if (json.data) return json.data;
      }
    } catch {
      // fallback modo prévia local
    }
    const list = getLocalProducts();
    const idx = list.findIndex(p => p.id === id);
    if (idx === -1) return null;
    list[idx].active = list[idx].active === false;
    list[idx].updatedAt = new Date().toISOString();
    writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, list);
    recordActivity(list[idx].active ? 'Mostrou produto na loja' : 'Ocultou produto da loja', list[idx].name);
    return list[idx];
  },

  async adminDeleteProduct(id) {
    try {
      const session = this.getAdminSession();
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/products/${encodeURIComponent(id)}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${session?.token || ''}` }
      }, 3000);
      if (resp.ok) return true;
    } catch {
      // fallback modo prévia local
    }
    const list = getLocalProducts();
    const target = list.find(p => p.id === id);
    writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, list.filter(p => p.id !== id));
    if (target) recordActivity('Excluiu produto', target.name);
    return true;
  },

  async adminUploadImage(file) {
    const dataUrl = await compressImageFile(file, 850, 0.82);
    // Quando conectado ao servidor Vercel + Supabase Storage, envia direto para o bucket product-images
    try {
      const session = this.getAdminSession();
      const resp = await fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/upload`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${session?.token || ''}` },
        body: JSON.stringify({ dataUrl, filename: file?.name || 'manto.jpg' })
      }, 8000);
      if (resp.ok) {
        const json = await resp.json();
        if (json.url) return json.url;
      }
    } catch {
      // fallback para DataURL comprimido na prévia local
    }
    return dataUrl;
  },

  // --- EXPORTAÇÃO E IMPORTAÇÃO CSV ---
  exportProductsCSV() {
    const products = getLocalProducts();
    const header = ['id', 'nome', 'preco', 'preco_antigo', 'categorias', 'tamanhos', 'destaque', 'ativo', 'descricao', 'imagem'];
    const rows = products.map(p => [
      p.id,
      p.name,
      p.price,
      p.originalPrice || '',
      (p.categories || [p.category]).join('|'),
      (p.sizes || []).join('|'),
      p.featured ? 'sim' : 'nao',
      p.active !== false ? 'sim' : 'nao',
      (p.description || '').replace(/\n/g, ' '),
      p.images?.[0] || ''
    ]);
    return toCSV(header, rows);
  },

  importProductsCSV(csvText) {
    const lines = String(csvText || '').split(/\r?\n/).filter(l => l.trim());
    if (lines.length < 2) throw new Error('Planilha CSV vazia ou sem linhas de produtos.');
    const sep = lines[0].includes(';') ? ';' : ',';
    const headers = parseCSVLine(lines[0], sep).map(h => h.trim().toLowerCase());
    const idx = (name) => headers.indexOf(name);

    let added = 0;
    let updated = 0;
    const list = getLocalProducts();

    for (let i = 1; i < lines.length; i++) {
      const cols = parseCSVLine(lines[i], sep);
      const name = cols[idx('nome')] || cols[idx('name')];
      const priceRaw = cols[idx('preco')] || cols[idx('price')];
      const price = parseFloat(String(priceRaw || '').replace(',', '.'));
      if (!name || isNaN(price) || price <= 0) continue;

      const id = cols[idx('id')] || '';
      const origRaw = cols[idx('preco_antigo')] || '';
      const originalPrice = origRaw ? parseFloat(String(origRaw).replace(',', '.')) : null;
      const catsRaw = cols[idx('categorias')] || cols[idx('categoria')] || 'brasileirao';
      const categories = catsRaw.split('|').map(s => s.trim().toLowerCase()).filter(Boolean);
      const sizesRaw = cols[idx('tamanhos')] || 'P|M|G|GG';
      const sizes = sizesRaw.split('|').map(s => s.trim().toUpperCase()).filter(Boolean);
      const featured = String(cols[idx('destaque')] || 'nao').toLowerCase().startsWith('s');
      const active = !String(cols[idx('ativo')] || 'sim').toLowerCase().startsWith('n');
      const description = cols[idx('descricao')] || '';
      const image = cols[idx('imagem')] || CONFIG.PLACEHOLDER_IMAGE;

      const existingIdx = id ? list.findIndex(p => p.id === id) : -1;
      const badge = originalPrice && originalPrice > price ? `-${Math.round(((originalPrice - price) / originalPrice) * 100)}%` : '';
      const itemObj = {
        name: name.trim(),
        price,
        originalPrice: originalPrice && originalPrice > price ? originalPrice : null,
        badge,
        category: categories[0] || 'brasileirao',
        league: categories[0] || 'brasileirao',
        categories,
        tags: categories,
        sizes: sizes.length ? sizes : ['P', 'M', 'G', 'GG'],
        featured,
        active,
        description,
        images: [image]
      };

      if (existingIdx > -1) {
        list[existingIdx] = { ...list[existingIdx], ...itemObj, updatedAt: new Date().toISOString() };
        updated++;
      } else {
        list.unshift({
          id: `manto-csv-${Date.now()}-${i}`,
          slug: name.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          team: name.toLowerCase(),
          stockBySize: {},
          rating: 5.0,
          reviewsCount: 0,
          createdAt: new Date().toISOString(),
          ...itemObj
        });
        added++;
      }
    }

    writeLocal(CONFIG.STORAGE_KEYS.PRODUCTS, list);
    recordActivity('Importou produtos via CSV', `${added} novos, ${updated} atualizados`);
    return { added, updated };
  },

  exportOrdersCSV(ordersList = null) {
    const orders = ordersList || getLocalOrders();
    const header = ['pedido', 'data', 'cliente', 'whatsapp', 'email', 'cidade', 'pagamento', 'cupom', 'desconto', 'frete', 'total', 'status', 'rastreio', 'itens'];
    const rows = orders.map(o => [
      o.orderId,
      new Date(o.createdAt).toLocaleString('pt-BR'),
      o.customer?.name || '',
      o.customer?.phone || '',
      o.customer?.email || '',
      o.customer?.address?.city || '',
      o.paymentMethod === 'credit_card'
        ? `Cartão (${o.installments || 1}x)`
        : o.paymentMethod === 'boleto'
          ? 'Boleto'
          : 'PIX',
      o.couponCode || '',
      Number((o.pricing?.discount || 0) + (o.couponDiscount || 0)).toFixed(2),
      Number(o.pricing?.shipping || 0).toFixed(2),
      Number(o.pricing?.total ?? o.total ?? 0).toFixed(2),
      o.status,
      o.trackingCode || '',
      (o.items || []).map(it => `${it.quantity}x ${it.name} (${it.size})`).join(' | ')
    ]);
    return toCSV(header, rows);
  },

  exportCustomersCSV() {
    const customers = this.getCustomers();
    const header = ['nome', 'whatsapp', 'email', 'cidade', 'pedidos', 'total_gasto', 'etiquetas'];
    const rows = customers.map(c => [
      c.name,
      c.phone,
      c.email,
      c.city,
      c.ordersCount,
      c.totalSpent.toFixed(2),
      (c.tags || []).join(' | ')
    ]);
    return toCSV(header, rows);
  },

  // --- DASHBOARD / RELATÓRIOS ---
  getDashboardMetrics() {
    const orders = getLocalOrders().filter(o => o.status !== 'cancelado');
    const allOrders = getLocalOrders();
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const weekAgo = now.getTime() - 7 * 24 * 3600 * 1000;
    const monthAgo = now.getTime() - 30 * 24 * 3600 * 1000;

    let salesToday = 0;
    let salesWeek = 0;
    let salesMonth = 0;
    let totalAll = 0;

    const productSales = new Map();
    const dailyMap = new Map();

    // Inicializa últimos 30 dias
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 3600 * 1000);
      const key = d.toISOString().slice(0, 10);
      dailyMap.set(key, { date: key, label: `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`, total: 0, count: 0 });
    }

    for (const o of orders) {
      const t = new Date(o.createdAt).getTime();
      const total = Number(o.pricing?.total ?? o.total ?? 0);
      totalAll += total;
      if (t >= startOfToday) salesToday += total;
      if (t >= weekAgo) salesWeek += total;
      if (t >= monthAgo) salesMonth += total;

      const dayKey = new Date(o.createdAt).toISOString().slice(0, 10);
      if (dailyMap.has(dayKey)) {
        const entry = dailyMap.get(dayKey);
        entry.total = Number((entry.total + total).toFixed(2));
        entry.count += 1;
      }

      for (const it of o.items || []) {
        const prev = productSales.get(it.name) || { name: it.name, qty: 0, revenue: 0 };
        prev.qty += Number(it.quantity || 1);
        prev.revenue += Number(it.total || (it.price * it.quantity) || 0);
        productSales.set(it.name, prev);
      }
    }

    const avgTicket = orders.length ? totalAll / orders.length : 0;
    const awaitingAction = allOrders.filter(o => o.status === 'aguardando_pagamento' || o.status === 'novo' || o.status === 'pago').length;
    const topProducts = Array.from(productSales.values()).sort((a, b) => b.qty - a.qty).slice(0, 5);
    const lowStock = this.getLowStockItems();

    return {
      salesToday,
      salesWeek,
      salesMonth,
      ordersCount: allOrders.length,
      validOrdersCount: orders.length,
      avgTicket,
      awaitingAction,
      topProducts,
      lowStock,
      dailySeries: Array.from(dailyMap.values())
    };
  },

  // --- CENTRAL DE NOTIFICAÇÕES, E-MAILS AUTOMÁTICOS & WHATSAPP FASE 2 ---
  getNotifications() {
    return getLocalNotifications().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  getUnreadNotificationsCount() {
    return getLocalNotifications().filter(n => !n.read).length;
  },

  pushNotificationEvent({ type, title, body, section = 'pedidos', targetId = '', meta = {}, firePush = true }) {
    const list = getLocalNotifications();
    const item = {
      id: `ntf-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      type: type || 'info',
      title: String(title || 'DEX IMPORTS'),
      body: String(body || ''),
      section,
      targetId,
      meta,
      read: false,
      createdAt: new Date().toISOString()
    };
    list.unshift(item);
    writeLocal(CONFIG.STORAGE_KEYS.NOTIFICATIONS, list.slice(0, 80));

    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('dex:notification', { detail: item }));
    }

    if (firePush) {
      dispatchBrowserPushNotification({
        title: item.title,
        body: item.body,
        section: item.section,
        orderId: section === 'pedidos' ? targetId : '',
        productId: section === 'estoque' || section === 'produtos' ? targetId : '',
        tag: `${type}-${targetId || item.id}`
      });
    }
    return item;
  },

  markNotificationRead(id) {
    const list = getLocalNotifications();
    const idx = list.findIndex(n => n.id === id);
    if (idx > -1) {
      list[idx].read = true;
      writeLocal(CONFIG.STORAGE_KEYS.NOTIFICATIONS, list);
    }
    return list;
  },

  markAllNotificationsRead() {
    const list = getLocalNotifications().map(n => ({ ...n, read: true }));
    writeLocal(CONFIG.STORAGE_KEYS.NOTIFICATIONS, list);
    return list;
  },

  getEmailOutbox() {
    return getLocalEmailOutbox().sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  },

  buildOrderEmailHtml({ recipientType = 'owner', eventType = 'newOrder', order, settings = null, extra = {} }) {
    const s = settings || getLocalSettings();
    const storeName = s.storeName || 'DEX IMPORTS';
    const esc = (v) => String(v ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const pm = order?.paymentMethod === 'credit_card'
      ? `Cartão (${order.installments || 1}x de ${formatBRL(order.installmentAmount || order.pricing?.total)})`
      : order?.paymentMethod === 'boleto'
        ? 'Boleto Bancário'
        : 'PIX (Mercado Pago)';
    const total = Number(order?.pricing?.total ?? order?.total ?? 0);
    const itemsRows = (order?.items || [])
      .map(it => `<tr><td style="padding:7px 8px;border-bottom:1px solid #e2e8f0;">${it.quantity}x ${esc(it.name)} (Tam. ${esc(it.size)})</td><td style="padding:7px 8px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:700;">${formatBRL((it.price || 0) * (it.quantity || 1))}</td></tr>`)
      .join('');

    const adminUrl = typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname.includes('/admin') ? window.location.pathname.replace(/\/[^/]*$/, '/') : '/admin/'}?section=pedidos&order=${encodeURIComponent(order?.orderId || '')}`
      : `#pedido-${order?.orderId || ''}`;

    const headings = {
      newOrder: recipientType === 'owner' ? 'Novo pedido recebido na loja' : 'Recebemos o seu pedido!',
      paymentApproved: recipientType === 'owner' ? 'Pagamento aprovado (pronto para envio)' : 'Seu pagamento foi aprovado!',
      pixExpiredOrCancelled: 'Pedido cancelado / Pix expirado',
      orderShipped: 'Seu pedido foi enviado!',
      lowStock: 'Alerta de estoque baixo',
      newReview: 'Nova avaliação aguardando moderação'
    };

    if (eventType === 'lowStock') {
      return `
        <div style="font-family:Arial,sans-serif;max-width:580px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;background:#fff;">
          <div style="background:#0a0a0a;color:#fff;padding:18px 22px;">
            <strong style="color:#00e65b;letter-spacing:.04em;">${esc(storeName)}</strong>
            <div style="font-size:17px;font-weight:800;margin-top:4px;">${headings.lowStock}</div>
          </div>
          <div style="padding:20px 22px;color:#0f172a;font-size:14px;line-height:1.55;">
            <p>O produto <strong>${esc(extra.productName)}</strong> (Tamanho <strong>${esc(extra.size)}</strong>) atingiu <strong>${extra.qty} unidade(s)</strong> em estoque.</p>
            <p style="margin-top:16px;"><a href="#estoque" style="display:inline-block;background:#0a0a0a;color:#00e65b;padding:11px 18px;border-radius:8px;text-decoration:none;font-weight:800;">Gerenciar Estoque no Painel</a></p>
          </div>
        </div>
      `;
    }

    if (eventType === 'newReview') {
      return `
        <div style="font-family:Arial,sans-serif;max-width:580px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;background:#fff;">
          <div style="background:#0a0a0a;color:#fff;padding:18px 22px;">
            <strong style="color:#00e65b;letter-spacing:.04em;">${esc(storeName)}</strong>
            <div style="font-size:17px;font-weight:800;margin-top:4px;">${headings.newReview}</div>
          </div>
          <div style="padding:20px 22px;color:#0f172a;font-size:14px;line-height:1.55;">
            <p><strong>Cliente:</strong> ${esc(extra.author)} • <strong>Nota:</strong> ${'★'.repeat(extra.rating || 5)}</p>
            <p style="background:#f8fafc;padding:12px;border-radius:8px;border-left:3px solid #00e65b;">"${esc(extra.comment)}"</p>
            <p style="margin-top:16px;"><a href="#avaliacoes" style="display:inline-block;background:#0a0a0a;color:#00e65b;padding:11px 18px;border-radius:8px;text-decoration:none;font-weight:800;">Moderar Avaliação no Painel</a></p>
          </div>
        </div>
      `;
    }

    return `
      <div style="font-family:Arial,sans-serif;max-width:580px;margin:0 auto;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;background:#fff;">
        <div style="background:#0a0a0a;color:#fff;padding:18px 22px;">
          <strong style="color:#00e65b;letter-spacing:.04em;">${esc(storeName)}</strong>
          <div style="font-size:17px;font-weight:800;margin-top:4px;">${headings[eventType] || 'Atualização do pedido'}</div>
        </div>
        <div style="padding:20px 22px;color:#0f172a;font-size:14px;line-height:1.55;">
          ${recipientType === 'customer'
            ? `<p>Olá <strong>${esc(order?.customer?.name || 'Cliente')}</strong>,</p>`
            : `<p>Resumo do pedido para acompanhamento imediato:</p>`}
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:12px 14px;margin:12px 0;">
            <div><strong>Pedido:</strong> ${esc(order?.orderId)}</div>
            <div><strong>Cliente:</strong> ${esc(order?.customer?.name)} ${order?.customer?.phone ? `(${esc(order.customer.phone)})` : ''}</div>
            <div><strong>Pagamento:</strong> ${esc(pm)}</div>
            <div><strong>Total:</strong> <strong style="color:#059669;">${formatBRL(total)}</strong></div>
            ${order?.trackingCode ? `<div><strong>Código de Rastreio:</strong> <code style="background:#fff;padding:2px 6px;border:1px solid #cbd5e1;border-radius:4px;">${esc(order.trackingCode)}</code></div>` : ''}
            ${order?.cancelReason ? `<div style="color:#dc2626;"><strong>Motivo:</strong> ${esc(order.cancelReason)}</div>` : ''}
          </div>
          ${itemsRows ? `<table style="width:100%;border-collapse:collapse;font-size:13px;margin:12px 0;"><thead><tr style="background:#f1f5f9;"><th style="text-align:left;padding:7px 8px;">Item</th><th style="text-align:right;padding:7px 8px;">Valor</th></tr></thead><tbody>${itemsRows}</tbody></table>` : ''}
          ${recipientType === 'owner'
            ? `<p style="margin-top:18px;"><a href="${esc(adminUrl)}" data-open-order-link="${esc(order?.orderId || '')}" style="display:inline-block;background:#0a0a0a;color:#00e65b;padding:12px 20px;border-radius:8px;text-decoration:none;font-weight:800;">Abrir pedido no Painel ADM →</a></p>`
            : `<p style="margin-top:14px;color:#475569;font-size:13px;">Qualquer dúvida, fale com a nossa equipe pelo WhatsApp da ${esc(storeName)}.</p>`}
        </div>
      </div>
    `;
  },

  queueAutomatedEmail({ recipientType = 'owner', to, subject, html, event, orderId = '' }) {
    if (!to) return null;
    const entry = {
      id: `eml-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      recipientType,
      to: String(to).trim(),
      subject: String(subject || 'Notificação DEX IMPORTS'),
      html,
      event,
      orderId,
      status: 'simulado_previa',
      createdAt: new Date().toISOString()
    };

    // CHAMADA REAL AO SERVIDOR:
    // Em produção, POST /api/v1/admin/notifications/send-email envia via Resend/SMTP usando credenciais no servidor.
    if (CONFIG.API_BASE_URL && !_backendOfflineMemo) {
      fetchWithTimeout(`${CONFIG.API_BASE_URL}/admin/notifications/send-email`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.getAdminSession()?.token || ''}`
        },
        body: JSON.stringify(entry)
      }, 2500).catch(() => {});
    }

    const list = getLocalEmailOutbox();
    list.unshift(entry);
    writeLocal(CONFIG.STORAGE_KEYS.EMAIL_OUTBOX, list.slice(0, 60));
    return entry;
  },

  triggerStoreEventNotification(eventKey, payload = {}) {
    const s = getLocalSettings();
    const cfg = s.notifications || CONFIG.DEFAULT_SETTINGS.notifications;
    const ev = cfg.events || {};
    const ownerEmail = s.ownerEmail || 'contato@rwcdigital.com.br';
    const order = payload.order;
    const total = Number(order?.pricing?.total ?? order?.total ?? 0);
    const pmLabel = order?.paymentMethod === 'credit_card'
      ? `Cartão (${order.installments || 1}x)`
      : order?.paymentMethod === 'boleto'
        ? 'Boleto'
        : 'PIX';

    if (eventKey === 'newOrder' && order) {
      if (ev.newOrder !== false) {
        this.pushNotificationEvent({
          type: 'new_order',
          title: `Novo pedido — ${order.orderId}`,
          body: `${order.customer?.name || 'Cliente'} comprou ${formatBRL(total)} via ${pmLabel}.`,
          section: 'pedidos',
          targetId: order.orderId
        });
        if (cfg.ownerEmailEnabled !== false && ownerEmail) {
          this.queueAutomatedEmail({
            recipientType: 'owner',
            to: ownerEmail,
            subject: `[${s.storeName}] Novo pedido ${order.orderId} — ${formatBRL(total)} (${pmLabel})`,
            html: this.buildOrderEmailHtml({ recipientType: 'owner', eventType: 'newOrder', order, settings: s }),
            event: 'newOrder',
            orderId: order.orderId
          });
        }
      }
      if (cfg.customerEmailEnabled !== false && order.customer?.email) {
        this.queueAutomatedEmail({
          recipientType: 'customer',
          to: order.customer.email,
          subject: `Pedido recebido ${order.orderId} — ${s.storeName}`,
          html: this.buildOrderEmailHtml({ recipientType: 'customer', eventType: 'newOrder', order, settings: s }),
          event: 'newOrder',
          orderId: order.orderId
        });
      }
    }

    if (eventKey === 'paymentApproved' && order) {
      if (ev.paymentApproved !== false) {
        this.pushNotificationEvent({
          type: 'payment_approved',
          title: `Pagamento aprovado — ${order.orderId}`,
          body: `${order.customer?.name || 'Cliente'} confirmou ${formatBRL(total)} (${pmLabel}).`,
          section: 'pedidos',
          targetId: order.orderId
        });
        if (cfg.ownerEmailEnabled !== false && ownerEmail) {
          this.queueAutomatedEmail({
            recipientType: 'owner',
            to: ownerEmail,
            subject: `[${s.storeName}] Pagamento APROVADO — ${order.orderId} (${formatBRL(total)})`,
            html: this.buildOrderEmailHtml({ recipientType: 'owner', eventType: 'paymentApproved', order, settings: s }),
            event: 'paymentApproved',
            orderId: order.orderId
          });
        }
      }
      if (cfg.customerEmailEnabled !== false && order.customer?.email) {
        this.queueAutomatedEmail({
          recipientType: 'customer',
          to: order.customer.email,
          subject: `Pagamento aprovado! Pedido ${order.orderId} — ${s.storeName}`,
          html: this.buildOrderEmailHtml({ recipientType: 'customer', eventType: 'paymentApproved', order, settings: s }),
          event: 'paymentApproved',
          orderId: order.orderId
        });
      }
    }

    if (eventKey === 'pixExpiredOrCancelled' && order) {
      if (ev.pixExpiredOrCancelled !== false) {
        this.pushNotificationEvent({
          type: 'cancelled',
          title: `Pedido cancelado — ${order.orderId}`,
          body: order.cancelReason || 'Pedido expirado ou cancelado.',
          section: 'pedidos',
          targetId: order.orderId
        });
        if (cfg.ownerEmailEnabled !== false && ownerEmail) {
          this.queueAutomatedEmail({
            recipientType: 'owner',
            to: ownerEmail,
            subject: `[${s.storeName}] Pedido cancelado / Pix expirado — ${order.orderId}`,
            html: this.buildOrderEmailHtml({ recipientType: 'owner', eventType: 'pixExpiredOrCancelled', order, settings: s }),
            event: 'pixExpiredOrCancelled',
            orderId: order.orderId
          });
        }
      }
    }

    if (eventKey === 'orderShipped' && order) {
      if (cfg.customerEmailEnabled !== false && order.customer?.email) {
        this.queueAutomatedEmail({
          recipientType: 'customer',
          to: order.customer.email,
          subject: `Seu pedido ${order.orderId} foi enviado! ${order.trackingCode ? `(${order.trackingCode})` : ''} — ${s.storeName}`,
          html: this.buildOrderEmailHtml({ recipientType: 'customer', eventType: 'orderShipped', order, settings: s }),
          event: 'orderShipped',
          orderId: order.orderId
        });
      }
    }

    if (eventKey === 'lowStock' && ev.lowStock !== false) {
      this.pushNotificationEvent({
        type: 'low_stock',
        title: `Estoque baixo — ${payload.productName}`,
        body: `Tamanho ${payload.size} está com ${payload.qty} unidade(s) restante(s).`,
        section: 'estoque',
        targetId: payload.productId || ''
      });
      if (cfg.ownerEmailEnabled !== false && ownerEmail) {
        this.queueAutomatedEmail({
          recipientType: 'owner',
          to: ownerEmail,
          subject: `[${s.storeName}] Estoque baixo: ${payload.productName} (Tam. ${payload.size})`,
          html: this.buildOrderEmailHtml({ recipientType: 'owner', eventType: 'lowStock', settings: s, extra: payload }),
          event: 'lowStock'
        });
      }
    }

    if (eventKey === 'newReview' && payload.review && ev.newReview !== false) {
      const r = payload.review;
      this.pushNotificationEvent({
        type: 'new_review',
        title: `Nova avaliação (${r.rating}★) — ${r.author}`,
        body: r.comment,
        section: 'avaliacoes',
        targetId: r.id
      });
      if (cfg.ownerEmailEnabled !== false && ownerEmail) {
        this.queueAutomatedEmail({
          recipientType: 'owner',
          to: ownerEmail,
          subject: `[${s.storeName}] Nova avaliação (${r.rating} estrelas) de ${r.author}`,
          html: this.buildOrderEmailHtml({ recipientType: 'owner', eventType: 'newReview', settings: s, extra: r }),
          event: 'newReview'
        });
      }
    }
  },

  async sendTestNotificationChannel(channel) {
    const s = getLocalSettings();
    const sampleOrder = {
      orderId: `DEX-TESTE-${Date.now().toString().slice(-4)}`,
      status: 'aguardando_pagamento',
      paymentMethod: 'pix',
      customer: { name: 'Cliente Teste DEX', email: s.ownerEmail || 'contato@rwcdigital.com.br', phone: '(11) 98888-7766' },
      items: [{ id: 'manto-001', name: 'Camisa Flamengo I 24/25 All Sponsors - Titular', size: 'G', quantity: 1, price: 149.90 }],
      pricing: { subtotal: 149.90, shipping: 19.90, discount: 7.50, total: 162.30 }
    };

    if (channel === 'push') {
      const item = this.pushNotificationEvent({
        type: 'new_order',
        title: `Teste Push — ${sampleOrder.orderId}`,
        body: 'Notificação push do painel DEX IMPORTS funcionando com som e vibração!',
        section: 'pedidos',
        targetId: getLocalOrders()[0]?.orderId || '',
        firePush: false
      });
      const pushRes = await dispatchBrowserPushNotification({
        title: item.title,
        body: item.body,
        section: 'pedidos',
        orderId: item.targetId
      });
      return { ok: true, item, pushRes };
    }

    if (channel === 'email') {
      if (!s.ownerEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.ownerEmail)) {
        throw new Error('Salve um e-mail válido do dono antes de enviar o teste.');
      }
      const html = this.buildOrderEmailHtml({ recipientType: 'owner', eventType: 'newOrder', order: sampleOrder, settings: s });
      const email = this.queueAutomatedEmail({
        recipientType: 'owner',
        to: s.ownerEmail,
        subject: `[TESTE ${s.storeName}] Novo pedido ${sampleOrder.orderId} — R$ 162,30 (PIX)`,
        html,
        event: 'test',
        orderId: sampleOrder.orderId
      });
      recordActivity('Enviou e-mail de teste (prévia)', s.ownerEmail);
      return { ok: true, email };
    }

    if (channel === 'whatsapp_manual') {
      const check = validateIntlWhatsApp(s.whatsapp);
      if (!check.valid) throw new Error(check.error);
      const msg = `Teste de WhatsApp da loja ${s.storeName}: seu número de atendimento (${formatIntlWhatsApp(check.digits)}) está configurado corretamente no painel!`;
      return { ok: true, url: `https://wa.me/${check.digits}?text=${encodeURIComponent(msg)}` };
    }

    return { ok: false };
  },

  async simulateTestOrderForNotifications() {
    const products = getLocalProducts();
    const firstProd = products[0] || DEFAULT_PRODUCTS[0];
    const size = (firstProd.sizes && firstProd.sizes[1]) || 'M';
    const result = await this.createCheckoutSession({
      customer: {
        name: 'Rafael Teste (Simulação)',
        email: 'rafael.teste@exemplo.com',
        phone: '(11) 98888-7766',
        cpf: '123.456.789-00',
        address: { cep: '01310-100', street: 'Av. Paulista', number: '1000', complement: '', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP' }
      },
      paymentMethod: 'pix',
      shippingMethod: 'entrega',
      couponCode: '',
      items: [{
        productId: firstProd.id,
        name: firstProd.name,
        price: firstProd.price,
        image: firstProd.images?.[0] || CONFIG.PLACEHOLDER_IMAGE,
        size,
        quantity: 1
      }]
    });
    recordActivity('Simulou pedido de teste (Notificações)', result.orderId);
    return result;
  },

  // --- FASE 2: WHATSAPP BUSINESS API OFICIAL (META) — PREPARADA, NÃO ATIVADA ---
  getWhatsAppBusinessConfig() {
    return getLocalWaBusinessConfig();
  },

  saveWhatsAppBusinessConfig({ phoneNumberId = '', wabaId = '', accessToken = '' }) {
    const current = getLocalWaBusinessConfig();
    const pid = String(phoneNumberId || '').trim();
    const wid = String(wabaId || '').trim();
    const tok = String(accessToken || '').trim();

    if (!pid) {
      throw new Error('Informe o Phone Number ID fornecido pelo Meta for Developers.');
    }
    if (!/^\d{8,20}$/.test(pid)) {
      throw new Error('Phone Number ID inválido. Na API oficial da Meta ele é um número com 10 a 16 dígitos.');
    }
    if (!tok && !current.hasAccessToken) {
      throw new Error('Informe o Token Permanente da API Oficial do WhatsApp Business (Meta).');
    }

    // SEGURANÇA: nunca persiste o token em texto puro no navegador!
    // Em produção, envia para PUT /api/v1/admin/notifications/whatsapp-business no servidor (tabela protegida por RLS).
    const next = {
      ...current,
      phoneNumberId: pid,
      wabaId: wid,
      hasAccessToken: true,
      accessTokenMasked: tok ? maskGenericSecret(tok) : current.accessTokenMasked,
      status: 'configured_preview',
      autoSendActive: false, // Só ativa no servidor de produção com credenciais validadas na Meta
      updatedAt: new Date().toISOString()
    };
    writeLocal(CONFIG.STORAGE_KEYS.WA_BUSINESS_PHASE2, next);
    recordActivity('Salvou rascunho Fase 2 (WhatsApp Business API - inativo na prévia)', `Phone ID ${pid}`);
    return next;
  },

  disconnectWhatsAppBusiness() {
    writeLocal(CONFIG.STORAGE_KEYS.WA_BUSINESS_PHASE2, { ...DEFAULT_WA_BUSINESS_PHASE2 });
    recordActivity('Removeu credenciais Fase 2 (WhatsApp Business API)', 'Notificações');
    return { ...DEFAULT_WA_BUSINESS_PHASE2 };
  },

  // --- HELPER MENSAGEM WHATSAPP MANUAL (COM VARIÁVEIS E RASCUNHO EDITÁVEL) ---
  buildOrderWhatsAppDraft(order, templateKey = 'confirmed') {
    const settings = getLocalSettings();
    const digits = String(order?.customer?.phone || '').replace(/\D/g, '');
    const normalizedPhone = digits ? (digits.startsWith('55') ? digits : `55${digits}`) : '';
    const total = Number(order?.pricing?.total ?? order?.total ?? 0);
    const pm = order?.paymentMethod === 'credit_card'
      ? `Cartão (${order.installments || 1}x)`
      : order?.paymentMethod === 'boleto'
        ? 'Boleto'
        : 'PIX';
    let msg = settings.whatsappTemplates?.[templateKey] || settings.whatsappTemplates?.confirmed || 'Olá {nome}!';
    msg = msg
      .replace(/\{nome\}/gi, order?.customer?.name || 'cliente')
      .replace(/\{pedido\}/gi, order?.orderId || '')
      .replace(/\{total\}/gi, formatBRL(total))
      .replace(/\{pagamento\}/gi, pm)
      .replace(/\{rastreio\}/gi, order?.trackingCode || 'em atualização');
    return {
      phone: normalizedPhone,
      formattedPhone: normalizedPhone ? formatIntlWhatsApp(normalizedPhone) : 'Não informado',
      message: msg
    };
  },

  buildWhatsAppLink(phone, templateKey, vars = {}) {
    const settings = getLocalSettings();
    const digits = String(phone || settings.whatsapp || '').replace(/\D/g, '');
    const normalizedPhone = digits.startsWith('55') ? digits : `55${digits}`;
    let msg = settings.whatsappTemplates?.[templateKey] || 'Olá {nome}!';
    msg = msg
      .replace(/\{nome\}/gi, vars.nome || 'cliente')
      .replace(/\{pedido\}/gi, vars.pedido || '')
      .replace(/\{total\}/gi, vars.total || '')
      .replace(/\{rastreio\}/gi, vars.rastreio || 'em breve');
    return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(msg)}`;
  }
};

function toCSV(headers, rows) {
  const esc = (v) => {
    const s = String(v ?? '');
    if (/[;"\n,]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
    return s;
  };
  return '\uFEFF' + [headers.map(esc).join(';'), ...rows.map(r => r.map(esc).join(';'))].join('\n');
}

function parseCSVLine(line, sep = ',') {
  const out = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQuotes) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cur += ch;
      }
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === sep) {
        out.push(cur);
        cur = '';
      } else cur += ch;
    }
  }
  out.push(cur);
  return out;
}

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
