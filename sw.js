const CACHE_NAME = 'quote-editor-v1';
// 這裡列出所有需要快取以便離線使用的檔案
const urlsToCache = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png'
];

// 安裝 Service Worker 並快取檔案
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        return cache.addAll(urlsToCache);
      })
  );
});

// 攔截網路請求，如果在快取裡有找到就直接回傳（離線可用）
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // 快取有命中，回傳快取
        if (response) {
          return response;
        }
        // 快取沒命中，透過網路去抓
        return fetch(event.request);
      })
  );
});