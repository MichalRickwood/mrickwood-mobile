import { useEffect, useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useI18n } from "@/lib/i18n";
import { endpoints } from "@/lib/endpoints";
import { nastavKDuvodu, useKDuvodu } from "@/lib/use-tender-preference";
import { fontSize, radius, spacing } from "@/constants/theme";

const DUVODY = [
  ["WRONG_INDUSTRY", "industry"],
  ["WRONG_REGION", "region"],
  ["WRONG_SIZE", "size"],
  ["NOT_INTERESTED", "notInterested"],
] as const;

/**
 * Po palci dolů nabídne jedním ťuknutím důvod (stejné čtyři jako web). Zakázka je už
 * vyřazená, důvod je nepovinný: lišta nic neblokuje a po 12 s sama zmizí. Barvy jsou
 * záměrně tmavé v obou vzhledech, lišta leží nad obsahem jako oznámení.
 */
export default function ExcludeReasonBar() {
  const { t } = useI18n();
  const insets = useSafeAreaInsets();
  const kDuvodu = useKDuvodu();
  const [odeslano, setOdeslano] = useState(false);
  const tenderId = kDuvodu?.tenderId ?? null;

  useEffect(() => {
    setOdeslano(false);
  }, [tenderId]);

  useEffect(() => {
    if (tenderId == null) return;
    const cas = setTimeout(() => nastavKDuvodu(null), odeslano ? 1800 : 12000);
    return () => clearTimeout(cas);
  }, [tenderId, odeslano]);

  if (!kDuvodu) return null;

  const vyber = (reason: (typeof DUVODY)[number][0]) => {
    setOdeslano(true);
    void endpoints.setExcludeReason(kDuvodu.tenderId, reason, kDuvodu.filterId).catch(() => undefined);
  };

  return (
    <View pointerEvents="box-none" style={[styles.obal, { bottom: insets.bottom + 72 }]}>
      <View style={styles.lista} accessibilityRole="alert">
        {odeslano ? (
          <Text style={styles.text}>{t("excludeReason", "thanks")}</Text>
        ) : (
          <>
            <View style={styles.hlava}>
              <Text style={styles.text}>{t("excludeReason", "title")}</Text>
              <Pressable
                onPress={() => nastavKDuvodu(null)}
                hitSlop={12}
                accessibilityRole="button"
                accessibilityLabel={t("excludeReason", "close")}
              >
                <Text style={styles.krizek}>×</Text>
              </Pressable>
            </View>
            <View style={styles.volby}>
              {DUVODY.map(([kod, klic]) => (
                <Pressable
                  key={kod}
                  onPress={() => vyber(kod)}
                  accessibilityRole="button"
                  style={({ pressed }) => [styles.volba, pressed && { opacity: 0.6 }]}
                >
                  <Text style={styles.volbaText}>{t("excludeReason", klic)}</Text>
                </Pressable>
              ))}
            </View>
          </>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  obal: { position: "absolute", left: spacing.lg, right: spacing.lg, alignItems: "center" },
  lista: {
    width: "100%",
    maxWidth: 520,
    backgroundColor: "#1C1917",
    borderRadius: radius.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  hlava: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: spacing.md },
  text: { color: "#FFFFFF", fontSize: fontSize.sm, flexShrink: 1 },
  krizek: { color: "rgba(255,255,255,0.7)", fontSize: 22, lineHeight: 24 },
  volby: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
  volba: {
    backgroundColor: "rgba(255,255,255,0.14)",
    borderRadius: radius.sm,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    minHeight: 36,
    justifyContent: "center",
  },
  volbaText: { color: "#FFFFFF", fontSize: fontSize.xs, fontWeight: "600" },
});
