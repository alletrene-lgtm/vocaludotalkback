r'''// Incrémenter ce numéro de version à CHAQUE déploiement pour forcer
// le rafraîchissement du cache (même pattern que les autres apps Vocal).
const CACHE_NAME = "pasapas-v23";

const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-512-maskable.png",
  "./images/img-01.jpg",
  "./images/img-02.jpg",
  "./images/img-03.jpg",
  "./images/img-04.jpg",
  "./images/img-05.jpg",
  "./images/img-06.jpg",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() => cached);
    })
  );
});
'''

with open("index.html", "w", encoding="utf-8") as f:
    f.write(index_html)

with open("sw.js", "w", encoding="utf-8") as f:
    f.write(sw_js)

print("OK:", sorted(f for f in os.listdir(".") if f in ("index.html", "sw.js")))

