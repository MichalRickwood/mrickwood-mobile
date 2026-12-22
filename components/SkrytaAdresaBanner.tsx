import { useMemo, useState } from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { endpoints } from "@/lib/endpoints";
import { ApiError } from "@/lib/api";
import { reportClientError } from "@/lib/tracker";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme-context";
import { fontSize, radius, spacing, type Colors } from "@/constants/theme";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Výzva účtům se skrytou adresou Apple (@privaterelay.appleid.com), ať zadají
 * běžný e-mail: na skryté adresy se od nás vrací každý e-mail (V-2026-10950).
 * Web má totéž v /onboarding/email. Přeskočení si pamatuje server, výzva
 * nic neblokuje (App Store nemá rád vynucený e-mail u přihlášení přes Apple).
 */
export default function SkrytaAdresaBanner() {
  const { t } = useI18n();
  const { colors } = useTheme();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const qc = useQueryClient();
  const stav = useQuery({
    queryKey: ["relay-email"],
    queryFn: endpoints.getRelayEmail,
    staleTime: 60 * 60_000,
  });
  const [email, setEmail] = useState("");
  const [uklada, setUklada] = useState(false);
  const [chyba, setChyba] = useState<string | null>(null);
  const [odeslanoNa, setOdeslanoNa] = useState<string | null>(null);
  const [skryto, setSkryto] = useState(false);

  if (odeslanoNa) {
    return (
      <View style={styles.box}>
        <Text style={styles.body}>{t("matches", "relaySent", { email: odeslanoNa })}</Text>
      </View>
    );
  }
  if (skryto || !stav.data?.zeptatSe) return null;

  const platny = EMAIL_RE.test(email.trim());

  async function ulozit() {
    if (!platny || uklada) return;
    setUklada(true);
    setChyba(null);
    try {
      const r = await endpoints.setRelayEmail(email.trim());
      setOdeslanoNa(r.email);
      void qc.invalidateQueries({ queryKey: ["profile-v2"] });
      void qc.invalidateQueries({ queryKey: ["relay-email"] });
    } catch (e) {
      const obsazena = e instanceof ApiError && e.status === 409;
      setChyba(t("matches", obsazena ? "relayTaken" : "relaySaveFailed"));
      if (!obsazena) reportClientError("relay-email.save", e);
    } finally {
      setUklada(false);
    }
  }

  function preskocit() {
    setSkryto(true);
    endpoints
      .skipRelayEmail()
      .then(() => qc.invalidateQueries({ queryKey: ["relay-email"] }))
      .catch((e) => reportClientError("relay-email.skip", e));
  }

  return (
    <View style={styles.box}>
      <Text style={styles.title}>{t("matches", "relayTitle")}</Text>
      <Text style={styles.body}>{t("matches", "relayBody")}</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        onSubmitEditing={ulozit}
        placeholder={t("matches", "relayPlaceholder")}
        accessibilityLabel={t("matches", "relayTitle")}
        placeholderTextColor={colors.textSubtle}
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        textContentType="emailAddress"
        returnKeyType="done"
        editable={!uklada}
        style={styles.input}
      />
      <Text style={styles.hint}>{t("matches", "relayHint")}</Text>
      {chyba ? <Text style={styles.error}>{chyba}</Text> : null}
      <View style={styles.row}>
        <Pressable
          onPress={ulozit}
          disabled={!platny || uklada}
          style={({ pressed }) => [styles.cta, (pressed || !platny || uklada) && { opacity: 0.5 }]}
        >
          {uklada ? (
            <ActivityIndicator size="small" color={colors.accentForeground} />
          ) : (
            <Text style={styles.ctaText}>{t("matches", "relaySave")}</Text>
          )}
        </Pressable>
        <Pressable onPress={preskocit} disabled={uklada} hitSlop={8}>
          <Text style={styles.skip}>{t("matches", "relaySkip")}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    box: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.md,
      padding: spacing.md,
      marginBottom: spacing.md,
      gap: spacing.sm,
    },
    title: { color: colors.text, fontSize: fontSize.base, fontWeight: "700" },
    body: { color: colors.textSubtle, fontSize: fontSize.sm, lineHeight: 20 },
    input: {
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      color: colors.text,
      backgroundColor: colors.bg,
      fontSize: fontSize.base,
    },
    hint: { color: colors.textSubtle, fontSize: fontSize.xs, lineHeight: 16 },
    error: { color: colors.danger, fontSize: fontSize.sm },
    row: { flexDirection: "row", alignItems: "center", gap: spacing.lg },
    cta: {
      backgroundColor: colors.accent,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
    },
    ctaText: { color: colors.accentForeground, fontSize: fontSize.sm, fontWeight: "700" },
    skip: { color: colors.textSubtle, fontSize: fontSize.sm, textDecorationLine: "underline" },
  });
