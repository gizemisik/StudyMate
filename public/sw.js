const ONBELLEK = "studymate-v3";

function scopeUrl(dosya) {
  return new URL(dosya, self.registration.scope).href;
}

function htmlNitelikleriniCoz(metin) {
  return metin
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const onbellek = await caches.open(ONBELLEK);
    const rootUrl = self.registration.scope;
    const indexUrl = scopeUrl("index.html");
    let indexCevap = await fetch(rootUrl, { cache: "reload" });
    if (!indexCevap.ok) indexCevap = await fetch(indexUrl, { cache: "reload" });
    if (!indexCevap.ok) throw new Error("Offline kabuğu indirilemedi.");

    await onbellek.put(rootUrl, indexCevap.clone());
    await onbellek.put(indexUrl, indexCevap.clone());
    const html = await indexCevap.clone().text();
    const dosyaUrlListesi = [];
    const kaynakDeseni = /(?:src|href)="([^"]+)"/g;
    let eslesme;
    while ((eslesme = kaynakDeseni.exec(html))) {
      const nitelik = htmlNitelikleriniCoz(eslesme[1]);
      if (!nitelik || nitelik.startsWith("#") || nitelik.startsWith("data:")
        || nitelik.startsWith("http://") || nitelik.startsWith("https://")) continue;
      dosyaUrlListesi.push(new URL(nitelik, indexUrl).href);
    }

    // Expo development bundle'ları entry.bundle gibi uzantısız olabilir.
    for (const scriptEslesme of html.matchAll(/<script[^>]+src=["']([^"']+)["']/gi)) {
      dosyaUrlListesi.push(new URL(htmlNitelikleriniCoz(scriptEslesme[1]), indexUrl).href);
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
        return await onbellek.match(istek)
          || await onbellek.match(self.registration.scope)
          || await onbellek.match(scopeUrl("index.html"))
          || Response.error();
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