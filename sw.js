/* Tiệm Cảm Xúc — resilient offline shell + runtime font cache + safe updates (v13). */
const SHELL_CACHE = 'tiem-cam-xuc-shell-v13';
const RUNTIME_CACHE = 'tiem-cam-xuc-runtime-v13';
const FONT_CACHE = 'tiem-cam-xuc-fonts-v1';
const CACHE_PREFIX = 'tiem-cam-xuc-';

const CORE_SHELL = [
  './',
  './index.html',
  './offline.html',
  './manifest.webmanifest',
];

const OPTIONAL_SHELL = [
  './assets/social-preview.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-512-maskable.png',
];

const SHELL_URL_SET = new Set(
  [...CORE_SHELL, ...OPTIONAL_SHELL].map((path) => new URL(path, self.location.href).href)
);

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await Promise.all(
      CORE_SHELL.map(async (asset) => {
        const response = await fetch(asset, { cache: 'no-cache' });
        if (!response || !response.ok) throw new Error(`Failed to cache ${asset}`);
        await cache.put(asset, response);
      })
    );
    await Promise.allSettled(
      OPTIONAL_SHELL.map(async (asset) => {
        const response = await fetch(asset, { cache: 'no-cache' });
        if (response && response.ok) await cache.put(asset, response);
      })
    );
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keep = new Set([SHELL_CACHE, RUNTIME_CACHE, FONT_CACHE]);
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((key) => key.startsWith(CACHE_PREFIX) && !keep.has(key))
        .map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

async function cacheSuccessfulResponse(cacheName, request, response) {
  if (response && (response.ok || response.type === 'opaque')) {
    try {
      const cache = await caches.open(cacheName);
      await cache.put(request, response.clone());
    } catch (error) {
      // Cache write errors must not fail an otherwise successful response.
    }
  }
  return response;
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isGoogleFont = url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com';

  if (isGoogleFont) {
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
  if (url.pathname.endsWith('/sw.js')) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok && !url.pathname.endsWith('/offline.html')) {
          try {
            const cache = await caches.open(SHELL_CACHE);
            await cache.put('./index.html', response.clone());
          } catch (cacheError) {}
        }
        return response;
      } catch (error) {
        const cachedPage = await caches.match('./index.html', { cacheName: SHELL_CACHE });
        if (cachedPage) return cachedPage;
        return (await caches.match('./offline.html', { cacheName: SHELL_CACHE })) || Response.error();
      }
    })());
    return;
  }

  // Keep shell assets in SHELL_CACHE so background refreshes actually replace older copies.
  const targetCache = SHELL_URL_SET.has(url.href) ? SHELL_CACHE : RUNTIME_CACHE;
  const refresh = fetch(request).then((response) =>
    response && response.ok ? cacheSuccessfulResponse(targetCache, request, response) : response
  );
  event.waitUntil(refresh.then(() => undefined).catch(() => undefined));
  event.respondWith((async () => {
    const cached = await caches.match(request, { cacheName: targetCache });
    if (cached) return cached;
    try { return await refresh; }
    catch (error) { return Response.error(); }
  })());
});
