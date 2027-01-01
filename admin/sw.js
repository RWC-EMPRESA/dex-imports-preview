/* ========================================================
   DEX IMPORTS — Service Worker do Painel Administrativo (PWA + Push)
   Permite instalar o painel como aplicativo no celular e abrir
   diretamente o pedido/produto ao tocar em uma notificação.
   ======================================================== */

const CACHE_NAME = 'dex-admin-pwa-v1';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Suporte a Web Push real em produção (VAPID enviado pelo backend)
self.addEventListener('push', (event) => {
  let data = {
    title: 'DEX IMPORTS — Nova atualização',
    body: 'Abra o painel para visualizar os detalhes.',
    section: 'pedidos',
    orderId: '',
    productId: ''
  };
  try {
    if (event.data) {
      data = { ...data, ...event.data.json() };
    }
  } catch {
    if (event.data) data.body = event.data.text();
  }

  const targetUrl = buildAdminTargetUrl(data);
  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png',
      vibrate: [200, 100, 200],
      tag: data.tag || `dex-${Date.now()}`,
      renotify: true,
      data: { url: targetUrl, section: data.section, orderId: data.orderId, productId: data.productId }
    })
  );
});

// Permite o painel pedir ao Service Worker para exibir a notificação push (funciona melhor em Android/PWA)
self.addEventListener('message', (event) => {
  const msg = event.data || {};
  if (msg.type === 'DEX_SHOW_PUSH' && msg.payload) {
    const p = msg.payload;
    const targetUrl = buildAdminTargetUrl(p);
    self.registration.showNotification(p.title || 'DEX IMPORTS', {
      body: p.body || '',
      icon: './icons/icon-192.png',
      badge: './icons/icon-192.png',
      vibrate: [200, 90, 200],
      tag: p.tag || `dex-${Date.now()}`,
      renotify: true,
      data: { url: targetUrl, section: p.section, orderId: p.orderId, productId: p.productId }
    });
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const notifData = event.notification.data || {};
  const targetUrl = notifData.url || './';

  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientList) => {
      for (const client of clientList) {
        if (client.url.includes('/admin') && 'focus' in client) {
          client.postMessage({
            type: 'DEX_OPEN_FROM_NOTIFICATION',
            section: notifData.section || 'pedidos',
            orderId: notifData.orderId || '',
            productId: notifData.productId || ''
          });
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
      return null;
    })
  );
});

function buildAdminTargetUrl(data) {
  const params = new URLSearchParams();
  if (data.section) params.set('section', data.section);
  if (data.orderId) params.set('order', data.orderId);
  if (data.productId) params.set('product', data.productId);
  const qs = params.toString();
  return qs ? `./?${qs}` : './';
}
