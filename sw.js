// TeleTexas service worker — task 9.
// Cache-first strategy: serve from cache immediately, then fetch a fresh copy
// in the background and update the cache for the next visit.
// The version string must change whenever the bundle changes; the build script
// stamps it with the catalogue's extracted_at date.

const CACHE = "teletexas-__VERSION__";
const FILES = [
  "./",
  "./index.html",
  "./style.css",
  "./favicon.svg",
  "./app.js",
  "./grid.js",
  "./pages.js",
  "./i18n.js",
  "./catalogue.gen.js",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  // Only handle same-origin GET requests.
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return;

  e.respondWith(
    caches.open(CACHE).then(async (cache) => {
      const cached = await cache.match(e.request);
      const fetchPromise = fetch(e.request).then((fresh) => {
        if (fresh && fresh.ok) cache.put(e.request, fresh.clone());
        return fresh;
      }).catch(() => null);
      return cached ?? await fetchPromise;
    })
  );
});
