/**
 * Potvrzení úkonu klíčem zařízení (podání nabídky, zpětvzetí, přidání dalšího telefonu).
 * Otevře ji push `type: "ukon"` i kontrola čekajících úkonů po návratu do aplikace.
 *
 * Co uživatel vidí, to podepisuje: digest se počítá TADY z položek na obrazovce a s digestem ze serveru
 * se jen porovná. Když nesouhlasí, úkon potvrdit nejde.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { endpoints, type UkonKPotvrzeni } from "@/lib/endpoints";
import { useAuth } from "@/lib/auth-context";
import { useI18n } from "@/lib/i18n";
import { bcp47 } from "@/lib/i18n/translations";
import { useTheme } from "@/lib/theme-context";
import { kanonickyTvar, spoctiDigest } from "@/lib/ukony/kanon";
import { klicPodporovan, potvrd, verejnyKlicZarizeni } from "@/lib/ukony/klic";
import { fontSize, radius, spacing, type Colors } from "@/constants/theme";

export default function PotvrzeniUkonu() {
  const { t, locale } = useI18n();
  const { colors } = useTheme();
  const { user } = useAuth();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const router = useRouter();
  const [ukony, setUkony] = useState<UkonKPotvrzeni[] | null>(null);
  const [zprava, setZprava] = useState<string | null>(null);
  const [busy, setBusy] = useState<string | null>(null);

  const nacti = useCallback(async () => {
    try { setUkony((await endpoints.ukony()).data); } catch { setUkony([]); }
  }, []);
  useEffect(() => { void nacti(); }, [nacti]);

  const digestZObrazovky = useCallback((u: UkonKPotvrzeni) =>
    spoctiDigest(kanonickyTvar({ druh: u.druh, id: u.id, userId: user?.id ?? "", nonce: u.nonce, expiresAt: u.expiresAt, hash: u.hash, polozky: u.polozky })), [user?.id]);

  async function schval(u: UkonKPotvrzeni) {
    setBusy(u.id);
    setZprava(null);
    try {
      if (!klicPodporovan()) { setZprava(t("ukony", "nepodporovano")); return; }
      const digest = digestZObrazovky(u);
      if (digest !== u.digest) { setZprava(t("ukony", "nesedi")); return; }
      const podpisovyKlic = await verejnyKlicZarizeni();
      if (!podpisovyKlic) { setZprava(t("ukony", "bezKlice")); return; }
      const heslo = u.hesla?.[podpisovyKlic] ?? null;
      // Heslo pro toto zařízení chybí (telefon přibyl až po uložení hesla): uložit heslo na webu znovu.
      if (u.prijemceKlic && !heslo) { setZprava(t("ukony", "bezKlice")); return; }
      const p = await potvrd(u.titul, digest, u.prijemceKlic && heslo
        ? { obalka: heslo.obalka, kontext: heslo.kontext, prijemceKlic: u.prijemceKlic, ukonId: u.id } : undefined);
      if (!p) { setZprava(t("ukony", "bezKlice")); return; }
      const { data } = await endpoints.ukonRozhodni(u.id, { akce: "schvalit", podpisovyKlic, podpis: p.podpis, obalka: p.obalka });
      setZprava({ schvaleno: t("ukony", "schvaleno"), zamitnuto: t("ukony", "zamitnuto"), vyprselo: t("ukony", "vyprselo"), neplatny_podpis: t("ukony", "neplatnyPodpis"), neplatny: t("ukony", "vyprselo") }[data.vysledek]);
      await nacti();
    } catch {
      // zrušená biometrie nebo síť: úkon dál čeká
      setZprava(t("auth", "errGeneric"));
    } finally { setBusy(null); }
  }

  async function zamitni(u: UkonKPotvrzeni) {
    setBusy(u.id);
    try {
      await endpoints.ukonRozhodni(u.id, { akce: "zamitnout" });
      setZprava(t("ukony", "zamitnuto"));
      await nacti();
    } catch { setZprava(t("auth", "errGeneric")); } finally { setBusy(null); }
  }

  const zavrit = () => (router.canGoBack() ? router.back() : router.replace("/(tabs)"));

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.titulek}>{t("ukony", "titulek")}</Text>
        {zprava && <Text style={styles.zprava}>{zprava}</Text>}
        {ukony == null ? <ActivityIndicator /> : ukony.length === 0 ? (
          <Text style={styles.muted}>{t("ukony", "zadny")}</Text>
        ) : ukony.map((u) => (
          <View key={u.id} style={styles.karta}>
            <Text style={styles.nazev}>{u.titul}</Text>
            {u.polozky.map((p, i) => <Text key={i} style={styles.polozka}>{p}</Text>)}
            <Text style={styles.muted}>
              {t("ukony", "plati", { cas: new Date(u.expiresAt).toLocaleTimeString(bcp47(locale), { hour: "2-digit", minute: "2-digit" }) })}
            </Text>
            <Pressable disabled={busy === u.id} onPress={() => void schval(u)}
              style={({ pressed }) => [styles.potvrdit, (pressed || busy === u.id) && styles.pressed]} accessibilityRole="button">
              {busy === u.id ? <ActivityIndicator color={colors.accentForeground} /> : <Text style={styles.potvrditText}>{t("ukony", "potvrdit")}</Text>}
            </Pressable>
            <Pressable disabled={busy === u.id} onPress={() => void zamitni(u)} style={styles.zamitnout} hitSlop={8}>
              <Text style={styles.zamitnoutText}>{t("ukony", "zamitnout")}</Text>
            </Pressable>
          </View>
        ))}
        <Pressable onPress={zavrit} style={styles.zavrit} hitSlop={8}>
          <Text style={styles.link}>OK</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.bg },
    scroll: { padding: spacing.xl, flexGrow: 1, justifyContent: "center" },
    titulek: { color: colors.text, fontSize: fontSize.xl, fontWeight: "700", textAlign: "center", marginBottom: spacing.lg },
    zprava: { color: colors.text, fontSize: fontSize.base, textAlign: "center", marginBottom: spacing.lg, fontWeight: "600" },
    nazev: { color: colors.text, fontSize: fontSize.lg, fontWeight: "700", marginBottom: spacing.md },
    polozka: { color: colors.text, fontSize: fontSize.base, marginBottom: spacing.xs },
    muted: { color: colors.textMuted, fontSize: fontSize.sm, marginTop: spacing.sm },
    karta: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.lg },
    potvrdit: { backgroundColor: colors.accent, borderRadius: radius.lg, paddingVertical: spacing.md, alignItems: "center", marginTop: spacing.lg },
    potvrditText: { color: colors.accentForeground, fontSize: fontSize.base, fontWeight: "700" },
    pressed: { opacity: 0.8 },
    zamitnout: { alignItems: "center", marginTop: spacing.lg },
    zamitnoutText: { color: colors.danger, fontSize: fontSize.base, fontWeight: "600" },
    zavrit: { alignItems: "center", marginTop: spacing.lg },
    link: { color: colors.link, fontSize: fontSize.base, fontWeight: "600" },
  });
