import { Stack } from "expo-router";
import { AppProvider } from "../context/AppContext";

export default function RootLayout() {
  return (
    <AppProvider>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="gorev-ekle" options={{ title: "Görev Ekle" }} />
        <Stack.Screen name="gorev/[id]" options={{ title: "Görev Detayı" }} />
      </Stack>
    </AppProvider>
  );
}
