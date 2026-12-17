import { memo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";
import { isoDanMetin, tarihDurumu } from "../utils/date";

function GorevKarti({ gorev, ders, onPress }) {
  const durum = tarihDurumu(gorev.tarih);
  return (
    <Pressable style={[styles.kart, gorev.tamamlandi && styles.tamam]} onPress={onPress}>
      <View style={styles.satir}>
        <Text style={styles.baslik}>{gorev.baslik}</Text>
        {gorev.tamamlandi ? <Text style={styles.tamamEtiket}>Tamamlandı</Text> : null}
      </View>
      <Text style={styles.meta}>{ders?.ad || "Ders bulunamadı"} · {gorev.tur}</Text>
      <Text style={[styles.tarih, durum === "Gecikmiş" && styles.gecikmis]}>
        {isoDanMetin(gorev.tarih)} · {durum}
      </Text>
    </Pressable>
  );
}

export default memo(GorevKarti);

const styles = StyleSheet.create({
  kart: { backgroundColor: colors.surface, borderColor: colors.border, borderRadius: 12, borderWidth: 1, marginBottom: 10, padding: 14 },
  tamam: { opacity: 0.65 },
  satir: { alignItems: "center", flexDirection: "row", justifyContent: "space-between" },
  baslik: { color: colors.text, flex: 1, fontSize: 16, fontWeight: "700" },
  tamamEtiket: { color: colors.success, fontSize: 12, fontWeight: "700" },
  meta: { color: colors.muted, marginTop: 6, textTransform: "capitalize" },
  tarih: { color: colors.primary, marginTop: 5 },
  gecikmis: { color: colors.danger },
});
