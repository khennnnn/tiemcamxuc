/* Tiệm Cảm Xúc — resilient offline shell + runtime font cache + safe updates. */
const SHELL_CACHE = 'tiem-cam-xuc-shell-v4';
const RUNTIME_CACHE = 'tiem-cam-xuc-runtime-v4';
const FONT_CACHE = 'tiem-cam-xuc-fonts-v1';
const CACHE_PREFIX = 'tiem-cam-xuc-';

const APP_SHELL = [
  './',
  './index.html',
  './offline.html',
  './manifest.webmanifest',
  './assets/social-preview.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-512-maskable.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await cache.addAll(APP_SHELL);
    // Wait for the user to choose when an update should take over the open page.
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = new Set([SHELL_CACHE, RUNTIME_CACHE, FONT_CACHE]);
    const keys = await caches.keys();
    await Promise.all(keys
      .filter((key) => key.startsWith(CACHE_PREFIX) && !keep.has(key))
      .map((key) => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function cacheSuccessfulResponse(cacheName, request, response) {
  if (response && (response.ok || response.type === 'opaque')) {
    try {
      const cache = await caches.open(cacheName);
      await cache.put(request, response.clone());
    } catch (error) {
      // A cache write must never turn a successful font/image response into a failure.
    }
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isGoogleFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';

  // Google Fonts are cached only after a successful online visit. This keeps the
  // install step resilient while allowing repeat visits to render with the same fonts offline.
  if (isGoogleFont) {
    // Register the background refresh synchronously while the fetch event is active.
    const refresh = fetch(request)
      .then((response) => cacheSuccessfulResponse(FONT_CACHE, request, response));
    event.waitUntil(refresh.then(() => undefined).catch(() => undefined));
    event.respondWith((async () => {
      const cached = await caches.match(request, { cacheName: FONT_CACHE });
      if (cached) return cached;
      try { return await refresh; }
      catch (error) { return Response.error(); }
    })());
    return;
  }

  if (url.origin !== self.location.origin) return;

  // Network-first navigation means users receive the newest GitHub Pages build;
  // the installed shell remains available when the network is unavailable.
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          try {
            const cache = await caches.open(SHELL_CACHE);
            await cache.put('./index.html', response.clone());
          } catch (cacheError) {
            // Keep the online navigation working even if device storage is full.
          }
        }
        return response;
      } catch (error) {
        const cachedPage = await caches.match('./index.html');
        if (cachedPage) return cachedPage;
        return (await caches.match('./offline.html')) || Response.error();
      }
    })());
    return;
  }

  // App-shell assets are cache-first with a background refresh. This avoids
  // unnecessary network work while allowing images/manifest to refresh over time.
  const refresh = fetch(request).then(async (response) => {
    if (response && response.ok) {
      const cacheName = request.destination === 'image' ? RUNTIME_CACHE : SHELL_CACHE;
      await cacheSuccessfulResponse(cacheName, request, response);
    }
    return response;
  });
  // Keep refresh work alive even when a cached response is returned immediately.
  event.waitUntil(refresh.then(() => undefined).catch(() => undefined));
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try { return await refresh; }
    catch (error) { return Response.error(); }
  })());
});
