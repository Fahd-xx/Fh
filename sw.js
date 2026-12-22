const CACHE_NAME = "shashati-v1.21.0";
const POSTER_CACHE = "shashati-posters-v1";
const CORE_ASSETS = ["./", "./index.html", "./style.css", "./app.js", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE_ASSETS).catch(() => {})));
  self.skipWaiting();
});

self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) =>
      Promise.all(ks.filter((k) => k !== CACHE_NAME && k !== POSTER_CACHE).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const req = e.request;
  const url = new URL(req.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isHtml = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");
  const isCodeAsset = isSameOrigin && /\.(css|js|json)$/i.test(url.pathname);

  if (isHtml || isCodeAsset) {
    e.respondWith(
      fetch(req, { cache: "no-store" }).then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          const cloneBare = isCodeAsset ? res.clone() : null;
          caches.open(CACHE_NAME).then((c) => {
            c.put(req, clone);
            if (cloneBare) c.put(url.pathname.replace(/^\/+/, "./"), cloneBare);
          });
        }
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true }).then((m) => m || (isHtml ? caches.match("./index.html") : undefined))
      )
    );
    return;
  }

  if (req.destination === "image") {
    e.respondWith(
      caches.open(POSTER_CACHE).then((pCache) =>
        pCache.match(req).then((cached) => {
          if (cached) return cached;
          return fetch(req).then((res) => {
            if (res && (res.ok || res.type === "opaque")) {
              pCache.put(req, res.clone());
            }
            return res;
          }).catch(() => cached || caches.match(req));
        })
      )
    );
    return;
  }

  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then((cached) => {
      const net = fetch(req).then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(req, clone));
        }
        return res;
      }).catch(() => cached);
      return cached || net;
    })
  );
});