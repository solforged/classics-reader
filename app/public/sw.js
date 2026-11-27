// Lightweight offline-first Service Worker for the Classics Reader shell.
// Caches shell assets (HTML/JS/CSS/WASM/fonts) and falls back to cached catalog.json when offline.
// Binary SQLite packs (.db / .db.zst) bypass HTTP caching because they are stored persistently in OPFS.
const CACHE_NAME = "classics-reader-shell-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Let binary pack downloads stream straight from network without filling CacheStorage.
  if (url.pathname.endsWith(".db") || url.pathname.endsWith(".db.zst")) return;

  // Network-first for catalog.json and navigation HTML so updates land cleanly while staying offline-capable.
  if (url.pathname.endsWith("catalog.json") || req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() => caches.match(req).then((hit) => hit ?? caches.match("./"))),
    );
    return;
  }

  // Stale-while-revalidate for static shell assets (JS chunks, CSS, sqlite3.wasm, fonts).
  event.respondWith(
    caches.match(req).then((cached) => {
      const fresh = fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => cached);
      return cached ?? fresh;
    }),
  );
});
