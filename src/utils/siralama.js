const turPuanlari = { sinav: 0, odev: 1, calisma: 2 };

export function gorevleriSirala(gorevler) {
  return [...gorevler].sort((a, b) => {
    const tarihFarki = new Date(a.tarih).getTime() - new Date(b.tarih).getTime();
    if (tarihFarki !== 0) return tarihFarki;
    return (turPuanlari[a.tur] ?? 3) - (turPuanlari[b.tur] ?? 3);
  });
}

export function acilUcGorev(gorevler) {
  return gorevleriSirala(gorevler.filter((gorev) => !gorev.tamamlandi)).slice(0, 3);
}
