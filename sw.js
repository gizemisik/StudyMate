const ONBELLEK = "studymate-v1";

self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((anahtarlar) => Promise.all(
        anahtarlar.filter((anahtar) => anahtar !== ONBELLEK).map((anahtar) => caches.delete(anahtar))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const istek = event.request;
  if (istek.method !== "GET") return;

  const url = new URL(istek.url);
  const statikDosya = url.pathname.includes("/_expo/static/");
  if (statikDosya) {
    event.respondWith(
      caches.match(istek).then((onbellekli) => onbellekli || fetch(istek).then((cevap) => {
        if (cevap.ok) {
          const kopya = cevap.clone();
          caches.open(ONBELLEK).then((onbellek) => onbellek.put(istek, kopya));
        }
        return cevap;
      }))
    );
    return;
  }

  if (istek.mode === "navigate") {
    event.respondWith(
      fetch(istek).catch(() => caches.match("/studymate/index.html").then((cevap) => cevap || caches.match(istek)))
    );
  }
});