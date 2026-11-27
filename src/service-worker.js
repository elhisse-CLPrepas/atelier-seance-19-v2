/* Construit par Vite : noms de fichiers réels, cache distinct pour chaque périmètre. */
const REVISION = __REVISION__;
const PRECACHE = __PRECACHE__;
const SCOPE = new URL(self.registration.scope);
const PREFIX = 'lnia-s19:' + encodeURIComponent(SCOPE.pathname) + ':';
const CACHE = PREFIX + REVISION;
const absolute = path => new URL(path, SCOPE).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(PRECACHE.map(path => new Request(absolute(path), { cache: 'reload' })))));
  // Une version en attente est activée à la demande du lecteur.
});
self.addEventListener('message', event => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting();
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(n => n.startsWith(PREFIX) && n !== CACHE).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== SCOPE.origin || !url.pathname.startsWith(SCOPE.pathname)) return;
  const relative = url.pathname.slice(SCOPE.pathname.length);
  // Les expériences, le PHP et les requêtes externes ne sont pas mises en cache.
  if (relative.startsWith('data/test-') || relative.endsWith('.php')) return;
  const asset = relative.startsWith('assets/');
  const supported = request.mode === 'navigate' || asset || ['data/data.json', 'manifest.webmanifest'].includes(relative);
  if (!supported) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (asset) {
      const cached = await cache.match(request);
      if (cached) return cached;
    }
    try {
      const response = await fetch(request);
      // Un échec de stockage ne doit jamais remplacer une réponse réseau valide.
      if (response.ok && response.type !== 'opaque') {
        const write = cache.put(request, response.clone()).catch(() => {});
        event.waitUntil(write);
      }
      return response;
    } catch {
      const cached = await cache.match(request);
      if (cached) return cached;
      if (request.mode === 'navigate') return await cache.match(absolute('./offline.html')) || new Response('Hors connexion.', { status: 503 });
      return new Response('Ressource indisponible hors connexion.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    }
  })());
});
