---
name: studymate-project
description: StudyMate (üniversite ders, ödev ve sınav takip uygulaması) final projesinin kararlarını, kapsamını, klasör yapısını ve kodlama kurallarını içerir. StudyMate, Web Tabanlı Programlama (BIL3103) final projesi, Expo Router ekranları, görev/ders Context'i, AsyncStorage, "bugün ne çalışmalıyım" sıralaması, sınav geri sayımı, ders silme kuralı, GitHub Pages yayını, proje günlüğü veya YZ kullanım beyanı geçen HER istekte bu skill'i kullan; kullanıcı açıkça "skill" demese bile, bu projede kod yazarken, hata ayıklarken, prompt hazırlarken veya belge üretirken önce bu dosyayı oku.
---

# StudyMate proje rehberi

Bu skill, bireysel final projesi için alınmış kararları tek yerde tutar. Kod yazarken bu kararlara uy; çelişen bir istek gelirse kullanıcıya sor, kararı sessizce değiştirme.

## Bağlam

- Ders: Web Tabanlı Programlama (BIL3103), 2026–2027 Güz. Bireysel proje, 100 puan.
- Teslim: canlı uygulama (GitHub Pages), herkese açık GitHub deposu, ana Drive klasörü. Sunum 15. haftada: 5 dk canlı demo, 2 dk kod turu, 3 dk soru.
- Öğrenci, teslim ettiği HER satırı sunumda açıklayabilmeli ("bu satır ne yapıyor, silersek ne olur?"). Bu yüzden kodu sade, kısa ve yorumlu yaz; gereksiz soyutlama, süs kütüphanesi ve akıllıca ama anlaşılmaz çözümlerden kaçın.
- Garantici yaklaşım: yarım kalan özellikten çok az ama hatasız çalışan özellik tercih edilir. Kapsamı kendiliğinden büyütme.

## Uygulama

Ad: StudyMate. Üniversite öğrencisi derslerini, bu derslere bağlı ödev/sınav/çalışma görevlerini takip eder; yaklaşan teslimleri, sınav geri sayımını ve "bugün ne çalışmalıyım?" listesini görür.

Teknoloji: React Native, Expo, Expo Router. Veri: AsyncStorage. Uygulama geneli veri: Context API (seçmeli teknik özellik). Web'de de çalışmalı.

### Ekranlar

| Ekran | Yol | Açıklama |
|---|---|---|
| Ana Sayfa (sekme) | `src/app/(tabs)/index.js` | En acil 3 görev, Gecikmiş/Bugün/Yaklaşan grupları, sınav geri sayımı, ders filtresi |
| Derslerim (sekme) | `src/app/(tabs)/dersler.js` | Ders ekleme, düzenleme, silme |
| Görev Ekle (stack) | `src/app/gorev-ekle.js` | Başlık, ders, tür, tarih, isteğe bağlı açıklama |
| Görev Detayı | `src/app/gorev/[id].js` | Görüntüleme, düzenleme, tamamlandı işaretleme, silme |

### Veri modeli

