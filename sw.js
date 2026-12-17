const ONBELLEK = "studymate-v1";

function scopeUrl(dosya) {
  return new URL(dosya, self.registration.scope).href;
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const onbellek = await caches.open(ONBELLEK);
    const indexUrl = scopeUrl("index.html");
    const indexCevap = await fetch(indexUrl, { cache: "reload" });
    if (!indexCevap.ok) throw new Error("Offline kabuğu indirilemedi.");

    await onbellek.put(indexUrl, indexCevap.clone());
    const html = await indexCevap.text();
    const dosyaUrlListesi = [];
    const kaynakDeseni = /(?:src|href)="([^"]+\.(?:js|css|png|ico)(?:\?[^"]*)?)"/g;
    let eslesme;
    while ((eslesme = kaynakDeseni.exec(html))) {
      dosyaUrlListesi.push(new URL(eslesme[1], indexUrl).href);
    }

    await Promise.all(dosyaUrlListesi.map(async (dosyaUrl) => {
      try {
        const cevap = await fetch(dosyaUrl);
        if (cevap.ok) await onbellek.put(dosyaUrl, cevap.clone());
      } catch (_) {}
    }));
    await self.skipWaiting();
  })());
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
  if (!url.href.startsWith(self.registration.scope)) return;

  if (istek.mode === "navigate") {
    event.respondWith(
      fetch(istek).catch(async () => {
        const onbellek = await caches.open(ONBELLEK);
        return await onbellek.match(scopeUrl("index.html")) || Response.error();
      })
    );
    return;
  }

  event.respondWith(
    caches.match(istek).then((onbellekli) => onbellekli || fetch(istek).then((cevap) => {
      if (cevap.ok) {
        const kopya = cevap.clone();
        caches.open(ONBELLEK).then((onbellek) => onbellek.put(istek, kopya));
      }
      return cevap;
    }))
  );
});