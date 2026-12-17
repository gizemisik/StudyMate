import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { useApp } from "../context/AppContext";
import { colors } from "../constants/colors";
import { metindenISO, tarihiDogruMu } from "../utils/date";

export default function GorevEkle() {
  const { dersler, setGorevler } = useApp();
  const [baslik, setBaslik] = useState("");
  const [dersId, setDersId] = useState("");
  const [tur, setTur] = useState("odev");
  const [tarih, setTarih] = useState("");
  const [aciklama, setAciklama] = useState("");
  const [hata, setHata] = useState("");

  const kaydet = () => {
    if (!baslik.trim()) return setHata("Görev başlığı boş bırakılamaz.");
    if (!dersId) return setHata("Bir ders seçmelisiniz.");
    if (!tarihiDogruMu(tarih)) return setHata("Tarih GG.AA.YYYY formatında ve geçerli olmalıdır.");
    setGorevler((onceki) => [...onceki, {
      id: Date.now().toString(),
      baslik: baslik.trim(),
      dersId,
      tur,
      tarih: metindenISO(tarih),
      aciklama: aciklama.trim(),
      tamamlandi: false,
    }]);
    router.back();
  };

  return (
    <ScrollView style={styles.sayfa} contentContainerStyle={styles.icerik}>
      <Text style={styles.etiket}>Başlık</Text>
      <TextInput style={styles.input} value={baslik} onChangeText={setBaslik} placeholder="Görev başlığı" />

      <Text style={styles.etiket}>Ders</Text>
      {dersler.length ? dersler.map((ders) => (
        <Pressable
          key={ders.id}
          accessibilityRole="button"
          style={[styles.secim, dersId === ders.id && styles.secili]}
          onPress={() => setDersId(ders.id)}
        >
          <Text style={[styles.secimMetni, dersId === ders.id && styles.seciliMetni]}>{ders.ad}</Text>
        </Pressable>
      )) : <Text style={styles.uyari}>Önce Derslerim sekmesinden ders ekleyin.</Text>}

      <Text style={styles.etiket}>Tür</Text>
      <View style={styles.turSatiri}>
        {[
          ["sinav", "Sınav"],
          ["odev", "Ödev"],
          ["calisma", "Çalışma"],
        ].map(([deger, metin]) => (
          <Pressable
            key={deger}
            accessibilityRole="button"
            style={[styles.tur, tur === deger && styles.secili]}
            onPress={() => setTur(deger)}
          >
            <Text style={[styles.secimMetni, tur === deger && styles.seciliMetni]}>{metin}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.etiket}>Tarih (GG.AA.YYYY)</Text>
      <TextInput style={styles.input} value={tarih} onChangeText={setTarih} placeholder="25.12.2026" />
      <Text style={styles.etiket}>Açıklama (isteğe bağlı)</Text>
      <TextInput style={[styles.input, styles.aciklama]} value={aciklama} onChangeText={setAciklama} multiline />
      {hata ? <Text style={styles.hata}>{hata}</Text> : null}
      <Pressable accessibilityRole="button" style={styles.kaydet} onPress={kaydet}>
        <Text style={styles.kaydetMetni}>Kaydet</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  sayfa: { backgroundColor: colors.background },
  icerik: { padding: 16, paddingBottom: 32 },
  etiket: { color: colors.text, fontWeight: "700", marginBottom: 7, marginTop: 12 },
  input: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 8, borderWidth: 1, color: colors.text, paddingHorizontal: 12, paddingVertical: 10 },
  aciklama: { minHeight: 90, textAlignVertical: "top" },
  secim: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 8, borderWidth: 1, marginBottom: 6, padding: 11 },
  secili: { backgroundColor: colors.primarySoft, borderColor: colors.primary },
  secimMetni: { color: colors.text },
  seciliMetni: { color: colors.primary, fontWeight: "700" },
  turSatiri: { flexDirection: "row", gap: 8 },
  tur: { alignItems: "center", borderColor: colors.border, borderRadius: 8, borderWidth: 1, flex: 1, paddingVertical: 10 },
  uyari: { color: colors.warning },
  hata: { color: colors.danger, marginTop: 12 },
  kaydet: { alignItems: "center", backgroundColor: colors.primary, borderRadius: 9, marginTop: 18, paddingVertical: 13 },
  kaydetMetni: { color: colors.surface, fontWeight: "700" },
});
