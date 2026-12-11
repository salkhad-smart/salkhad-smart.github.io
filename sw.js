const CACHE_NAME = 'salkhad-smart-v8.0.8-secure';
const FONT_CACHE = 'salkhad-fonts-v1';
const FIREBASE_DB_URL = 'https://salkhad-smart-default-rtdb.firebaseio.com';
const VAPID_PUBLIC_KEY = 'BMAARWfjgneNKBFExuCRPCh7EUylGllg3GwF1Z4mXUZ7GOOGzAfIvD4AMMkaL6UPJrNAEmuoHcLBenom7fp37E4';
const ASSETS = ['./', './index.html', './styles.css?v=7.1', './app.js?v=8.0.8', './manifest.json', './icon-192.png', './icon-512.png', './icon-192-maskable.png', './icon-512-maskable.png', './favicon.png', './apple-touch-icon.png'];

function urlBase64ToUint8ArraySW(base64String) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4);
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/');
  const rawData = atob(base64);
  const out = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) out[i] = rawData.charCodeAt(i);
  return out;
}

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
  e.respondWith(
    fetch(e.request)
      .then((r) => {
        if (r && r.ok && r.status === 200) {
          const cp = r.clone();
          caches.open(CACHE_NAME).then((c) => c.put(e.request, cp)).catch(() => {});
        }
        return r;
      })
      .catch(() => caches.match(e.request).then((r) => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : new Response('', { status: 503 }))))
  );
});

self.addEventListener('push', (e) => {
  let data = { title: 'صلخد الذكي', body: 'لديك تنبيه جديد', isEmergency: false, imageUrl: '', url: './' };
  try {
    if (e.data) data = Object.assign(data, e.data.json());
  } catch (err) {
    if (e.data) data.body = e.data.text();
  }
  const targetUrl = (typeof data.url === 'string' && (data.url.startsWith('https://salkhad-smart.github.io/') || data.url.startsWith('./'))) ? data.url : './';
  const opts = {
    body: data.body || '',
    icon: './icon-192.png',
    badge: './icon-192.png',
    dir: 'rtl',
    lang: 'ar',
    silent: false,
    requireInteraction: Boolean(data.isEmergency),
    timestamp: Date.now(),
    vibrate: data.isEmergency ? [300, 100, 300, 100, 300] : [200, 80, 200],
    tag: 'salkhad-push-' + Date.now(),
    renotify: true,
    data: { url: targetUrl }
  };
  if (typeof data.imageUrl === 'string' && data.imageUrl.startsWith('https://')) {
    opts.image = data.imageUrl;
  }
  e.waitUntil(self.registration.showNotification(data.title || 'صلخد الذكي', opts));
});

self.addEventListener('pushsubscriptionchange', (e) => {
  e.waitUntil((async () => {
    try {
      const sub = await self.registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8ArraySW(VAPID_PUBLIC_KEY)
      });
      const subJson = sub ? sub.toJSON() : null;
      if (subJson && subJson.endpoint && subJson.keys) {
        const devKey = 'dev_' + subJson.endpoint.slice(-24).replace(/[^a-zA-Z0-9_-]/g, '');
        await fetch(`${FIREBASE_DB_URL}/salkhad_v4/push_subs/${devKey}.json`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ endpoint: subJson.endpoint, keys: subJson.keys, updatedAt: Date.now() })
        });
      }
    } catch (err) {}
  })());
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const targetUrl = (e.notification.data && e.notification.data.url) ? e.notification.data.url : './';
  e.waitUntil((async () => {
    const list = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) {
      if (c.url.includes('salkhad-smart') && 'focus' in c) {
        try {
          if ('navigate' in c && targetUrl && targetUrl !== './') await c.navigate(targetUrl);
        } catch (err) {}
        return c.focus();
      }
    }
    if (clients.openWindow) return clients.openWindow(targetUrl || './');
  })());
});
