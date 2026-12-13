import { useCallback, useMemo, useRef, useState } from "react";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import { ActivityIndicator, Pressable, RefreshControl, StyleSheet, Text, View, type FlatList } from "react-native";
import { useScrollToTop } from "@react-navigation/native";
import { AppFlatList } from "@/components/AppScroll";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import WatchedChangesList, { WATCHED_CHANGES_UNREAD_KEY } from "@/components/WatchedChangesList";
import { endpoints } from "@/lib/endpoints";
import { ApiError } from "@/lib/api";
import MatchCard from "@/components/MatchCard";
import LeadsPaywall from "@/components/LeadsPaywall";
import { useToggleTenderPreference } from "@/lib/use-tender-preference";
import { useTheme } from "@/lib/theme-context";
import { useI18n } from "@/lib/i18n";
import SortPickerModal, { type SortKey } from "@/components/SortPickerModal";
import { fontSize, radius, spacing, type Colors } from "@/constants/theme";

type ListView = "starred" | "changes" | "excluded";

/** Sledované / Změny / Odstraněné — zakázky z UserTenderPreference a změny u sledovaných, switch nahoře. */
export default function StarredScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t } = useI18n();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const params = useLocalSearchParams<{ view?: string }>();
  const [view, setView] = useState<ListView>(params.view === "changes" ? "changes" : "starred");
  // Push „změny u sledovaných" otevírá tab s ?view=changes i když je tab už načtený.
  const pozadovanyView = params.view;
  const [posledniParam, setPosledniParam] = useState(pozadovanyView);
  if (pozadovanyView !== posledniParam) {
    setPosledniParam(pozadovanyView);
    if (pozadovanyView === "changes") setView("changes");
  }
  // Počet nepřečtených změn → odznak v přepínači.
  const unreadQ = useQuery({
    queryKey: WATCHED_CHANGES_UNREAD_KEY,
    queryFn: async () => (await endpoints.watchedChanges({ days: 1 })).unreadCount,
  });
  const unread = unreadQ.data ?? 0;
  const [sort, setSort] = useState<SortKey>("newest");
  const [sortPickerOpen, setSortPickerOpen] = useState(false);

  const q = useInfiniteQuery({
    queryKey: ["matches", view, sort],
    enabled: view !== "changes",
    initialPageParam: null as string | null,
    queryFn: ({ pageParam }) =>
      endpoints.myMatches({
        view: view === "changes" ? "starred" : view,
        ...(sort !== "newest" ? { sort } : {}),
        ...(pageParam ? { cursor: pageParam } : {}),
      }),
    getNextPageParam: (last) => last.nextCursor ?? undefined,
  });

  const setPreference = useToggleTenderPreference();

  // Auto-refresh při focusu tabu — když user dá star v Zakázkách a přepne sem,
  // optimistic update nemůže přidat nový řádek (jen modifikovat existující),
  // takže refetchneme. Ref pattern aby useCallback měl prázdné deps — jinak
  // by se efekt re-firoval na každém renderu kvůli unstable react-query objektu.
  const refetchRef = useRef(q.refetch);
  refetchRef.current = q.refetch;
  const unreadRefetchRef = useRef(unreadQ.refetch);
  unreadRefetchRef.current = unreadQ.refetch;
  const viewRef = useRef(view);
  viewRef.current = view;
  useFocusEffect(
    useCallback(() => {
      if (viewRef.current !== "changes") void refetchRef.current();
      void unreadRefetchRef.current();
    }, []),
  );

  const matches = useMemo(() => q.data?.pages.flatMap((p) => p.matches) ?? [], [q.data]);
  // Tap na už aktivní tab → plynulý scroll nahoru (viz matches.tsx — JS Tabs
  // přes useScrollToTop, NativeTabs nativně; list musí být první JSX dítě).
  const listRef = useRef<FlatList<(typeof matches)[number]>>(null);
  useScrollToTop(listRef);
  const totalCount = q.data?.pages[0]?.totalCount ?? matches.length;
  const empty = !q.isLoading && matches.length === 0;
  const paymentRequired = view !== "changes" && q.error instanceof ApiError && q.error.status === 402;

  // Kolečko jen při ručním stažení; obnovení na pozadí (focus tabu) by seznam odrolovalo nahoru (viz matches.tsx).
  const [rucniObnova, setRucniObnova] = useState(false);
  const onRefresh = useCallback(() => {
    setRucniObnova(true);
    void q.refetch().finally(() => setRucniObnova(false));
  }, [q]);

  // 402 = LEADS entitlement neaktivní (post-trial) → paywall, viz (tabs)/index.tsx.
  if (paymentRequired) {
    return (
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <LeadsPaywall />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, styles.reverse]} edges={["top"]}>
      {view === "changes" ? (
        <WatchedChangesList key="changes" />
      ) : (
      <AppFlatList
        ref={listRef}
        data={matches}
        keyExtractor={(item) => item.matchId}
        renderItem={({ item }) => (
          <MatchCard
            match={item}
            mode={view === "excluded" ? "excluded" : "browse"}
            onPress={() =>
              router.push({ pathname: "/match/[id]", params: { id: item.matchId } })
            }
            onToggleStar={(tenderId, next) =>
              setPreference.mutate({ tenderId, status: next ? "STARRED" : "NONE" })
            }
            onExclude={(tenderId) =>
              setPreference.mutate({
                tenderId,
                // V excluded view: tlačítko "obnovit" → vymaže preference (NONE).
                // V starred view: zachová původní význam (přidat do excluded).
                status: view === "excluded" ? "NONE" : "EXCLUDED",
              })
            }
          />
        )}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: spacing.md }} />}
        refreshControl={
          <RefreshControl
            refreshing={rucniObnova}
            onRefresh={onRefresh}
            tintColor={colors.textSubtle}
          />
        }
        onEndReached={() => {
          if (q.hasNextPage && !q.isFetchingNextPage) void q.fetchNextPage();
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          q.isFetchingNextPage ? (
            <View style={styles.footerLoader}>
              <ActivityIndicator color={colors.textSubtle} />
            </View>
          ) : null
        }
        ListEmptyComponent={
          empty ? (
            <View style={styles.empty}>
              <Text style={styles.emptyTitle}>
                {view === "starred"
                  ? t("matches", "starredEmptyTitle")
                  : t("matches", "excludedEmptyTitle")}
              </Text>
              <Text style={styles.emptyBody}>
                {view === "starred"
                  ? t("matches", "starredEmptyBody")
                  : t("matches", "excludedEmptyBody")}
              </Text>
            </View>
          ) : null
        }
      />
      )}
      <SortPickerModal
        visible={sortPickerOpen}
        value={sort}
        onClose={() => setSortPickerOpen(false)}
        onPick={setSort}
      />
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <Text style={styles.title}>
            {view === "starred"
              ? t("matches", "starredTab")
              : view === "changes"
                ? t("matches", "changesTab")
                : t("matches", "excludedTab")}
          </Text>
          {view !== "changes" && (
          <Pressable
            onPress={() => setSortPickerOpen(true)}
            hitSlop={6}
            style={({ pressed }) => [
              styles.sortBtn,
              sort !== "newest" && styles.sortBtnActive,
              pressed && { opacity: 0.7 },
            ]}
          >
            <Text style={[styles.sortIcon, sort !== "newest" && styles.sortIconActive]}>⇅</Text>
          </Pressable>
          )}
        </View>
        <View style={styles.segWrap}>
          {(["starred", "changes", "excluded"] as const).map((v) => (
            <Pressable
              key={v}
              onPress={() => setView(v)}
              style={({ pressed }) => [
                styles.segBtn,
                view === v && styles.segBtnActive,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text
                style={[styles.segText, view === v && styles.segTextActive]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.8}
              >
                {t("matches", v === "starred" ? "viewSwitchStarred" : v === "changes" ? "viewSwitchChanges" : "viewSwitchExcluded")}
              </Text>
              {v === "changes" && unread > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{unread > 99 ? "99+" : unread}</Text>
                </View>
              )}
            </Pressable>
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.bg },
    // Hlavička je v JSX POSLEDNÍ (list první kvůli iOS scroll-to-top), vizuálně nahoře.
    reverse: { flexDirection: "column-reverse" },
    header: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.md },
    titleRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
    sortBtn: {
      width: 36,
      height: 36,
      borderRadius: radius.full,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
      alignItems: "center",
      justifyContent: "center",
    },
    sortBtnActive: { backgroundColor: colors.accent, borderColor: colors.accent },
    sortIcon: { fontSize: 18, color: colors.text, fontWeight: "700", lineHeight: 18 },
    sortIconActive: { color: colors.accentForeground },
    title: { fontSize: fontSize.xxl, fontWeight: "700", color: colors.text, letterSpacing: -0.5 },
    subtitle: { fontSize: fontSize.sm, color: colors.textSubtle, marginTop: spacing.xs },
    segWrap: {
      flexDirection: "row",
      marginTop: spacing.md,
      // Pill segments — sjednocený design (radius.full, accent fill aktivní)
      backgroundColor: colors.card,
      borderRadius: radius.full,
      borderWidth: 1,
      borderColor: colors.border,
      padding: 3,
      height: 36,
    },
    segBtn: {
      flex: 1,
      flexDirection: "row",
      gap: 4,
      paddingHorizontal: spacing.sm,
      borderRadius: radius.full,
      alignItems: "center",
      justifyContent: "center",
    },
    segBtnActive: { backgroundColor: colors.accent },
    segText: { fontSize: 13, color: colors.textSubtle, fontWeight: "500" },
    badge: {
      minWidth: 16,
      height: 16,
      paddingHorizontal: 4,
      borderRadius: radius.full,
      backgroundColor: colors.warning,
      alignItems: "center",
      justifyContent: "center",
    },
    badgeText: { fontSize: 10, fontWeight: "700", color: "#FFFFFF" },
    segTextActive: { color: colors.accentForeground, fontWeight: "600" },
    list: { padding: spacing.xl, paddingTop: spacing.sm, paddingBottom: spacing.xl, flexGrow: 1 },
    footerLoader: { paddingVertical: spacing.lg, alignItems: "center" },
    card: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.lg,
      padding: spacing.lg,
    },
    cardPressed: { borderColor: colors.text },
    cardHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: spacing.sm,
    },
    cardFilter: { fontSize: fontSize.xs, color: colors.textSubtle, fontWeight: "500", flex: 1 },
    starIcon: { fontSize: 16, color: "#F59E0B", marginLeft: spacing.sm },
    cardTitle: { fontSize: fontSize.base, fontWeight: "600", color: colors.text, lineHeight: 22 },
    cardMeta: { marginTop: spacing.md },
    cardMetaText: { fontSize: fontSize.xs, color: colors.textMuted, marginBottom: spacing.xs },
    cardMetaSub: { fontSize: fontSize.xs, color: colors.textSubtle },
    empty: { alignItems: "center", paddingVertical: spacing.xxl * 2 },
    emptyTitle: { fontSize: fontSize.base, fontWeight: "600", color: colors.text, marginBottom: spacing.sm },
    emptyBody: { fontSize: fontSize.sm, color: colors.textSubtle, textAlign: "center", paddingHorizontal: spacing.xl },
    entitlementEmpty: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: spacing.xl },
    entitlementTitle: { fontSize: fontSize.base, fontWeight: "600", color: colors.text, marginBottom: spacing.sm, textAlign: "center" },
    entitlementBody: { fontSize: fontSize.sm, color: colors.textSubtle, textAlign: "center", lineHeight: 20 },
  });
