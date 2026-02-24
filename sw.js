const CACHE_NAME = 'mut-gung-v2';
const urlsToCache = ['/', '/index.html', '/css/style.css', '/js/main.js', '/images/logo.png'];

self.addEventListener('install', event => {
    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache)));
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(caches.keys().then(names => Promise.all(names.map(n => n !== CACHE_NAME ? caches.delete(n) : null))));
    self.clients.claim();
});

self.addEventListener('fetch', event => {
    event.respondWith(fetch(event.request).then(res => {
        const clone = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(event.request, clone));
        return res;
    }).catch(() => caches.match(event.request)));
});
Đã gửi
Viết cho
