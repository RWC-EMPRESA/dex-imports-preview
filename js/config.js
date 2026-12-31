/**
 * Configuração Geral do Frontend — DEX IMPORTS
 * IMPORTANTE: Nenhuma chave secreta de gateway ou banco deve ficar neste arquivo.
 */
export const CONFIG = {
  STORE_NAME: 'DEX IMPORTS',
  API_BASE_URL:
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
      ? 'http://localhost:5000/api/v1'
      : '',
  CURRENCY: 'BRL',
  FREE_SHIPPING_THRESHOLD: 249.90,
  DEFAULT_SHIPPING_COST: 19.90,
  PIX_DISCOUNT_RATE: 0.05,
  PLACEHOLDER_IMAGE: 'assets/dex-placeholder.svg',
  STORAGE_KEYS: {
    CART: 'dex_imports_cart_v1',
    CUSTOMER: 'dex_imports_customer_v1',
    LAST_ORDER: 'dex_imports_last_order_v1',
    PRODUCTS: 'dex_imports_products_v1',
    ORDERS: 'dex_imports_orders_v1',
    SETTINGS: 'dex_imports_settings_v1',
    ADMIN_SESSION: 'dex_imports_admin_session_v1',
    ADMIN_HASH: 'dex_imports_admin_hash_v1'
  },
  CATEGORIES: [
    { id: 'brasileirao', label: 'Brasileirão Série A' },
    { id: 'premier', label: 'Premier League' },
    { id: 'laliga', label: 'La Liga Espanhola' },
    { id: 'champions', label: 'Champions League' },
    { id: 'selecoes', label: 'Seleções Mundiais' },
    { id: 'retro', label: 'Mantos Retrô' },
    { id: 'pronta-entrega', label: 'Pronta Entrega' }
  ],
  SIZES_PRESET: ['PP', 'P', 'M', 'G', 'GG', 'XGG'],
  DEFAULT_SETTINGS: {
    storeName: 'DEX IMPORTS',
    whatsapp: '5511999999999',
    instagram: '@deximports',
    noticeBar: 'FRETE GRÁTIS ACIMA DE R$ 249,90 + 5% DE DESCONTO NO PIX | PERSONALIZAÇÃO GRÁTIS!',
    heroBadge: 'DEX IMPORTS • MANTOS IMPORTADOS 1:1',
    heroTitleLine1: 'VISTA O MANTO',
    heroTitleLine2: 'DO SEU TIME',
    heroSubtitle: 'As melhores camisas de time tailandesas 1:1 com qualidade premium, descontos no PIX e personalização com nome e número oficial.'
  }
};
