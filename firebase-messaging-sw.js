importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyC4bB8WU0aUgUE6EDod0VtKO9ysnQVXLpI",
  authDomain: "salkhad-smart.firebaseapp.com",
  databaseURL: "https://salkhad-smart-default-rtdb.firebaseio.com",
  projectId: "salkhad-smart",
  storageBucket: "salkhad-smart.firebasestorage.app",
  messagingSenderId: "957694990781",
  appId: "1:957694990781:web:520f841e89c0f35c7b9ad4"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage((payload) => {
  const title = (payload.notification && payload.notification.title) || (payload.data && payload.data.title) || 'صلخد الذكي';
  const body = (payload.notification && payload.notification.body) || (payload.data && payload.data.body) || 'لديك تنبيه جديد من صلخد الذكي';
  self.registration.showNotification(title, {
    body,
    icon: '/icon-192.png',
    badge: '/icon-192.png',
    dir: 'rtl',
    lang: 'ar',
    vibrate: [200, 100, 200],
    tag: 'salkhad-fcm-' + Date.now()
  });
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
    for (const c of list) { if (c.url.includes('salkhad-smart') && 'focus' in c) return c.focus(); }
    if (clients.openWindow) return clients.openWindow('/');
  }));
});
