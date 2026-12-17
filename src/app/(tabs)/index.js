import { useMemo } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { router } from "expo-router";
import GorevKarti from "../../components/GorevKarti";
import BosEkran from "../../components/BosEkran";
import { useApp } from "../../context/AppContext";
import { colors } from "../../constants/colors";
import { acilUcGorev, gorevleriSirala } from "../../utils/siralama";
import { bugunMetni, gunFarki, tarihDurumu } from "../../utils/date";

export default function AnaSayfa() {
  const { dersler, gorevler, yukleniyor, hata } = useApp();
  const hesaplananVeriler = useMemo(() => {
    const tamamlanmamis = gorevler.filter((gorev) => !gorev.tamamlandi);
    const dersMap = new Map(dersler.map((ders) => [ders.id, ders]));
    const gecikmis = gorevleriSirala(tamamlanmamis.filter((gorev) => tarihDurumu(gorev.tarih) === "Gecikmiş"));
    const bugunku = gorevleriSirala(tamamlanmamis.filter((gorev) => tarihDurumu(gorev.tarih) === "Bugün"));
    const yaklasan = gorevleriSirala(tamamlanmamis.filter((gorev) => tarihDurumu(gorev.tarih) === "Yaklaşan"));
    const yakinSinavlar = gorevler
      .filter((gorev) => gorev.tur === "sinav" && !gorev.tamamlandi && gorev.tarih >= bugunMetni())
      .sort((a, b) => a.tarih.localeCompare(b.tarih));

    return {
      acil: acilUcGorev(gorevler),
      dersMap,
      gecikmis,
      bugunku,
      yaklasan,
      yakinSinav: yakinSinavlar[0] || null,
    };
  }, [dersler, gorevler]);

  const { acil, dersMap, gecikmis, bugunku, yaklasan, yakinSinav } = hesaplananVeriler;
  const dersBul = (dersId) => dersMap.get(dersId);

  if (yukleniyor) return <BosEkran baslik="Yükleniyor" mesaj="Veriler okunuyor." />;

  const sinavGun = yakinSinav ? gunFarki(yakinSinav.tarih) : null;

  return (
    <ScrollView style={styles.sayfa} contentContainerStyle={styles.icerik}>
      {hata ? <Text style={styles.hata}>{hata}</Text> : null}
      <View style={styles.kart}>
        <Text style={styles.baslik}>Bugün ne çalışmalıyım?</Text>
        {acil.length ? acil.map((gorev) => (
          <GorevKarti
            key={gorev.id}
            gorev={gorev}
            ders={dersBul(gorev.dersId)}
            onPress={() => router.push(`/gorev/${gorev.id}`)}
          />
        )) : <Text style={styles.bosMetin}>Şu an acil çalışmanız gereken görev yok.</Text>}
      </View>

      <View style={styles.kart}>
        <Text style={styles.baslik}>Sınav geri sayımı</Text>
        {yakinSinav ? (
          <Text style={[styles.sayac, sinavGun !== null && sinavGun < 3 ? styles.kirmizi : null]}>
            {yakinSinav.baslik}: {sinavGun === 0 ? "bugün" : `${sinavGun} gün kaldı`}
          </Text>
        ) : <Text style={styles.bosMetin}>Yaklaşan sınav yok.</Text>}
      </View>

      <Pressable accessibilityRole="button" style={styles.ekleButonu} onPress={() => router.push("/gorev-ekle")}>
        <Text style={styles.ekleMetni}>+ Görev Ekle</Text>
      </Pressable>

      {[
        ["Gecikmiş", gecikmis],
        ["Bugün", bugunku],
        ["Yaklaşan", yaklasan],
      ].map(([baslik, liste]) => (
        <View style={styles.kart} key={baslik}>
          <Text style={styles.baslik}>{baslik} ({liste.length})</Text>
          {liste.length ? (
            liste.map((item) => (
                <GorevKarti
                  key={item.id}
                  gorev={item}
                  ders={dersBul(item.dersId)}
                  onPress={() => router.push(`/gorev/${item.id}`)}
                />
            ))
          ) : <Text style={styles.bosMetin}>Bu grupta görev yok.</Text>}
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sayfa: { backgroundColor: colors.background },
  icerik: { padding: 16, paddingBottom: 32 },
  kart: { backgroundColor: colors.surface, borderRadius: 14, marginBottom: 14, padding: 14 },
  baslik: { color: colors.text, fontSize: 18, fontWeight: "700", marginBottom: 12 },
  bosMetin: { color: colors.muted },
  hata: { color: colors.danger, marginBottom: 12 },
  sayac: { color: colors.primary, fontSize: 17, fontWeight: "700" },
  kirmizi: { color: colors.danger },
  ekleButonu: { alignItems: "center", backgroundColor: colors.primary, borderRadius: 10, marginBottom: 14, paddingVertical: 13 },
  ekleMetni: { color: colors.surface, fontWeight: "700" },
});
