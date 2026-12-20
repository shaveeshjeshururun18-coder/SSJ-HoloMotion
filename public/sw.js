/* SSJ HoloMotion Studio — Offline Shell & Static Asset Service Worker */
const CACHE_NAME = 'ssj-holomotion-v1';
const APP_SHELL = [
  '/',
  '/manifest.json',
  '/assets/latency-monitor-chart.bundle.js',
  '/assets/creator-shorts-lab.bundle.js',
  '/assets/icons/pwa-192x192.png',
  '/assets/icons/pwa-512x512.png',
  '/assets/icons/apple-touch-icon.png',
  '/assets/logo-256x256-transparent.png',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.allSettled(APP_SHELL.map((url) => cache.add(url)))
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);

  // Never cache API calls, MJPEG video feeds, or WebSocket endpoints
  if (
    url.pathname.startsWith('/api/') ||
    url.pathname.startsWith('/ws/') ||
    url.pathname === '/video_feed' ||
    url.pathname.startsWith('/mjpeg')
  ) {
    return;
  }

  // Only cache same-origin requests cleanly
  if (url.origin !== self.location.origin) {
    return;
  }

  // HTML navigation: Network-first with offline cached shell fallback
  if (request.mode === 'navigate' || request.headers.get('accept')?.includes('text/html')) {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/', copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => caches.match('/'))
    );
    return;
  }

  // Static bundles, modules, icons, manifest: Stale-While-Revalidate
  event.respondWith(
    caches.match(request).then((cached) => {
      const networkFetch = fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
