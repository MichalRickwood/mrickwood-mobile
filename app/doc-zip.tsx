import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import * as WebBrowser from "expo-web-browser";
import { useTheme } from "@/lib/theme-context";
import { useI18n } from "@/lib/i18n";
import { API_BASE_URL } from "@/lib/config";
import { getToken } from "@/lib/auth-storage";
import { iconForKind, inferDocKind, openZipEntry } from "@/lib/tender-doc-viewer";
import { fontSize, radius, spacing, type Colors } from "@/constants/theme";

type ZipEntry = { i: number; name: string; size: number | null; ext: string | null };

/** Obsah ZIP přílohy (Václav 1. 12. 2026: „vyřešit zip soubory, abych si to otevřel
 *  a rovnou si prohlédl ty soubory"). Server ZIP stáhne z portálu, vrátí seznam
 *  souborů a jednotlivé soubory otevírá stejnými náhledy jako běžné přílohy.
 *  `entry` = cesta k vnořenému ZIPu uvnitř nadřazeného. */
export default function DocZipScreen() {
  const { url, name, entry } = useLocalSearchParams<{ url: string; name?: string; entry?: string }>();
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useI18n();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const [entries, setEntries] = useState<ZipEntry[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [opening, setOpening] = useState<number | null>(null);

  useEffect(() => {
    if (!url) return;
    let cancelled = false;
    (async () => {
      try {
        const token = await getToken();
        const res = await fetch(
          `${API_BASE_URL}/api/v2/leads/documents/preview?url=${encodeURIComponent(url)}&kind=zipindex${entry ? `&entry=${encodeURIComponent(entry)}` : ""}`,
          { headers: token ? { Authorization: `Bearer ${token}` } : {} },
        );
        const j = (await res.json().catch(() => null)) as { entries?: ZipEntry[] } | null;
        if (cancelled) return;
        if (res.ok && j?.entries) setEntries(j.entries);
        else setError(res.ok ? t("feedback", "docPreviewTimeout") : `HTTP ${res.status}`);
      } catch {
        if (!cancelled) setError(t("feedback", "docPreviewTimeout"));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [url, entry, t]);

  async function open(e: ZipEntry) {
    if (!url || opening != null) return;
    setOpening(e.i);
    try {
      await openZipEntry({ url, entry: entry ? `${entry}/${e.i}` : String(e.i), name: e.name, ext: e.ext }, router);
    } catch {
      Alert.alert(t("feedback", "docPreviewErrorTitle"), t("feedback", "docPreviewTimeout"));
    } finally {
      setOpening(null);
    }
  }

  const header = (
    <Stack.Screen
      options={{
        title: name ?? t("feedback", "docPreviewTitle"),
        headerShown: true,
        headerBackTitle: t("settings", "back"),
        headerStyle: { backgroundColor: colors.bg },
        headerTintColor: colors.text,
        headerTitleStyle: { fontSize: fontSize.sm, fontWeight: "600" },
      }}
    />
  );

  if (!url) {
    return (
      <SafeAreaView style={styles.safe}>
        {header}
        <View style={styles.center}>
          <Text style={styles.errText}>{t("feedback", "docPreviewMissingUrl")}</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={["bottom"]}>
      {header}
      {error ? (
        <View style={styles.center}>
          <Text style={styles.errTitle}>{t("feedback", "docPreviewErrorTitle")}</Text>
          <Text style={styles.errText}>{error}</Text>
          <Pressable onPress={() => WebBrowser.openBrowserAsync(url)} style={styles.btn}>
            <Text style={styles.btnText}>{t("feedback", "docPreviewOpenOriginal")}</Text>
          </Pressable>
        </View>
      ) : !entries ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color={colors.textSubtle} />
          <Text style={styles.loadingText}>{t("feedback", "docZipLoading")}</Text>
        </View>
      ) : entries.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.errText}>{t("feedback", "docZipEmpty")}</Text>
        </View>
      ) : (
        <FlatList
          data={entries}
          keyExtractor={(e) => String(e.i)}
          contentContainerStyle={styles.list}
          renderItem={({ item }) => {
            const kind = inferDocKind({ name: item.name, url: "", fileType: item.ext, fileSizeBytes: item.size });
            const slozka = item.name.includes("/") ? item.name.slice(0, item.name.lastIndexOf("/")) : null;
            const meta = [item.ext?.toUpperCase(), formatFileSize(item.size), slozka].filter(Boolean).join(" · ");
            return (
              <Pressable
                onPress={() => open(item)}
                disabled={opening != null}
                style={({ pressed }) => [styles.row, (pressed || opening === item.i) && { opacity: 0.6 }]}
              >
                <View style={styles.icon}>
                  <Text style={styles.iconText}>{iconForKind(kind)}</Text>
                </View>
                <View style={styles.text}>
                  <Text style={styles.name} numberOfLines={2}>
                    {item.name.split("/").pop()}
                  </Text>
                  {meta ? <Text style={styles.meta} numberOfLines={1}>{meta}</Text> : null}
                </View>
                {opening === item.i ? (
                  <ActivityIndicator size="small" color={colors.textFaint} style={styles.chevron} />
                ) : (
                  <Text style={styles.chevron}>›</Text>
                )}
              </Pressable>
            );
          }}
        />
      )}
    </SafeAreaView>
  );
}

function formatFileSize(bytes: number | null): string | null {
  if (!bytes) return null;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} kB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.bg },
    list: { padding: spacing.md, paddingBottom: spacing.xl },
    center: { flex: 1, alignItems: "center", justifyContent: "center", padding: spacing.xl },
    loading: { flex: 1, alignItems: "center", justifyContent: "center", padding: spacing.xl, paddingBottom: "30%" },
    loadingText: { fontSize: fontSize.sm, color: colors.textSubtle, textAlign: "center", marginTop: spacing.lg },
    errTitle: { fontSize: fontSize.lg, fontWeight: "600", color: colors.text, marginBottom: spacing.sm },
    errText: { fontSize: fontSize.sm, color: colors.textSubtle, textAlign: "center", marginBottom: spacing.lg },
    btn: { paddingHorizontal: spacing.xl, paddingVertical: spacing.md, borderRadius: radius.md, backgroundColor: colors.accent },
    btnText: { color: colors.accentForeground, fontSize: fontSize.sm, fontWeight: "600" },
    row: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.md,
      padding: spacing.md,
      marginTop: spacing.sm,
    },
    icon: {
      width: 32,
      height: 32,
      borderRadius: radius.sm,
      backgroundColor: colors.bg,
      alignItems: "center",
      justifyContent: "center",
      marginRight: spacing.md,
    },
    iconText: { fontSize: 18 },
    text: { flex: 1 },
    name: { fontSize: fontSize.sm, color: colors.text, fontWeight: "500" },
    meta: { fontSize: fontSize.xs, color: colors.textSubtle, marginTop: 2 },
    chevron: { fontSize: 20, color: colors.textFaint, marginLeft: spacing.sm },
  });
