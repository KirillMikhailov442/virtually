const cacheName = config.cachePrefix + config.version;
const documents = new Set(config.documents);
const assets = new Set(config.assets);

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(cacheName).then((cache) => {
      const requests = [...documents, ...assets].map(
        (url) => new Request(url, { cache: "reload", credentials: "omit" })
      );

      return cache.addAll(requests);
    })
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      await Promise.all(
        keys.filter((key) => key.startsWith(config.cachePrefix) && key !== cacheName).map((key) => caches.delete(key))
      );
      await self.clients.claim();
    })
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.origin !== self.location.origin) {
    return;
  }

  if (request.mode === "navigate") {
    const canonical = url.pathname.endsWith("/") ? url.pathname : `${url.pathname}/`;

    if (documents.has(canonical)) {
      event.respondWith(
        fetch(request).catch(async () => (await caches.match(canonical, { cacheName })) ?? Response.error())
      );
    }
  } else if (assets.has(url.pathname)) {
    event.respondWith(caches.match(url.pathname, { cacheName }).then((cached) => cached ?? fetch(request)));
  }
});
