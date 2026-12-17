import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { router, useLocalSearchParams } from "expo-router";
import BosEkran from "../../components/BosEkran";
import { useApp } from "../../context/AppContext";
import { colors } from "../../constants/colors";
import { isoDanMetin, metindenISO, tarihiDogruMu } from "../../utils/date";

export default function GorevDetay() {
  const { id } = useLocalSearchParams();
  const { dersler, gorevler, setGorevler, yukleniyor } = useApp();
  const gorev = gorevler.find((item) => item.id === id);
  const [duzenleme, setDuzenleme] = useState(false);
  const [baslik, setBaslik] = useState("");
  const [tarih, setTarih] = useState("");
  const [hata, setHata] = useState("");

  if (yukleniyor) return <BosEkran baslik="Yükleniyor" mesaj="Görev bilgileri okunuyor." />;
  if (!gorev) return <BosEkran baslik="Görev bulunamadı" mesaj="Bu görev silinmiş olabilir." />;

  const ac = () => {
    setBaslik(gorev.baslik);
    setTarih(isoDanMetin(gorev.tarih));
    setDuzenleme(true);
  };

  const kaydet = () => {
    if (!baslik.trim()) return setHata("Başlık boş olamaz.");
    if (!tarihiDogruMu(tarih)) return setHata("Tarih GG.AA.YYYY formatında olmalıdır.");
    setGorevler((onceki) => onceki.map((item) => item.id === gorev.id ? { ...item, baslik: baslik.trim(), tarih: metindenISO(tarih) } : item));
    setDuzenleme(false);
    setHata("");
  };

  const tamamlandiDegistir = () => {
    setGorevler((onceki) => onceki.map((item) => item.id === gorev.id ? { ...item, tamamlandi: !item.tamamlandi } : item));
  };

  const sil = () => {
    setGorevler((onceki) => onceki.filter((item) => item.id !== gorev.id));
    router.back();
  };

  const ders = dersler.find((item) => item.id === gorev.dersId);

  return (
    <ScrollView style={styles.sayfa} contentContainerStyle={styles.icerik}>
      {duzenleme ? (
        <View>
          <Text style={styles.etiket}>Başlık</Text>
          <TextInput style={styles.input} value={baslik} onChangeText={setBaslik} />
          <Text style={styles.etiket}>Tarih (GG.AA.YYYY)</Text>
          <TextInput style={styles.input} value={tarih} onChangeText={setTarih} />
          {hata ? <Text style={styles.hata}>{hata}</Text> : null}
          <Pressable accessibilityRole="button" style={styles.anaButon} onPress={kaydet}>
            <Text style={styles.anaMetin}>Değişiklikleri Kaydet</Text>
          </Pressable>
        </View>
      ) : (
        <View>
          <Text style={styles.baslik}>{gorev.baslik}</Text>
          <Text style={styles.meta}>{ders?.ad || "Ders bulunamadı"} · {gorev.tur}</Text>
          <Text style={styles.meta}>Tarih: {isoDanMetin(gorev.tarih)}</Text>
          {gorev.aciklama ? <Text style={styles.aciklama}>{gorev.aciklama}</Text> : null}
          <Pressable accessibilityRole="button" style={styles.anaButon} onPress={tamamlandiDegistir}>
            <Text style={styles.anaMetin}>{gorev.tamamlandi ? "Tamamlanmadı Yap" : "Tamamlandı İşaretle"}</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={styles.ikincil} onPress={ac}>
            <Text style={styles.ikincilMetin}>Düzenle</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={styles.sil} onPress={sil}>
            <Text style={styles.silMetin}>Görevi Sil</Text>
          </Pressable>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sayfa: { backgroundColor: colors.background },
  icerik: { padding: 16 },
  baslik: { color: colors.text, fontSize: 24, fontWeight: "800" },
  meta: { color: colors.muted, marginTop: 8 },
  aciklama: { color: colors.text, marginTop: 16 },
  etiket: { color: colors.text, fontWeight: "700", marginBottom: 7, marginTop: 12 },
  input: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 8, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 10 },
  hata: { color: colors.danger, marginTop: 10 },
  anaButon: { alignItems: "center", backgroundColor: colors.primary, borderRadius: 9, marginTop: 20, paddingVertical: 13 },
  anaMetin: { color: colors.surface, fontWeight: "700" },
  ikincil: { alignItems: "center", borderColor: colors.primary, borderRadius: 9, borderWidth: 1, marginTop: 10, paddingVertical: 12 },
  ikincilMetin: { color: colors.primary, fontWeight: "700" },
  sil: { alignItems: "center", marginTop: 18, paddingVertical: 10 },
  silMetin: { color: colors.danger, fontWeight: "700" },
});
