import { forwardRef, useEffect, useMemo, useRef } from "react";
import { ActivityIndicator, Pressable, RefreshControl, StyleSheet, Text, View, type FlatList } from "react-native";
import { useRouter } from "expo-router";
import { useInfiniteQuery, useQueryClient } from "@tanstack/react-query";
import { AppFlatList } from "@/components/AppScroll";
import { endpoints, type WatchedChangeItem } from "@/lib/endpoints";
import { useTheme } from "@/lib/theme-context";
import { useI18n, bcp47 } from "@/lib/i18n";
import { fontSize, radius, spacing, type Colors } from "@/constants/theme";

const IKONA: Record<string, string> = {
  deadline: "📅", documents: "📄", value: "💰", title: "✏️", closed: "🏁", vanished: "⛔", result: "🏆",
};

type Row = { type: "day"; key: string; label: string } | { type: "item"; key: string; item: WatchedChangeItem };

export const WATCHED_CHANGES_UNREAD_KEY = ["watched-changes-unread"] as const;

/**
 * Sledované › Změny: co se změnilo u sledovaných zakázek (totéž, co chodí pushem).
 * Po načtení se změny označí jako přečtené; zvýraznění zůstává do dalšího otevření.
 */
const WatchedChangesList = forwardRef<FlatList<Row>, object>(
  function WatchedChangesList(_props, ref) {
    const router = useRouter();
    const { colors } = useTheme();
    const { t, locale } = useI18n();
    const styles = useMemo(() => makeStyles(colors), [colors]);
    const qc = useQueryClient();

    const q = useInfiniteQuery({
      queryKey: ["watched-changes"],
      initialPageParam: null as string | null,
      queryFn: ({ pageParam }) => endpoints.watchedChanges(pageParam ? { cursor: pageParam } : undefined),
      getNextPageParam: (last) => last.nextCursor ?? undefined,
    });

    // Viděl je → přečtené (jednou za načtení první stránky).
    const oznacenoRef = useRef<number>(0);
    const prvniUnread = q.data?.pages[0]?.unreadCount ?? 0;
    useEffect(() => {
      if (!q.data || prvniUnread === 0 || oznacenoRef.current === q.dataUpdatedAt) return;
      oznacenoRef.current = q.dataUpdatedAt;
      endpoints
        .markWatchedChangesRead({ all: true })
        .then(() => qc.setQueryData(WATCHED_CHANGES_UNREAD_KEY, 0))
        .catch(() => {});
    }, [q.data, q.dataUpdatedAt, prvniUnread, qc]);

    const rows = useMemo<Row[]>(() => {
      const items = q.data?.pages.flatMap((p) => p.items) ?? [];
      const fmt = new Intl.DateTimeFormat(bcp47(locale), { weekday: "long", day: "numeric", month: "long" });
      const dnes = new Date().toDateString();
      const vcera = new Date(Date.now() - 864e5).toDateString();
      const out: Row[] = [];
      let posledni = "";
      for (const it of items) {
        const d = new Date(it.detectedAt);
        const den = d.toDateString();
        if (den !== posledni) {
          posledni = den;
          const label = den === dnes ? t("matches", "changesToday") : den === vcera ? t("matches", "changesYesterday") : fmt.format(d);
          out.push({ type: "day", key: `d-${den}`, label });
        }
        out.push({ type: "item", key: it.key, item: it });
      }
      return out;
    }, [q.data, locale, t]);

    return (
      <AppFlatList
        ref={ref}
        data={rows}
        keyExtractor={(r) => r.key}
        renderItem={({ item: r }) =>
          r.type === "day" ? (
            <Text style={styles.day}>{r.label}</Text>
          ) : (
            <Pressable
              disabled={!r.item.available}
              onPress={() => router.push({ pathname: "/match/[id]", params: { id: r.item.matchId } })}
              style={({ pressed }) => [styles.card, r.item.unread && styles.cardUnread, pressed && styles.cardPressed]}
            >
              <Text style={styles.icon}>{IKONA[r.item.kinds[0]] ?? "•"}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.title} numberOfLines={3}>{r.item.title}</Text>
                <Text style={styles.text}>{r.item.text}</Text>
                {!r.item.available && <Text style={styles.gone}>{t("matches", "changesUnavailable")}</Text>}
              </View>
            </Pressable>
          )
        }
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        refreshControl={
          <RefreshControl refreshing={q.isRefetching && !q.isFetchingNextPage} onRefresh={() => void q.refetch()} tintColor={colors.textSubtle} />
        }
        onEndReached={() => {
          if (q.hasNextPage && !q.isFetchingNextPage) void q.fetchNextPage();
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          q.isLoading || q.isFetchingNextPage ? (
            <View style={styles.footerLoader}>
              <ActivityIndicator color={colors.textSubtle} />
            </View>
          ) : null
        }
        ListEmptyComponent={
          !q.isLoading && rows.length === 0 ? (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>{t("matches", "changesEmptyTitle")}</Text>
              <Text style={styles.emptyBody}>{t("matches", "changesEmptyBody")}</Text>
            </View>
          ) : null
        }
      />
    );
  },
);

export default WatchedChangesList;

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    list: { padding: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.xl, flexGrow: 1 },
    day: {
      fontSize: fontSize.xs, fontWeight: "600", color: colors.textSubtle, textTransform: "uppercase",
      letterSpacing: 0.5, marginTop: spacing.md, marginBottom: spacing.xs,
    },
    card: {
      flexDirection: "row", gap: spacing.md, backgroundColor: colors.card, borderWidth: 1,
      borderColor: colors.border, borderRadius: radius.lg, padding: spacing.lg,
    },
    cardUnread: { backgroundColor: colors.warningBg, borderColor: colors.warning },
    cardPressed: { borderColor: colors.text },
    icon: { fontSize: 20, lineHeight: 24 },
    title: { fontSize: fontSize.base, fontWeight: "600", color: colors.text, lineHeight: 22 },
    text: { fontSize: fontSize.sm, color: colors.textMuted, marginTop: spacing.xs, lineHeight: 20 },
    gone: { fontSize: fontSize.xs, color: colors.textSubtle, marginTop: spacing.xs },
    footerLoader: { paddingVertical: spacing.lg, alignItems: "center" },
    empty: { alignItems: "center", paddingVertical: spacing.xxl * 2 },
    emptyTitle: { fontSize: fontSize.base, fontWeight: "600", color: colors.text, marginBottom: spacing.sm },
    emptyBody: { fontSize: fontSize.sm, color: colors.textSubtle, textAlign: "center", paddingHorizontal: spacing.xl },
  });