- Görev: `id`, `baslik`, `dersId`, `tur` (`"sinav" | "odev" | "calisma"`), `tarih` (ISO string), `aciklama` (isteğe bağlı), `tamamlandi` (boolean).
- Ders: `id`, `ad`.
- Tarihi ISO string olarak sakla. Kullanıcıdan `GG.AA.YYYY` formatında `TextInput` ile al ve doğrula (tarih seçici paketi web'de çalışmaz, kullanma).

## Temel özellikler (5, mutlaka çalışmalı)

1. Görev yönetimi: ekle, düzenle, sil, tamamlandı işaretle.
2. Ders yönetimi: ekle, düzenle, sil.
3. Tarihe göre sıralama ve ders adına göre filtreleme.
4. Sınav geri sayımı: "Sınava 6 gün kaldı"; 3 günden az kaldıysa kırmızı.
5. "Bugün ne çalışmalıyım?": en acil 3 görev.

Zaman kalırsa (bu sırayla): karanlık mod, `Animated` ile ders ilerleme çubuğu, başlığa göre arama.

## Kesinleşmiş iş kuralları

### "Bugün ne çalışmalıyım?" sıralaması

1. `filter`: yalnızca `tamamlandi === false` olanlar. Tamamlananlar listeye hiç girmez.
2. `sort`: önce tarihe göre (gecikmiş en başta, sonra bugün, sonra yaklaşanlar en yakından uzağa). Tarihleri eşitse tür puanına göre: `{ sinav: 0, odev: 1, calisma: 2 }`.
3. `slice(0, 3)`.

Tür, tarihin önüne geçmez: 30 gün sonraki sınav, yarın teslim edilecek ödevin önüne geçemez. Bu kuralı değiştirme.

### Durumlar

- Gecikmiş: tarih bugünden önce ve tamamlanmamış. Bugün: tarih bugün. Yaklaşan: tarih ileride.
- Tarih karşılaştırmalarında saat bilgisini at: bugünü ve görev tarihini 00:00'a çekip karşılaştır. Gün farkını tek bir yardımcı fonksiyonda hesapla (`utils/`).

### Ders silme

Derse bağlı en az bir görev varsa (tamamlananlar dahil) silme ENGELLENİR. Ekranda: "Bu derse bağlı N görev var. Önce görevleri düzenleyin veya silin." Sebep: yanlışlıkla veri kaybını önlemek. Bu kararı günlüğe yaz.

## Teknik kurallar (yönerge gereksinimleri)

- Expo Router ile en az üç ekran, sekme + stack, parametreyle detay ekranı (`/gorev/[id]`).
- Tekrar eden parçalar `src/components/` altında, veriyi props ile alır.
- Kontrollü form (`useState`); boş başlık, ders seçilmemesi ve geçersiz tarih için ekranda görünen hata mesajı.
- `FlatList` ile liste. Güncellemelerde `map`, `filter`, `find` kullan; `push` ile state'i değiştirme.
- Boş liste, yükleniyor ve hata durumları için kullanıcıya ne olduğunu söyleyen mesaj. Boş ekran yönlendirici olsun ("Henüz görev yok, ilk görevini ekle"); filtre sonucu boşken de ayrı mesaj.
- Detay ekranında AsyncStorage okuması bitmeden "bulunamadı" gösterme: önce `yukleniyor`, sonra bulunamadı. Sayfa yenilenince boş sayfa çıkmamalı.
- Tutarlı `StyleSheet`; renkler yalnızca `src/constants/colors.js` içindeki `colors` nesnesinden gelir, bileşenlerde sabit renk yazma (karanlık mod için).
- Yalnızca ikon olan butonlarda `accessibilityLabel`.
- Dar ve geniş ekranda okunabilir düzen.
- `.env` yok, gizli anahtar yok. Cihaz özelliği (kamera, konum) kullanma.

## Klasör yapısı

```
src/
  app/
    _layout.tsx          (kök Stack + AppProvider; .tsx kalır)
    (tabs)/
      _layout.js         (sekmeler)
      index.js           (Ana Sayfa)
      dersler.js         (Derslerim)
    gorev-ekle.js
    gorev/[id].js
  components/            (GorevKarti, DersKarti, BosEkran vb.)
  context/AppContext.js  (ders+görev durumu, AsyncStorage okuma/yazma)
  constants/colors.js
  utils/                 (tarih ve sıralama yardımcıları)
```

### Dosya türü kuralı

Şablon TypeScript geldi ama proje JavaScript ile yazılır. `_layout.tsx` uzantısı DEĞİŞMEZ ve içinde `interface`, `type`, `enum` veya tür tanımı OLMAZ; yalnızca JSX ve normal JavaScript. Yeni dosyalar `.js`. `tsconfig.json`'a dokunma.

## Yayın

- Depo adı: `studymate` (küçük harf, tire). `app.json` → `"experiments": { "baseUrl": "/studymate" }`.
- `package.json`: `"predeploy": "expo export -p web"`, `"deploy": "gh-pages --nojekyll -d dist"`; yayın `npm run deploy`.
- Yayından sonra çıkış yapılmış tarayıcıda, telefonda ve bilgisayarda aç; detay ekranında yenile. Boş sayfa çıkarsa `app.json` içinde `"web": { "output": "static" }` dene.
- Commit'ler farklı günlere yayılsın, mesajlar anlamlı olsun ("Ders silme engeli eklendi"). Tek seferde yükleme yok.

## Süreç ve belgeler

Drive klasörleri: 00 Proje rehberi, 01 Fikir ve tasarım, 02 Geliştirme günlüğü, 03 Sürümler, 04 Kullanılabilirlik testi, 05 Final.

- Günlük kaydı biçimi: tarih, ne yapıldı, sorun, çözüm, kanıt (ekran görüntüsü veya commit).
- YZ kullanımı: önemli istemleri ve cevapları günlüğe yaz; hangi kodun aynen alındığını, neyin değiştirildiğini ve nedenini belirt. Final klasörüne YZ kullanım beyanı konur.
- Kullanıcı kod ürettirdiğinde, sonunda günlüğe yapıştırılabilecek 2–3 satırlık özet ver (ne üretildi, öğrencinin kontrol etmesi gerekenler).

## Çalışma biçimi

- Aşama sırası: iskelet (boş ekranlar + gezinme) → çalışan sürüm (temel özelliklerin yarısı) → tüm temel özellikler → kullanılabilirlik testi bulgularına göre iyileştirme → README, video, yayın.
- İskelet aşamasında gerçek veri mantığı, AsyncStorage, form, FlatList yazma.
- Her kod teslimi sonrasında kullanıcıya şu kontrolü hatırlat: `npx expo start`, `w` ile web'de dene; detay ekranında yenile; boş liste ve hatalı form durumunu dene.
- Teslim kontrol listesi: canlı bağlantı çıkış yapılmışken açılıyor, README tam (canlı bağlantı, 3–4 ekran görüntüsü, teknolojiler, kurulum adımları, video bağlantısı), `.env` depoda değil, Drive'da altı klasör dolu, Ukey'e üç bağlantı yüklendi.

## Copilot agent için prompt yazarken

Kullanıcı VS Code Copilot agent'a verilecek prompt isterse: bağlamı (mevcut klasör yapısı), yapılacakları, yapılmayacakları (kapsam dışı özellikler), dosya türü kuralını, her dosyaya Türkçe açıklama yorumu ve çıktı özeti isteğini ekle. Prompt'u tek kod bloğunda ver. Agent'ın paket kurmasına izin verme, gerekirse önce sormasını söyle.
