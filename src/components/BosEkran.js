import { Pressable, StyleSheet, Text, View } from "react-native";
import { colors } from "../constants/colors";

export default function BosEkran({ baslik, mesaj, butonMetni, onBas }) {
  return (
    <View style={styles.kutu}>
      <Text style={styles.baslik}>{baslik}</Text>
      {mesaj ? <Text style={styles.metin}>{mesaj}</Text> : null}
      {butonMetni ? (
        <Pressable accessibilityRole="button" style={styles.buton} onPress={onBas}>
          <Text style={styles.butonMetni}>{butonMetni}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  kutu: { alignItems: "center", justifyContent: "center", padding: 28 },
  baslik: { color: colors.text, fontSize: 18, fontWeight: "700", textAlign: "center" },
  metin: { color: colors.muted, marginTop: 8, textAlign: "center" },
  buton: { backgroundColor: colors.primary, borderRadius: 10, marginTop: 16, paddingHorizontal: 18, paddingVertical: 12 },
  butonMetni: { color: colors.surface, fontWeight: "700" },
});
