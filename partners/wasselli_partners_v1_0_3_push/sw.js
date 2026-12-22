const CACHE_NAME = 'wasselli-partners-v1.0.3';
const ASSETS = ['./', './index.html', './styles.css?v=1.0.3', './app.js?v=1.0.3', './manifest.json', './icon-192.png', './favicon.png', './moj-logo.png'];
const VAPID_PUBLIC_KEY = 'BMAARWfjgneNKBFExuCRPCh7EUylGllg3GwF1Z4mXUZ7GOOGzAfIvD4AMMkaL6UPJrNAEmuoHcLBenom7fp37E4';

function urlBase64ToUint8ArraySW(base64String) {
  var padding = '='.repeat((4 - base64String.length % 4) % 4);
  var base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  var rawData = atob(base64);
  var outputArray = new Uint8Array(rawData.length);
  for (var i = 0; i < rawData.length; ++i) outputArray[i] = rawData.charCodeAt(i);
  return outputArray;
}

self.addEventListener('install', function(e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE_NAME).then(function(c) {
    return Promise.all(ASSETS.map(function(u) { return c.add(u).catch(function() {}); }));
  }));
});

self.addEventListener('activate', function(e) {
  e.waitUntil(caches.keys().then(function(keys) {
    return Promise.all(keys.filter(function(k) { return k !== CACHE_NAME; }).map(function(k) { return caches.delete(k); }));
  }).then(function() { return self.clients.claim(); }));
});

self.addEventListener('fetch', function(e) {
  if (e.request.method !== 'GET') return;
  if (e.request.url.indexOf('firebaseio.com') !== -1 || e.request.url.indexOf('workers.dev') !== -1 || e.request.url.indexOf('googleapis.com') !== -1) return;
  e.respondWith(fetch(e.request).catch(function() { return caches.match(e.request); }));
});

self.addEventListener('push', function(e) {
  var data = { title: '🔔 طلب جديد — وصّلّي للشركاء', body: 'وصلك طلب جديد، اضغط للعرض والتنفيذ', url: './' };
  try {
    if (e.data) data = Object.assign(data, e.data.json());
  } catch (err) {
    if (e.data) data.body = e.data.text();
  }
  var opts = {
    body: data.body || 'وصلك طلب جديد',
    icon: './icon-192.png',
    badge: './favicon.png',
    vibrate: [250, 120, 250, 120, 300],
    requireInteraction: true,
    tag: data.tag || ('wasselli-ord-' + Date.now()),
    data: { url: data.url || './' }
  };
  e.waitUntil(self.registration.showNotification(data.title || '🔔 طلب جديد — وصّلّي', opts));
});

self.addEventListener('notificationclick', function(e) {
  e.notification.close();
  var targetUrl = (e.notification.data && e.notification.data.url) ? e.notification.data.url : './';
  e.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function(list) {
      for (var i = 0; i < list.length; i++) {
        var c = list[i];
        if (c.url && c.url.indexOf('/partners') !== -1 && 'focus' in c) return c.focus();
      }
      if (clients.openWindow) return clients.openWindow(targetUrl);
    })
  );
});
