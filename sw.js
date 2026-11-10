
const PREFIX = 'paddle-quest-shell:' + self.registration.scope + ':';
const CACHE = PREFIX + '6f84964e9acb20dc';
const FILES = ["assets/index-CgOYZi_l.js","assets/index-ts4CQL3B.css","icon-192.png","icon-512.png","icon.svg","index.html","manifest.webmanifest"];
const base = self.registration.scope;
const urls = FILES.map(path => new URL(path, base).href);
self.addEventListener('install', event => event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(urls)).then(() => self.skipWaiting())));
self.addEventListener('activate', event => event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim())));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(base)) return;
  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(() => caches.open(CACHE).then(cache => cache.match(new URL('index.html', base)))));
  } else if (urls.includes(request.url)) {
    event.respondWith(caches.open(CACHE).then(async cache => (await cache.match(request, { ignoreVary: true })) || fetch(request)));
  }
});
