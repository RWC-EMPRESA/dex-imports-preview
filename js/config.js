/**
 * Configuração Geral do Frontend — DEX IMPORTS (V2)
 * IMPORTANTE: Nenhuma chave secreta de gateway ou banco deve ficar neste arquivo.
 */
export const CONFIG = {
  STORE_NAME: 'DEX IMPORTS',
  API_BASE_URL:
    typeof window !== 'undefined'
      ? (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
        ? 'http://localhost:5000/api/v1'
        : window.location.hostname.endsWith('github.io')
          ? ''
          : '/api/v1'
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
    ADMIN_HASH: 'dex_imports_admin_hash_v1',
    // V2 — Módulos avançados
    COUPONS: 'dex_imports_coupons_v1',
    PROMOTIONS: 'dex_imports_promotions_v1',
    BANNERS: 'dex_imports_banners_v1',
    CATEGORIES: 'dex_imports_categories_v1',
    TEAMS: 'dex_imports_teams_v1',
    STOCK_LOGS: 'dex_imports_stock_logs_v1',
    CUSTOMERS: 'dex_imports_customers_v1',
    REVIEWS: 'dex_imports_reviews_v1',
    PAGES: 'dex_imports_pages_v1',
    ABANDONED: 'dex_imports_abandoned_v1',
    ADMIN_USERS: 'dex_imports_admin_users_v1',
    ACTIVITY_LOGS: 'dex_imports_activity_logs_v1',
    PAYMENT_GATEWAY: 'dex_imports_payment_gateway_v1',
    NOTIFICATIONS: 'dex_imports_notifications_v1',
    EMAIL_OUTBOX: 'dex_imports_email_outbox_v1',
    WA_BUSINESS_PHASE2: 'dex_imports_wa_business_v1'
  },
  CATEGORIES: [
    { id: 'brasileirao', label: 'Brasileirão Série A', type: 'league', image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80' },
    { id: 'premier', label: 'Premier League', type: 'league', image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&auto=format&fit=crop&q=80' },
    { id: 'laliga', label: 'La Liga Espanhola', type: 'league', image: 'https://images.unsplash.com/photo-1577223625816-7546f13df25d?w=600&auto=format&fit=crop&q=80' },
    { id: 'champions', label: 'Champions League', type: 'league', image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=600&auto=format&fit=crop&q=80' },
    { id: 'selecoes', label: 'Seleções Mundiais', type: 'category', image: 'assets/jerseys/brasil-home.jpg' },
    { id: 'retro', label: 'Mantos Retrô', type: 'category', image: 'assets/jerseys/retro-classic.jpg' },
    { id: 'pronta-entrega', label: 'Pronta Entrega', type: 'category', image: 'assets/jerseys/flamengo-home.jpg' }
  ],
  SIZES_PRESET: ['PP', 'P', 'M', 'G', 'GG', 'XGG'],
  DEFAULT_SETTINGS: {
    storeName: 'DEX IMPORTS',
    whatsapp: '',
    ownerEmail: 'contato@rwcdigital.com.br',
    instagram: '@deximports',
    seoTitle: 'DEX IMPORTS | Loja Oficial de Camisas de Time & Mantos Importados',
    seoDescription: 'As melhores camisas de time tailandesas 1:1 com personalização grátis, frete rastreado e desconto no PIX.',
    noticeBar: 'FRETE GRÁTIS ACIMA DE R$ 249,90 + 5% DE DESCONTO NO PIX | PERSONALIZAÇÃO GRÁTIS!',
    noticeBgColor: '#000000',
    noticeTextColor: '#ffffff',
    heroBadge: 'DEX IMPORTS • MANTOS IMPORTADOS 1:1',
    heroTitleLine1: 'VISTA O MANTO',
    heroTitleLine2: 'DO SEU TIME',
    heroSubtitle: 'As melhores camisas de time tailandesas 1:1 com qualidade premium, descontos no PIX e personalização com nome e número oficial.',
    sections: {
      lancamentos: true,
      comprePorTime: true,
      categorias: true,
      ligas: true
    },
    lowStockThreshold: 3,
    fixedShippingCost: 19.90,
    freeShippingThreshold: 249.90,
    shippingDispatchTime: 'Postagem em até 24h úteis após confirmação',
    shippingCarrierText: 'Correios (PAC / SEDEX) e Transportadoras com rastreio',
    pickupEnabled: true,
    pickupAddress: 'Av. Paulista, 1000 - Loja 12, São Paulo/SP',
    pickupHours: 'Segunda a Sábado, das 09h às 19h',
    pixEnabled: true,
    cardEnabled: true,
    boletoEnabled: false,
    pixDiscountPercent: 5,
    maxInstallments: 12,
    minInstallmentValue: 30,
    interestFreeInstallments: 6,
    installmentInterestMode: 'merchant_until_x', // 'merchant_until_x' | 'merchant_all' | 'customer_all'
    installmentMonthlyInterestRate: 2.99,
    pixExpirationMinutes: 30,
    pixAutoCancelRestock: true,
    metaPixelId: '',
    gaMeasurementId: '',
    whatsappTemplates: {
      confirmed: 'Olá {nome}! Recebemos seu pedido {pedido} na DEX IMPORTS ({total}). Assim que o pagamento for confirmado já separamos seu manto!',
      paymentApproved: 'Fala {nome}! Confirmamos o pagamento do seu pedido {pedido} ({total}) na DEX IMPORTS. Já estamos separando seu manto para envio!',
      shipped: 'Fala {nome}! Seu manto do pedido {pedido} já foi enviado! Código de rastreio: {rastreio}. Acompanhe pelos Correios!',
      abandoned: 'Olá {nome}! Vi que você separou uns mantos na DEX IMPORTS mas não finalizou. Posso te ajudar a fechar com desconto no PIX?'
    },
    notifications: {
      ownerPushEnabled: true,
      ownerSoundEnabled: true,
      ownerVibrationEnabled: true,
      ownerEmailEnabled: true,
      customerEmailEnabled: true,
      events: {
        newOrder: true,
        paymentApproved: true,
        pixExpiredOrCancelled: true,
        lowStock: true,
        newReview: true
      }
    }
  }
};
