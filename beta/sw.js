var CACHE_NAME = 'menyar-phone-v7.0.0';
var FONTS_CACHE = 'menyar-fonts-v1';
var ASSETS = [
  './',
  './index.html?v=7.0.0',
  './manifest.json?v=7.0.0',
  './icon-192.png?v=7.0.0',
  './icon-512.png?v=7.0.0'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.all(
        ASSETS.map(function (url) {
          return cache.add(url).catch(function () { return null; });
        })
      );
    }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(
        keys.map(function (k) {
          if (k !== CACHE_NAME && k !== FONTS_CACHE) {
            return caches.delete(k);
          }
          return null;
        })
      );
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    fetch(event.request).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE_NAME).then(function (cache) {
          cache.put(event.request, copy).catch(function () {});
        });
      }
      return res;
    }).catch(function () {
      return caches.match(event.request);
    })
  );
});
