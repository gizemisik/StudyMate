import { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AppContext = createContext(null);
const DEPO_ANAHTARI = "studymate-veri";

export function AppProvider({ children }) {
  const [dersler, setDersler] = useState([]);
  const [gorevler, setGorevler] = useState([]);
  const [yukleniyor, setYukleniyor] = useState(true);
  const [hata, setHata] = useState("");

  useEffect(() => {
    AsyncStorage.getItem(DEPO_ANAHTARI)
      .then((deger) => {
        if (deger) {
          const veri = JSON.parse(deger);
          setDersler(veri.dersler || []);
          setGorevler(veri.gorevler || []);
        }
      })
      .catch(() => setHata("Veriler okunamadı. Lütfen uygulamayı yeniden açın."))
      .finally(() => setYukleniyor(false));
  }, []);

  useEffect(() => {
    if (yukleniyor) return;
    const kayitZamani = setTimeout(() => {
      AsyncStorage.setItem(DEPO_ANAHTARI, JSON.stringify({ dersler, gorevler }))
        .catch(() => setHata("Değişiklikler kaydedilemedi."));
    }, 250);
    return () => clearTimeout(kayitZamani);
  }, [dersler, gorevler, yukleniyor]);

  const deger = useMemo(() => ({
    dersler, setDersler, gorevler, setGorevler, yukleniyor, hata, setHata,
  }), [dersler, gorevler, yukleniyor, hata]);

  return <AppContext.Provider value={deger}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp AppProvider içinde kullanılmalıdır.");
  return context;
}
