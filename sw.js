const CACHE_NAME = 'salkhad-smart-v7.7.1-secure';
const FONT_CACHE = 'salkhad-fonts-v1';
const ASSETS = ['./', './index.html', './styles.css?v=7.1', './app.js?v=7.7.1', './manifest.json', './icon-192.png', './icon-512.png', './icon-192-maskable.png', './icon-512-maskable.png', './favicon.png', './apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS).catch(() => {})));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME && k !== FONT_CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = e.request.url;
  if (e.request.method !== 'GET' || url.includes('firebaseio.com') || url.includes('identitytoolkit') || url.includes('securetoken') || url.includes('workers.dev') || url.includes('open-meteo.com') || url.includes('wttr.in')) return;
  if (url.includes('fonts.googleapis.com') || url.includes('fonts.gstatic.com')) {
    e.respondWith(caches.open(FONT_CACHE).then((cache) => cache.match(e.request).then((cached) => cached || fetch(e.request).then((res) => { cache.put(e.request, res.clone()).catch(() => {}); return res; }))));
    return;
  }
  e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(CACHE_NAME).then((c) => c.put(e.request, cp)).catch(() => {}); return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html'))));
});

self.addEventListener('push', (e) => {
  let data = { title: 'صلخد الذكي', body: 'لديك تنبيه جديد', isEmergency: false };
  try {
    if (e.data) data = Object.assign(data, e.data.json());
  } catch (err) {
    if (e.data) data.body = e.data.text();
  }
  e.waitUntil(
    self.registration.showNotification(data.title || 'صلخد الذكي', {
      body: data.body || '',
      icon: './icon-192.png',
      badge: './icon-192.png',
      dir: 'rtl',
      lang: 'ar',
      vibrate: data.isEmergency ? [250, 100, 250] : [180, 80, 180],
      tag: 'salkhad-push-' + Date.now(),
      renotify: true
    })
  );
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if (c.url.includes('salkhad-smart') && 'focus' in c) return c.focus(); }
    if (clients.openWindow) return clients.openWindow('./');
  }));
});
