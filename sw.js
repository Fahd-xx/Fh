const CACHE_NAME = "shashati-v1.41.0";
const POSTER_CACHE = "shashati-posters-v1";
const CORE_ASSETS = ["./", "./index.html", "./style.css", "./app.js", "./manifest.json", "./icon-192.png", "./icon-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((c) => c.addAll(CORE_ASSETS).catch(() => {}))
  );
  // Intentionally wait for SKIP_WAITING message so #shUpdateBanner appears reliably
});

self.addEventListener("message", (e) => {
  if (e.data && e.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) =>
      Promise.all(ks.filter((k) => k !== CACHE_NAME && k !== POSTER_CACHE).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const req = e.request;
  const url = new URL(req.url);
  const isSameOrigin = url.origin === self.location.origin;
  const isHtml = req.mode === "navigate" || (req.headers.get("accept") || "").includes("text/html");
  const isCodeAsset = isSameOrigin && /\.(css|js|json)$/i.test(url.pathname);

  // Network-First for HTML navigations so users get latest release immediately
  if (isHtml) {
    e.respondWith(
      fetch(req, { cache: "no-cache" }).then((res) => {
        if (res && res.ok) {
          const cloneIdx = res.clone();
          const cloneRoot = res.clone();
          caches.open(CACHE_NAME).then((c) => {
            c.put("./index.html", cloneIdx);
            c.put("./", cloneRoot);
          }).catch(() => {});
        }
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true }).then((m) => m || caches.match("./index.html"))
      )
    );
    return;
  }

  // Exact ?v= aware handling for same-origin CSS/JS/JSON assets:
  // - If exact versioned URL is already cached -> serve fast & revalidate in background
  // - If new ?v= URL is NOT cached yet -> fetch fresh immediately (no stale old code!)
  // - Fallback to ignoreSearch cached copy ONLY when offline
  if (isCodeAsset) {
    e.respondWith(
      caches.match(req).then((exactCached) => {
        const fetchOpts = url.search ? { cache: "no-cache" } : undefined;
        const net = fetch(req, fetchOpts).then((res) => {
          if (res && res.ok) {
            const cloneReq = res.clone();
            const cloneBase = res.clone();
            const baseKey = url.pathname.replace(/^\/+/, "./");
            caches.open(CACHE_NAME).then((c) => {
              c.put(req, cloneReq);
              if (baseKey && baseKey !== "./") c.put(baseKey, cloneBase);
            }).catch(() => {});
          }
          return res;
        }).catch(() =>
          exactCached || caches.match(req, { ignoreSearch: true })
        );
        return exactCached || net;
      })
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