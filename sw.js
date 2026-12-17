// Basit service worker: açılan dosyaları önbelleğe alır,
// internet yokken önbellekteki kopyayı verir.
const ONBELLEK = "uygulama-v1";

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(
    fetch(e.request)
      .then((cevap) => {
        const kopya = cevap.clone();
        caches.open(ONBELLEK).then((c) => c.put(e.request, kopya));
        return cevap;
      })
      .catch(() => caches.match(e.request).then((c) => c || caches.match("./")))
  );
});