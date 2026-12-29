// Guarda o app no aparelho para abrir sem internet.
// Responde com a cópia guardada e busca a versão nova por trás: ela aparece na próxima abertura.
const CACHE = 'fiado-app';
const FILES = ['./', 'manifest.webmanifest', 'asap.woff2', 'passion-one.woff2', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? new URL('./', self.registration.scope).href : url.origin + url.pathname;
  const fresh = fetch(key, { cache: 'no-cache' }).then(async r => {
    if (r.ok && !r.redirected) await (await caches.open(CACHE)).put(key, r.clone());
    return r;
  });
  e.waitUntil(fresh.catch(() => {}));
  e.respondWith(caches.open(CACHE).then(c => c.match(key)).then(hit => hit || fresh));
});
