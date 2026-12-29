const CACHE_NAME = 'agrovielle-v1';
     const ASSETS = ['./', './index.html', './watermarked_img_16714421912758380412.jpg'];

     self.addEventListener('install', (e) => {
       e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
     });

     self.addEventListener('fetch', (e) => {
       e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
     });