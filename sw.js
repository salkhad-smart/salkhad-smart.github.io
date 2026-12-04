const CACHE_NAME = 'salkhad-smart-v4.7-secure';
const ASSETS = ['./', './index.html', './styles.css?v=4.7', './app.js?v=4.7', './manifest.json?v=4.7', './icon-192.png', './icon-512.png', './favicon.png', './apple-touch-icon.png'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS).catch(() => {}))); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || e.request.url.includes('firebaseio.com') || e.request.url.includes('identitytoolkit')) return;
  e.respondWith(fetch(e.request).then((r) => { const cp = r.clone(); caches.open(CACHE_NAME).then((c) => c.put(e.request, cp)).catch(() => {}); return r; }).catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html'))));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if (c.url.includes('salkhad-smart') && 'focus' in c) return c.focus(); }
    if (clients.openWindow) return clients.openWindow('./');
  }));
});
