import { useCallback, useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Alert, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import * as Device from "expo-device";
import { ApiError } from "@/lib/api";
import { endpoints } from "@/lib/endpoints";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme-context";
import { klicPodporovan, smazKlic, verejnyKlicZarizeni, vytvorKlic } from "@/lib/ukony/klic";
import { fontSize, radius, spacing, type Colors } from "@/constants/theme";

type Stav = { nacteno: boolean; verejny: string | null; serverId: string | null };

/** Kód chyby API: server ho posílá buď v `code`, nebo v `error.code`. */
function kodChyby(e: unknown): string | undefined {
  if (!(e instanceof ApiError)) return undefined;
  const b = e.body as { code?: string; error?: { code?: string } | string } | null;
  if (b && typeof b === "object") {
    if (typeof b.code === "string") return b.code;
    if (b.error && typeof b.error === "object" && typeof b.error.code === "string") return b.error.code;
  }
  return undefined;
}

export function KlicZarizeniKarta() {
  const { t } = useI18n();
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const podporovan = klicPodporovan();
  const [stav, setStav] = useState<Stav>({ nacteno: false, verejny: null, serverId: null });
  const [busy, setBusy] = useState(false);
  const [zprava, setZprava] = useState<{ text: string; chyba: boolean } | null>(null);

  const nacti = useCallback(async () => {
    try {
      const verejny = await verejnyKlicZarizeni();
      let serverId: string | null = null;
      if (verejny) {
        try {
          serverId = (await endpoints.klice()).data.find((k) => k.podpisovyKlic === verejny)?.id ?? null;
        } catch { /* bez sítě: klíč bereme jako neaktivní na serveru */ }
      }
      setStav({ nacteno: true, verejny, serverId });
    } catch {
      setStav({ nacteno: true, verejny: null, serverId: null });
    }
  }, []);
  useEffect(() => { if (podporovan) void nacti(); }, [podporovan, nacti]);

  if (!podporovan) return null;

  async function vytvor() {
    if (busy) return;
    setBusy(true);
    setZprava(null);
    try {
      const k = await vytvorKlic(t("ukony", "klicVyzva"));
      try {
        const { data } = await endpoints.klicRegistruj({
          nazev: Device.deviceName ?? Device.modelName ?? "Telefon",
          platform: Platform.OS,
          podpisovyKlic: k.podpisovyKlic,
          sifrovaciKlic: k.sifrovaciKlic,
        });
        setZprava({ text: t("ukony", data.aktivni ? "klicHotovo" : "klicCeka"), chyba: false });
      } catch (e) {
        await smazKlic().catch(() => undefined);
        const mfa = kodChyby(e) === "MFA_VYZADOVANA";
        setZprava({ text: mfa ? t("ukony", "klicMfa") : t("auth", "errGeneric"), chyba: true });
      }
    } catch {
      // zrušená biometrie nebo chyba úložiště: případný napůl uložený klíč nezůstane
      await smazKlic().catch(() => undefined);
      setZprava({ text: t("auth", "errGeneric"), chyba: true });
    } finally {
      setBusy(false);
      await nacti();
    }
  }

  function odeber() {
    Alert.alert(t("ukony", "klicOdebrat"), t("ukony", "klicOdebratDotaz"), [
      { text: t("settings", "cancel"), style: "cancel" },
      {
        text: t("ukony", "klicOdebrat"),
        style: "destructive",
        onPress: () => void provedOdebrani(),
      },
    ]);
  }

  async function provedOdebrani() {
    setBusy(true);
    setZprava(null);
    try {
      if (stav.serverId) await endpoints.klicOdvolej(stav.serverId);
      await smazKlic();
      setZprava({ text: t("ukony", "klicOdebran"), chyba: false });
    } catch {
      setZprava({ text: t("auth", "errGeneric"), chyba: true });
    } finally {
      setBusy(false);
      await nacti();
    }
  }

  return (
    <View style={styles.box}>
      <Text style={styles.title}>{t("ukony", "klicTitulek")}</Text>
      {!stav.nacteno ? (
        <ActivityIndicator color={colors.textSubtle} style={styles.spinner} />
      ) : stav.verejny ? (
        <>
          <Text style={styles.subtitle}>{t("ukony", stav.serverId ? "klicHotovo" : "klicCeka")}</Text>
          <Pressable onPress={odeber} disabled={busy} hitSlop={8} style={styles.linkWrap}>
            <Text style={styles.link}>{t("ukony", "klicOdebrat")}</Text>
          </Pressable>
        </>
      ) : (
        <>
          <Text style={styles.subtitle}>{t("ukony", "klicPopis")}</Text>
          <Pressable
            onPress={() => void vytvor()}
            disabled={busy}
            style={({ pressed }) => [styles.btn, busy && styles.disabled, pressed && styles.pressed]}
            accessibilityRole="button"
          >
            {busy ? <ActivityIndicator color={colors.accentForeground} /> : <Text style={styles.btnText}>{t("ukony", "klicVytvorit")}</Text>}
          </Pressable>
        </>
      )}
      {zprava && <Text style={[styles.zprava, zprava.chyba ? styles.chyba : styles.ok]}>{zprava.text}</Text>}
    </View>
  );
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    box: {
      marginTop: spacing.xxl,
      backgroundColor: colors.card,
      borderRadius: radius.lg,
      borderWidth: 1,
      borderColor: colors.border,
      padding: spacing.lg,
    },
    title: { fontSize: fontSize.base, fontWeight: "600", color: colors.text },
    subtitle: { fontSize: fontSize.sm, color: colors.textSubtle, marginTop: spacing.xs, lineHeight: 18 },
    spinner: { marginTop: spacing.md, alignSelf: "flex-start" },
    btn: {
      marginTop: spacing.md,
      backgroundColor: colors.accent,
      borderRadius: radius.md,
      paddingVertical: spacing.sm + 2,
      paddingHorizontal: spacing.lg,
      alignSelf: "flex-start",
    },
    btnText: { color: colors.accentForeground, fontSize: fontSize.sm, fontWeight: "600" },
    disabled: { opacity: 0.4 },
    pressed: { backgroundColor: colors.accentHover },
    linkWrap: { marginTop: spacing.md, alignSelf: "flex-start" },
    link: { color: colors.danger, fontSize: fontSize.sm, fontWeight: "600" },
    zprava: { fontSize: fontSize.sm, marginTop: spacing.md, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.sm },
    chyba: { color: colors.danger, backgroundColor: colors.dangerBg },
    ok: { color: colors.success, backgroundColor: colors.successBg },
  });
