export function gunBaslangici(deger) {
  const tarih = deger instanceof Date ? new Date(deger) : new Date(deger);
  return new Date(tarih.getFullYear(), tarih.getMonth(), tarih.getDate());
}

export function bugunMetni() {
  const tarih = new Date();
  const yil = tarih.getFullYear();
  const ay = String(tarih.getMonth() + 1).padStart(2, "0");
  const gun = String(tarih.getDate()).padStart(2, "0");
  return `${yil}-${ay}-${gun}`;
}

export function gunFarki(tarihMetni, referansMetni = bugunMetni()) {
  const hedef = gunBaslangici(tarihMetni);
  const referans = gunBaslangici(referansMetni);
  return Math.round((hedef.getTime() - referans.getTime()) / 86400000);
}

export function tarihDurumu(tarihMetni) {
  const fark = gunFarki(tarihMetni);
  if (fark < 0) return "Gecikmiş";
  if (fark === 0) return "Bugün";
  return "Yaklaşan";
}

export function tarihiDogruMu(metin) {
  const eslesme = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(metin);
  if (!eslesme) return false;
  const [, gun, ay, yil] = eslesme;
  const tarih = new Date(Number(yil), Number(ay) - 1, Number(gun));
  return tarih.getFullYear() === Number(yil)
    && tarih.getMonth() === Number(ay) - 1
    && tarih.getDate() === Number(gun);
}

export function metindenISO(metin) {
  const [, gun, ay, yil] = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(metin) || [];
  return gun ? `${yil}-${ay}-${gun}` : "";
}

export function isoDanMetin(iso) {
  const [yil, ay, gun] = (iso || "").split("-");
  return yil && ay && gun ? `${gun}.${ay}.${yil}` : "";
}
