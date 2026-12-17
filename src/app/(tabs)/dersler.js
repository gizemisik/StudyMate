import { useState } from "react";
import { FlatList, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import BosEkran from "../../components/BosEkran";
import { useApp } from "../../context/AppContext";
import { colors } from "../../constants/colors";

export default function DerslerEkrani() {
  const { dersler, setDersler, gorevler, yukleniyor } = useApp();
  const [ad, setAd] = useState("");
  const [duzenlenenId, setDuzenlenenId] = useState(null);
  const [hata, setHata] = useState("");

  const kaydet = () => {
    const temizAd = ad.trim();
    if (!temizAd) {
      setHata("Ders adı boş bırakılamaz.");
      return;
    }
    if (duzenlenenId) {
      setDersler((onceki) => onceki.map((ders) => ders.id === duzenlenenId ? { ...ders, ad: temizAd } : ders));
    } else {
      setDersler((onceki) => [...onceki, { id: Date.now().toString(), ad: temizAd }]);
    }
    setAd("");
    setDuzenlenenId(null);
    setHata("");
  };

  const sil = (ders) => {
    const bagliSayisi = gorevler.filter((gorev) => gorev.dersId === ders.id).length;
    if (bagliSayisi > 0) {
      setHata(`Bu derse bağlı ${bagliSayisi} görev var. Önce görevleri düzenleyin veya silin.`);
      return;
    }
    setDersler((onceki) => onceki.filter((item) => item.id !== ders.id));
  };

  if (yukleniyor) return <BosEkran baslik="Yükleniyor" mesaj="Dersler okunuyor." />;

  return (
    <View style={styles.sayfa}>
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          value={ad}
          onChangeText={setAd}
          placeholder="Ders adı"
          accessibilityLabel="Ders adı"
        />
        {hata ? <Text style={styles.hata}>{hata}</Text> : null}
        <Pressable accessibilityRole="button" style={styles.buton} onPress={kaydet}>
          <Text style={styles.butonMetni}>{duzenlenenId ? "Dersi Güncelle" : "Ders Ekle"}</Text>
        </Pressable>
      </View>
      {dersler.length ? (
        <FlatList
          contentContainerStyle={styles.liste}
          data={dersler}
          keyExtractor={(ders) => ders.id}
          renderItem={({ item }) => (
            <View style={styles.ders}>
              <Text style={styles.dersAdi}>{item.ad}</Text>
              <View style={styles.islemler}>
                <Pressable accessibilityRole="button" onPress={() => { setDuzenlenenId(item.id); setAd(item.ad); }}>
                  <Text style={styles.duzenle}>Düzenle</Text>
                </Pressable>
                <Pressable accessibilityRole="button" onPress={() => sil(item)}>
                  <Text style={styles.sil}>Sil</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      ) : <BosEkran baslik="Henüz ders yok" mesaj="İlk dersini yukarıdan ekle." />}
    </View>
  );
}

const styles = StyleSheet.create({
  sayfa: { backgroundColor: colors.background, flex: 1, padding: 16 },
  form: { backgroundColor: colors.surface, borderRadius: 12, padding: 12 },
  input: { borderColor: colors.border, borderRadius: 8, borderWidth: 1, color: colors.text, paddingHorizontal: 12, paddingVertical: 10 },
  hata: { color: colors.danger, marginTop: 8 },
  buton: { alignItems: "center", backgroundColor: colors.primary, borderRadius: 8, marginTop: 10, paddingVertical: 11 },
  butonMetni: { color: colors.surface, fontWeight: "700" },
  liste: { paddingVertical: 14 },
  ders: { alignItems: "center", backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 10, borderWidth: 1, flexDirection: "row", justifyContent: "space-between", marginBottom: 8, padding: 14 },
  dersAdi: { color: colors.text, flex: 1, fontWeight: "700" },
  islemler: { flexDirection: "row", gap: 14 },
  duzenle: { color: colors.primary, fontWeight: "700" },
  sil: { color: colors.danger, fontWeight: "700" },
});
