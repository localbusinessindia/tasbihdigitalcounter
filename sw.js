const CACHE_NAME = 'tasbih-digital-counter-v31';
const PRECACHE_URLS = ["/library-search.js", "/install.js", "/experience.css", "/tasbih-counts-33-99-100", "/subhanallahi-wa-bihamdihi", "/tasbih-counter-offline", "/dhikr-in-ramadan", "/tasbih-on-fingers", "/", "/content.css", "/voice-guide.js", "/routines.js", "/names.js", "/start-counter.js", "/audio/manifest.json", "/digital-tasbih-beginner-guide", "/digital-vs-physical-tasbih", "/daily-dhikr-habit", "/add-tasbih-to-home-screen", "/counter.js", "/i18n.js", "/consent.js", "/ar", "/ur", "/id", "/tr", "/dhikr-list", "/guides", "/manifest.webmanifest", "/icon.svg", "/icon-192.png", "/icon-512.png", "/icon-maskable-512.png", "/og-default.png", "/404.html", "/astaghfirullah", "/subhanallah", "/dhikr-after-salah", "/tasbih-before-sleep", "/morning-evening-adhkar", "/99-names-of-allah", "/99-names-of-allah.pdf", "/what-is-tasbih", "/islamic-dates", "/about", "/contact", "/privacy-policy", "/disclaimer", "/sitemap.xml", '/alhamdulillah',
  '/allahu-akbar',
  '/la-ilaha-illallah',
  '/salawat-durood',
];
// The counter shell is essential. Individual educational assets are optional.
const CORE = ['/', '/experience.css', '/content.css', '/counter.js', '/i18n.js', '/routines.js', '/voice-guide.js', '/start-counter.js', '/consent.js', '/library-search.js', '/install.js', '/manifest.webmanifest', '/icon-192.png', '/icon-512.png'];
const OPTIONAL = PRECACHE_URLS.filter(url => !CORE.includes(url));
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(CORE);
    await Promise.allSettled(OPTIONAL.map(url => cache.add(url)));
    // Let an existing tab finish its current session before the new worker takes over.
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('tasbih-digital-counter-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
async function remember(cache, key, response) {
  if (response.ok && !response.redirected) {
    try { await cache.put(key, response.clone()); } catch (_) { /* storage quota must not break the page */ }
  }
  return response;
}
const offlinePage = () => new Response('<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Offline | Tasbih Digital Counter</title><main><h1>You are offline</h1><p>This page is not saved on this device. You can still open the cached counter, or reconnect to load this page.</p><p><a href="/">Open the counter</a></p></main></html>', {status:503,headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || request.headers.has('range')) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE_NAME);
      // Counter query parameters are read from location.search by the cached HTML.
      // Avoid creating a separate cache entry for every combination of goals or routines.
      const key = PRECACHE_URLS.includes(url.pathname) ? url.pathname : request;
      try {
        const response = await fetch(request);
        if (response.status < 500) return await remember(cache, key, response);
        return await cache.match(key) || response;
      } catch (_) {
        return await cache.match(key) || offlinePage();
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(request);
    if (cached) return cached;
    return await remember(cache, request, await fetch(request));
  })());
});
