import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ActivityIndicator, Pressable, RefreshControl, StyleSheet, Text, TextInput, View, type FlatList } from "react-native";
import { useScrollToTop } from "@react-navigation/native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { AppFlatList } from "@/components/AppScroll";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, useRouter } from "expo-router";
import { keepPreviousData, useInfiniteQuery, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { endpoints, type LeadMatchRow } from "@/lib/endpoints";
import { ApiError } from "@/lib/api";
import FilterPicker from "@/components/FilterPicker";
import LeadsPaywall from "@/components/LeadsPaywall";
import MatchCard from "@/components/MatchCard";
import RegionPickerModal from "@/components/RegionPickerModal";
import ValueRangePickerModal from "@/components/ValueRangePickerModal";
import DeadlinePickerModal from "@/components/DeadlinePickerModal";
import CategoryPickerModal from "@/components/CategoryPickerModal";
import CpvPickerModal from "@/components/CpvPickerModal";
import ZadavatelPickerModal from "@/components/ZadavatelPickerModal";
import SaveFilterModal from "@/components/SaveFilterModal";
import SkrytaAdresaBanner from "@/components/SkrytaAdresaBanner";
import SortPickerModal, { type SortKey } from "@/components/SortPickerModal";
import GuideModal from "@/components/GuideModal";
import { consumeGuidePending } from "@/lib/guide";
import { CZ_REGIONS, regionLabel } from "@/lib/nuts-cz";
import {
  EMPTY_AD_HOC,
  isAdHocActive,
  type AdHocFilter,
} from "@/lib/ad-hoc-filter";
import { useLokalneVyloucene, useToggleTenderPreference } from "@/lib/use-tender-preference";
import { reportClientError } from "@/lib/tracker";
import { useTheme } from "@/lib/theme-context";
import { useI18n } from "@/lib/i18n";
import { fontSize, radius, spacing, type Colors } from "@/constants/theme";

type FilterT = ReturnType<typeof useI18n>["t"];

const LAST_FILTER_KEY = "veritra.lastFilterId";

function fmtMoney(n: number): string {
  return n >= 1_000_000
    ? `${(n / 1_000_000).toFixed(n % 1_000_000 === 0 ? 0 : 1)}M`
    : n >= 1_000
      ? `${Math.round(n / 1_000)}k`
      : String(n);
}

function fmtIsoShort(iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[3]}.${m[2]}.` : iso;
}

function regionChipLabel(codes: string[], t: FilterT, locale: string): string {
  if (codes.length === 0) return t("filters", "chipRegion");
  if (codes.length === 1) return regionLabel(codes[0], locale);
  return t("filters", "chipRegionsN", { count: String(codes.length) });
}

function deadlineChipLabel(from: string | null, to: string | null, t: FilterT): string {
  if (!from && !to) return t("filters", "chipDeadline");
  if (from && to) return `${fmtIsoShort(from)} – ${fmtIsoShort(to)}`;
  if (from) return t("filters", "chipDeadlineFrom", { date: fmtIsoShort(from) });
  return t("filters", "chipDeadlineTo", { date: fmtIsoShort(to!) });
}

function valueChipLabel(min: number | null, max: number | null, t: FilterT): string {
  if (min == null && max == null) return t("filters", "chipPrice");
  if (min != null && max != null) return `${fmtMoney(min)} – ${fmtMoney(max)} ${t("filters", "currencyCzk")}`;
  if (min != null) return t("filters", "chipPriceFrom", { value: fmtMoney(min) });
  return t("filters", "chipPriceTo", { value: fmtMoney(max!) });
}

export default function MatchesScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const { t, locale } = useI18n();
  const styles = useMemo(() => makeStyles(colors), [colors]);
  const qc = useQueryClient();
  const [activeFilterId, setActiveFilterId] = useState<string | null>(null);
  // Průvodce aplikací — auto-open jednou po dokončení onboardingu (pending
  // flag nastavuje CountriesManager při aktivaci trialu).
  const [guideOpen, setGuideOpen] = useState(false);
  useEffect(() => {
    let cancelled = false;
    void consumeGuidePending().then((pending) => {
      if (!cancelled && pending) setGuideOpen(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);
  // Naposledy zvolený filtr přežívá restart appky (AsyncStorage). Persistujeme
  // až po dokončení restore, aby počáteční null nepřepsal uloženou hodnotu.
  const filterRestoredRef = useRef(false);
  const [searchInput, setSearchInput] = useState("");
  const [searchDebounced, setSearchDebounced] = useState("");
  const [adHoc, setAdHoc] = useState<AdHocFilter>(EMPTY_AD_HOC);
  const [adHocOpen, setAdHocOpen] = useState(false);
  const [regionPickerOpen, setRegionPickerOpen] = useState(false);
  const [valuePickerOpen, setValuePickerOpen] = useState(false);
  const [deadlinePickerOpen, setDeadlinePickerOpen] = useState(false);
  const [categoryPickerOpen, setCategoryPickerOpen] = useState(false);
  const [cpvPickerOpen, setCpvPickerOpen] = useState(false);
  const [zadavatelPickerOpen, setZadavatelPickerOpen] = useState(false);
  const [saveFilterOpen, setSaveFilterOpen] = useState(false);
  const [sort, setSort] = useState<SortKey>("newest");
  // Zakázky a nákupní systémy (DNS) jsou dva oddělené výpisy, stejně jako na webu.
  const [druh, setDruh] = useState<"zakazky" | "systemy">("zakazky");
  const [sortPickerOpen, setSortPickerOpen] = useState(false);
  const setPreference = useToggleTenderPreference();
  // Deep-link z push notifikace „nové zakázky": otevři filtr + ukaž JEN nové z dávky.
  const params = useLocalSearchParams<{ filterId?: string; since?: string }>();
  const [newBatch, setNewBatch] = useState<{ filterId: string | null; since: string } | null>(null);
  const appliedSinceRef = useRef<string | null>(null);
  // Tap na už aktivní tab → plynulý scroll nahoru. JS Tabs (Android/iPad/iOS<18)
  // řeší useScrollToTop (tabPress event); NativeTabs (iOS 18+) to dělá nativně,
  // ale scroll view hledá řetězcem „první potomek" — proto je FlatList v JSX
  // PRVNÍ dítě SafeAreaView a hlavička je vizuálně nahoře přes column-reverse.
  const listRef = useRef<FlatList<LeadMatchRow>>(null);
  useScrollToTop(listRef);

  // Debounce search input → odložený query refetch. FULLTEXT (standard parser)
  // má min. token 3 znaky, takže hledáme až od 3 znaků (kratší = pomalý LIKE
  // fallback bez užitku); prázdné pole search vypne.
  useEffect(() => {
    const id = setTimeout(() => {
      const q = searchInput.trim();
      setSearchDebounced(q.length >= 3 ? q : "");
    }, 300);
    return () => clearTimeout(id);
  }, [searchInput]);

  // Deep-link z push (filterId + since) → nastav filtr + „jen nové z dávky".
  // Každou `since` aplikuj jen jednou (po ručním „Zobrazit vše" se znovu nezapne).
  useEffect(() => {
    const since = typeof params.since === "string" ? params.since : null;
    const fid = typeof params.filterId === "string" ? params.filterId : null;
    if (since && since !== appliedSinceRef.current) {
      appliedSinceRef.current = since;
      if (fid) setActiveFilterId(fid);
      setNewBatch({ filterId: fid, since });
      setDruh("zakazky");
    }
  }, [params.filterId, params.since]);

  // Restore naposledy zvoleného filtru po startu. Deep-link z push má přednost
  // (nastavuje filtr taky, proto restore nepřepisuje už nastavenou hodnotu).
  useEffect(() => {
    void (async () => {
      try {
        const saved = await AsyncStorage.getItem(LAST_FILTER_KEY);
        if (saved) setActiveFilterId((cur) => cur ?? saved);
      } catch {
        /* storage nedostupná — zůstane „všechny zakázky" */
      } finally {
        filterRestoredRef.current = true;
      }
    })();
  }, []);

  // Persist při každé změně (vč. odvolení na null = „všechny zakázky").
  useEffect(() => {
    if (!filterRestoredRef.current) return;
    if (activeFilterId) void AsyncStorage.setItem(LAST_FILTER_KEY, activeFilterId);
    else void AsyncStorage.removeItem(LAST_FILTER_KEY);
  }, [activeFilterId]);

  const filtersQuery = useQuery({
    queryKey: ["filters"],
    queryFn: () => endpoints.myFilters(),
  });

  // Obnovený filtr mezitím mohl být smazán (web/jiné zařízení) → spadni
  // zpět na „všechny zakázky", ať se neukazuje prázdný výpis bez vysvětlení.
  useEffect(() => {
    const list = filtersQuery.data?.filters;
    if (!list || !activeFilterId) return;
    if (!list.some((f) => f.id === activeFilterId)) setActiveFilterId(null);
  }, [filtersQuery.data, activeFilterId]);

  const deleteFilter = useMutation({
    mutationFn: (fid: string) => endpoints.deleteFilter(fid),
    onSuccess: async (_d, fid) => {
      if (activeFilterId === fid) {
        // Smazaný aktivní filtr → zpět na Všechny vč. zahození dočasných chipů
        // (mohly v nich zůstat předvyplněné hodnoty mazaného filtru).
        setActiveFilterId(null);
        setAdHoc(EMPTY_AD_HOC);
        setAdHocOpen(false);
      }
      await qc.invalidateQueries({ queryKey: ["filters"] });
      await qc.invalidateQueries({ queryKey: ["matches"] });
    },
  });

  // Subscriptions — cache sdílená s RouterGuardem (ten ji naplní fetchQuery před
  // navigací sem), takže pro post-trial usera známe stav OKAMŽITĚ a ukážeme
  // paywall bez problikávání matches loadingu. staleTime 30s.
  const subsQuery = useQuery({
    queryKey: ["account-subscriptions"],
    queryFn: () => endpoints.listSubscriptions(),
    staleTime: 30 * 1000,
  });
  // LEADS neaktivní = má řádek(y), ale žádný ACTIVE ani běžící TRIAL (= po trialu
  // SUSPENDED/CANCELED/expired) → paywall. Žádný LEADS řádek = neřešíme tady
  // (RouterGuard takového usera pošle do onboardingu).
  const leadsInactive = useMemo(() => {
    const rows = (subsQuery.data ?? []).filter((s) => s.service === "LEADS");
    if (rows.length === 0) return false;
    const now = Date.now();
    const anyActive = rows.some(
      (s) =>
        s.state === "ACTIVE" ||
        (s.state === "TRIAL" && !!s.trialEndsAt && new Date(s.trialEndsAt).getTime() > now),
    );
    return !anyActive;
  }, [subsQuery.data]);

  // Při aktivním search / ad-hoc rozšiřujeme page size — in-memory filter
  // by jinak vrátil málo výsledků z 50-item page (i když celkově match je více).
  const hasNarrowingFilter = !!searchDebounced || isAdHocActive(adHoc);
  const matchesQuery = useInfiniteQuery({
    // Neaktivní LEADS → nestřílíme matches (vrátilo by 402); paywall se ukáže z
    // subsQuery rovnou.
    enabled: !leadsInactive,
    queryKey: ["matches", activeFilterId, searchDebounced, adHoc, sort, druh],
    // Při změně dotazu neklesni na prázdno — drž předchozí výsledky, dokud
    // nedorazí nové (jinak seznam problikne na 0).
    placeholderData: keepPreviousData,
    initialPageParam: null as string | null,
    queryFn: ({ pageParam, signal }) =>
      endpoints.myMatches({
        ...(activeFilterId ? { filterId: activeFilterId } : {}),
        ...(pageParam ? { cursor: pageParam } : {}),
        ...(searchDebounced ? { q: searchDebounced } : {}),
        ...(adHoc.regions.length > 0 ? { regions: adHoc.regions.join(",") } : {}),
        ...(adHoc.minValue != null ? { minValue: adHoc.minValue } : {}),
        ...(!adHoc.includeUnknownValue ? { includeUnknownValue: false } : {}),
        ...(adHoc.maxValue != null ? { maxValue: adHoc.maxValue } : {}),
        ...(adHoc.deadlineFrom ? { deadlineFrom: adHoc.deadlineFrom } : {}),
        ...(adHoc.deadlineTo ? { deadlineTo: adHoc.deadlineTo } : {}),
        ...(adHoc.cpvPrefixes.length > 0
          ? { cpvPrefixes: adHoc.cpvPrefixes.join(",") }
          : {}),
        ...(adHoc.industryTags.length > 0
          ? { industryTags: adHoc.industryTags.join(",") }
          : {}),
        ...(adHoc.zadavatele.length > 0
          ? { zadavatelIcos: adHoc.zadavatele.map((z) => z.ico).join(",") }
          : {}),
        ...(sort !== "newest" ? { sort } : {}),
        druh,
        ...(hasNarrowingFilter ? { limit: 200 } : {}),
        // Řádky hned — drahý COUNT (u všech zemí ~5 s) nesmí zdržovat první
        // render; počet do pillu dotáhne matchesCountQuery (z cache i inline).
        count: "defer",
      }, { signal }),
    getNextPageParam: (last) => last.nextCursor ?? undefined,
  });

  // Asynchronní totalCount pro pill (server cachuje 3 min; u čistého browse je
  // to jen součet globálních per-country počtů → ~0 ms).
  const matchesCountQuery = useQuery({
    enabled: !leadsInactive,
    queryKey: ["matches-count", activeFilterId, searchDebounced, adHoc, druh],
    staleTime: 120 * 1000,
    queryFn: ({ signal }) =>
      endpoints.myMatches({
        ...(activeFilterId ? { filterId: activeFilterId } : {}),
        ...(searchDebounced ? { q: searchDebounced } : {}),
        ...(adHoc.regions.length > 0 ? { regions: adHoc.regions.join(",") } : {}),
        ...(adHoc.minValue != null ? { minValue: adHoc.minValue } : {}),
        ...(!adHoc.includeUnknownValue ? { includeUnknownValue: false } : {}),
        ...(adHoc.maxValue != null ? { maxValue: adHoc.maxValue } : {}),
        ...(adHoc.deadlineFrom ? { deadlineFrom: adHoc.deadlineFrom } : {}),
        ...(adHoc.deadlineTo ? { deadlineTo: adHoc.deadlineTo } : {}),
        ...(adHoc.cpvPrefixes.length > 0 ? { cpvPrefixes: adHoc.cpvPrefixes.join(",") } : {}),
        ...(adHoc.industryTags.length > 0 ? { industryTags: adHoc.industryTags.join(",") } : {}),
        ...(adHoc.zadavatele.length > 0 ? { zadavatelIcos: adHoc.zadavatele.map((z) => z.ico).join(",") } : {}),
        druh,
        limit: 1,
        count: "only",
      }, { signal }),
  });

  const filters = filtersQuery.data?.filters ?? [];

  // Auto-pick právě vytvořený filtr — filter/[id] po createFilter zapíše id do
  // ["pendingPickFilterId"]. Až sem doteče seznam, vybereme ho a marker smažeme.
  useEffect(() => {
    const pending = qc.getQueryData<string>(["pendingPickFilterId"]);
    if (pending && filters.some((f) => f.id === pending)) {
      setActiveFilterId(pending);
      qc.removeQueries({ queryKey: ["pendingPickFilterId"] });
    }
  }, [filters, qc]);
  const matches = useMemo(
    () => matchesQuery.data?.pages.flatMap((p) => p.matches) ?? [],
    [matchesQuery.data],
  );
  // „Jen nové z dávky" — aktivní jen když jsme na tom filtru z notifikace a bez
  // dalšího zúžení (search/ad-hoc). Filtruje na matchedAt >= since (dávka cronu).
  const showNewBatch =
    newBatch != null && activeFilterId === newBatch.filterId && !searchDebounced && !isAdHocActive(adHoc);
  const lokalneVyloucene = useLokalneVyloucene();
  const displayMatches = useMemo(() => {
    const viditelne = lokalneVyloucene.size ? matches.filter((m) => !lokalneVyloucene.has(m.tender.id)) : matches;
    return showNewBatch && newBatch ? viditelne.filter((m) => m.matchedAt >= newBatch.since) : viditelne;
  }, [matches, showNewBatch, newBatch, lokalneVyloucene]);
  // totalCount: inline z prvního response (defer + count cache hit), jinak
  // z async count query. Než dorazí REÁLNÝ počet → null (v pillu se nezobrazí
  // ŽÁDNÉ číslo, ne provizorní počet načtených řádků = matně matoucí „· 50").
  const totalCount =
    matchesQuery.data?.pages[0]?.totalCount ??
    matchesCountQuery.data?.totalCount ??
    null;

  // Kolečko obnovení řídí JEN ruční stažení seznamu. Dřív ho zapínalo každé obnovení na pozadí
  // (návrat z detailu po označení „viděno“, znovuotevření filtru s načtenými stránkami): iOS při
  // programově zapnutém kolečku odroluje seznam nahoru a u víc načtených stránek tam zůstal stát,
  // dokud se všechny nestáhly znovu (hlášení 22. 11. 2026).
  const [rucniObnova, setRucniObnova] = useState(false);
  const onRefresh = useCallback(() => {
    setRucniObnova(true);
    void Promise.allSettled([matchesQuery.refetch(), filtersQuery.refetch()]).finally(() => setRucniObnova(false));
  }, [matchesQuery, filtersQuery]);

  const empty = !matchesQuery.isLoading && displayMatches.length === 0;
  const errored = matchesQuery.isError;
  // Chybu listu zaloguj do timeline (admin vidí, že user narazil) — 402 ne,
  // to je legitimní paywall stav.
  useEffect(() => {
    if (!matchesQuery.isError) return;
    const err = matchesQuery.error;
    if (err instanceof ApiError && err.status === 402) return;
    reportClientError("matches.list", err);
  }, [matchesQuery.isError, matchesQuery.error]);
  // 402 = LEADS service není aktivní → paywall UI místo listu
  const paymentRequired =
    matchesQuery.error instanceof ApiError && matchesQuery.error.status === 402;

  // 402 = LEADS entitlement není aktivní (po vypršení trialu → SUSPENDED).
  // Paywall „aktivuj předplatné" → web (App Store 3.1.1, externí nákup).
  // Úplně nový user (žádný LEADS řádek) se sem nedostane — RouterGuard ho pošle
  // do onboardingu; sem chodí jen post-trial, kde paywall dává smysl.
  if (paymentRequired || leadsInactive) {
    return (
      <SafeAreaView style={styles.safe} edges={["top"]}>
        <LeadsPaywall />
    </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={[styles.safe, styles.reverse]} edges={["top"]}>
      <AppFlatList
        ref={listRef}
        data={displayMatches}
        keyExtractor={(item) => item.matchId}
        ListHeaderComponent={
          <>
          <SkrytaAdresaBanner />
          {showNewBatch ? (
            <Pressable
              onPress={() => setNewBatch(null)}
              style={({ pressed }) => [styles.newBatchBanner, pressed && { opacity: 0.7 }]}
            >
              <Text style={styles.newBatchText}>
                {t("matches", "newBatchBanner", { count: String(displayMatches.length) })}
              </Text>
              <Text style={styles.newBatchAction}>{t("matches", "newBatchShowAll")}</Text>
            </Pressable>
          ) : filtersQuery.isSuccess && filters.length === 0 ? (
            // Bez filtru nechodí upozornění ani přehled (onboarding appky nemá krok
            // oborů; bez IČO a firemní domény se filtr sám nezaloží — hlídač 9. 12. 2026).
            <View style={styles.noFilterBanner}>
              <Text style={styles.noFilterTitle}>{t("matches", "noFilterTitle")}</Text>
              <Text style={styles.noFilterBody}>{t("matches", "noFilterBody")}</Text>
              <Pressable
                onPress={() => router.push("/filter/new")}
                style={({ pressed }) => [styles.noFilterCta, pressed && { opacity: 0.7 }]}
              >
                <Text style={styles.noFilterCtaText}>{t("matches", "noFilterCta")}</Text>
              </Pressable>
            </View>
          ) : null}
          </>
        }
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <MatchCard
            match={item}
            onPress={() =>
              router.push({ pathname: "/match/[id]", params: { id: item.matchId } })
            }
            onToggleStar={(tenderId, next) =>
              setPreference.mutate({ tenderId, status: next ? "STARRED" : "NONE" })
            }
            onExclude={(tenderId) =>
              setPreference.mutate({ tenderId, status: "EXCLUDED", filterId: activeFilterId })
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
          if (matchesQuery.hasNextPage && !matchesQuery.isFetchingNextPage) {
            void matchesQuery.fetchNextPage();
          }
        }}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          matchesQuery.isFetchingNextPage ? (
            <View style={styles.footerLoader}>
              <ActivityIndicator color={colors.textSubtle} />
            </View>
          ) : null
        }
        ListEmptyComponent={
          errored ? (
            <EmptyState
              styles={styles}
              title={t("matches", "errorTitle")}
              body={(matchesQuery.error as Error)?.message ?? t("matches", "errorBody")}
            />
          ) : matchesQuery.isFetching && !matchesQuery.isFetchingNextPage ? (
            <View style={styles.loadingState}>
              <Text style={styles.loadingEmoji}>🔍</Text>
              <Text style={styles.loadingTitle}>{t("matches", "loadingTitle")}</Text>
              <Text style={styles.loadingBody}>{t("matches", "loadingBody")}</Text>
              <ActivityIndicator color={colors.textSubtle} style={{ marginTop: spacing.md }} />
            </View>
          ) : empty ? (
            <EmptyState
              styles={styles}
              title={t("matches", "emptyTitle")}
              body={t("matches", "emptyBody")}
            />
          ) : null
        }
      />
      <RegionPickerModal
        visible={regionPickerOpen}
        initial={adHoc.regions}
        onClose={() => setRegionPickerOpen(false)}
        onApply={(regions) => setAdHoc((prev) => ({ ...prev, regions }))}
      />
      <ValueRangePickerModal
        visible={valuePickerOpen}
        initialMin={adHoc.minValue}
        initialIncludeUnknown={adHoc.includeUnknownValue}
        initialMax={adHoc.maxValue}
        onClose={() => setValuePickerOpen(false)}
        onApply={(min, max, includeUnknown) => setAdHoc((prev) => ({ ...prev, minValue: min, maxValue: max, includeUnknownValue: includeUnknown }))}
      />
      <DeadlinePickerModal
        visible={deadlinePickerOpen}
        initialFrom={adHoc.deadlineFrom}
        initialTo={adHoc.deadlineTo}
        onClose={() => setDeadlinePickerOpen(false)}
        onApply={(from, to) =>
          setAdHoc((prev) => ({ ...prev, deadlineFrom: from, deadlineTo: to }))
        }
      />
      <CategoryPickerModal
        visible={categoryPickerOpen}
        initial={adHoc.industryTags}
        onClose={() => setCategoryPickerOpen(false)}
        onApply={(tagIds) => setAdHoc((prev) => ({ ...prev, industryTags: tagIds }))}
      />
      <CpvPickerModal
        visible={cpvPickerOpen}
        initial={adHoc.cpvPrefixes}
        onClose={() => setCpvPickerOpen(false)}
        onApply={(p) => setAdHoc((prev) => ({ ...prev, cpvPrefixes: p }))}
      />
      <ZadavatelPickerModal
        visible={zadavatelPickerOpen}
        initial={adHoc.zadavatele}
        onClose={() => setZadavatelPickerOpen(false)}
        onApply={(z) => setAdHoc((prev) => ({ ...prev, zadavatele: z }))}
      />
      <SortPickerModal
        visible={sortPickerOpen}
        value={sort}
        onClose={() => setSortPickerOpen(false)}
        onPick={setSort}
      />
      <SaveFilterModal
        visible={saveFilterOpen}
        adHoc={adHoc}
        onClose={() => setSaveFilterOpen(false)}
        onSaved={(newId) => {
          setActiveFilterId(newId);
          setAdHoc(EMPTY_AD_HOC);
          setAdHocOpen(false);
        }}
      />
      <GuideModal visible={guideOpen} onClose={() => setGuideOpen(false)} />

      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <Text style={styles.title}>{t("matches", "title")}</Text>
          <View style={styles.headerControls}>
            <FilterPicker
              filters={filters}
              activeId={activeFilterId}
              count={totalCount}
              onPick={(fid) => {
                // Výběr trvalého filtru (i ✕ = návrat na Všechny) NAHRAZUJE
                // dočasný ad-hoc filtr — nekombinovat; jinak po ✕ zůstane v
                // chipech kopie kritérií a seznam vypadá „nerefreshnutý".
                setActiveFilterId(fid);
                setAdHoc(EMPTY_AD_HOC);
                setAdHocOpen(false);
              }}
              onAdd={() => router.push("/filter/new")}
              onEdit={(fid) => router.push({ pathname: "/filter/[id]", params: { id: fid } })}
              onDelete={(fid) => deleteFilter.mutate(fid)}
            />
            <Pressable
              onPress={() => {
                const willOpen = !adHocOpen;
                // Když otevíráme a máme aktivní filter + prázdný adhoc, načteme
                // hodnoty filtru do chipů (user vidí current state, může editovat).
                if (willOpen && activeFilterId && !isAdHocActive(adHoc)) {
                  const f = filters.find((x) => x.id === activeFilterId);
                  if (f) {
                    setAdHoc({
                      regions: f.regions ?? [],
                      minValue: f.minValue,
                      maxValue: f.maxValue,
                      includeUnknownValue: f.includeUnknownValue ?? true,
                      deadlineFrom: null,
                      deadlineTo: null,
                      cpvPrefixes: f.categories ?? [],
                      industryTags: f.industryTags ?? [],
                      zadavatele: (f.zadavatelIcos ?? []).map((ico) => ({ ico, nazev: ico })),
                    });
                  }
                }
                setAdHocOpen(willOpen);
              }}
              hitSlop={6}
              style={({ pressed }) => [
                styles.adHocBtn,
                (adHocOpen || isAdHocActive(adHoc)) && styles.adHocBtnActive,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text
                style={[
                  styles.adHocIcon,
                  (adHocOpen || isAdHocActive(adHoc)) && styles.adHocIconActive,
                ]}
              >
                ☰
              </Text>
            </Pressable>
          </View>
        </View>
        <View style={styles.searchRow}>
          <TextInput
            value={searchInput}
            onChangeText={setSearchInput}
            placeholder={t("matches", "matchesSearchPlaceholder")}
            placeholderTextColor={colors.textFaint}
            style={[styles.searchInput, { flex: 1 }]}
            autoCapitalize="none"
            autoCorrect={false}
          />
          {searchInput.length > 0 && (
            <Pressable
              onPress={() => setSearchInput("")}
              hitSlop={10}
              style={({ pressed }) => [
                styles.searchClearBtn,
                pressed && { opacity: 0.6 },
              ]}
            >
              <Text style={styles.searchClearText}>×</Text>
            </Pressable>
          )}
          <Pressable
            onPress={() => setSortPickerOpen(true)}
            hitSlop={6}
            style={({ pressed }) => [
              styles.adHocBtn,
              sort !== "newest" && styles.adHocBtnActive,
              pressed && { opacity: 0.7 },
            ]}
          >
            <Text
              style={[
                styles.adHocIcon,
                sort !== "newest" && styles.adHocIconActive,
              ]}
            >
              ⇅
            </Text>
          </Pressable>
        </View>
        <View style={styles.druhRow}>
          {(["zakazky", "systemy"] as const).map((d) => (
            <Pressable
              key={d}
              onPress={() => {
                setDruh(d);
                if (d === "systemy") setNewBatch(null);
              }}
              accessibilityRole="tab"
              accessibilityState={{ selected: druh === d }}
              hitSlop={6}
              style={[styles.druhTab, druh === d && styles.druhTabActive]}
            >
              <Text style={[styles.druhText, druh === d && styles.druhTextActive]} numberOfLines={1}>
                {t("nakupniSystem", d === "zakazky" ? "tabZakazky" : "tabSystemy")}
              </Text>
            </Pressable>
          ))}
        </View>
        {adHocOpen && (
          <View style={styles.adHocPanel}>
            <Pressable
              onPress={() => setRegionPickerOpen(true)}
              style={({ pressed }) => [
                styles.adHocChip,
                adHoc.regions.length > 0 && styles.adHocChipActive,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text
                style={[
                  styles.adHocChipText,
                  adHoc.regions.length > 0 && styles.adHocChipTextActive,
                ]}
              >
                {regionChipLabel(adHoc.regions, t, locale)}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setValuePickerOpen(true)}
              style={({ pressed }) => [
                styles.adHocChip,
                (adHoc.minValue != null || adHoc.maxValue != null) && styles.adHocChipActive,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text
                style={[
                  styles.adHocChipText,
                  (adHoc.minValue != null || adHoc.maxValue != null) &&
                    styles.adHocChipTextActive,
                ]}
              >
                {valueChipLabel(adHoc.minValue, adHoc.maxValue, t)}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setDeadlinePickerOpen(true)}
              style={({ pressed }) => [
                styles.adHocChip,
                (adHoc.deadlineFrom || adHoc.deadlineTo) && styles.adHocChipActive,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text
                style={[
                  styles.adHocChipText,
                  (adHoc.deadlineFrom || adHoc.deadlineTo) && styles.adHocChipTextActive,
                ]}
              >
                {deadlineChipLabel(adHoc.deadlineFrom, adHoc.deadlineTo, t)}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setCategoryPickerOpen(true)}
              style={({ pressed }) => [
                styles.adHocChip,
                adHoc.industryTags.length > 0 && styles.adHocChipActive,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text
                style={[
                  styles.adHocChipText,
                  adHoc.industryTags.length > 0 && styles.adHocChipTextActive,
                ]}
              >
                {adHoc.industryTags.length > 0
                  ? t("filters", "chipCategoryN", { count: String(adHoc.industryTags.length) })
                  : t("filters", "chipCategory")}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setCpvPickerOpen(true)}
              style={({ pressed }) => [
                styles.adHocChip,
                adHoc.cpvPrefixes.length > 0 && styles.adHocChipActive,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text
                style={[
                  styles.adHocChipText,
                  adHoc.cpvPrefixes.length > 0 && styles.adHocChipTextActive,
                ]}
              >
                {adHoc.cpvPrefixes.length > 0
                  ? t("filters", "chipCpvN", { count: String(adHoc.cpvPrefixes.length) })
                  : t("filters", "chipCpv")}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setZadavatelPickerOpen(true)}
              style={({ pressed }) => [
                styles.adHocChip,
                adHoc.zadavatele.length > 0 && styles.adHocChipActive,
                pressed && { opacity: 0.7 },
              ]}
            >
              <Text
                style={[
                  styles.adHocChipText,
                  adHoc.zadavatele.length > 0 && styles.adHocChipTextActive,
                ]}
              >
                {adHoc.zadavatele.length === 1
                  ? adHoc.zadavatele[0].nazev
                  : adHoc.zadavatele.length > 1
                    ? t("filters", "chipZadavatelN", { count: String(adHoc.zadavatele.length) })
                    : t("filters", "chipZadavatel")}
              </Text>
            </Pressable>
            {isAdHocActive(adHoc) && (
              <>
                <Pressable
                  onPress={() => setAdHoc(EMPTY_AD_HOC)}
                  style={({ pressed }) => [styles.adHocClearChip, pressed && { opacity: 0.7 }]}
                >
                  <Text style={styles.adHocClearChipText}>{t("matches", "adHocClear")}</Text>
                </Pressable>
                <Pressable
                  onPress={() => setSaveFilterOpen(true)}
                  style={({ pressed }) => [
                    styles.adHocChip,
                    styles.adHocSaveChip,
                    pressed && { opacity: 0.7 },
                  ]}
                >
                  <Text style={styles.adHocSaveChipText}>{t("filters", "chipSave")}</Text>
                </Pressable>
              </>
            )}
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

function EmptyState({
  styles,
  title,
  body,
}: {
  styles: ReturnType<typeof makeStyles>;
  title: string;
  body: string;
}) {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyBody}>{body}</Text>
    </View>
  );
}


const makeStyles = (colors: Colors) =>
  StyleSheet.create({
    safe: { flex: 1, backgroundColor: colors.bg },
    // Hlavička je v JSX POSLEDNÍ (list první kvůli iOS scroll-to-top), vizuálně nahoře.
    reverse: { flexDirection: "column-reverse" },
    newBatchBanner: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: spacing.sm,
      backgroundColor: colors.accent,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      marginBottom: spacing.md,
    },
    newBatchText: { flex: 1, color: colors.accentForeground, fontSize: fontSize.sm, fontWeight: "600" },
    druhRow: { flexDirection: "row", gap: spacing.lg, marginTop: spacing.sm },
    druhTab: { paddingBottom: spacing.xs, borderBottomWidth: 2, borderBottomColor: "transparent", flexShrink: 1 },
    druhTabActive: { borderBottomColor: colors.text },
    druhText: { fontSize: fontSize.sm, fontWeight: "600", color: colors.textMuted },
    druhTextActive: { color: colors.text },
    noFilterBanner: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.md,
      padding: spacing.md,
      marginBottom: spacing.md,
      gap: spacing.xs,
    },
    noFilterTitle: { color: colors.text, fontSize: fontSize.base, fontWeight: "700" },
    noFilterBody: { color: colors.textSubtle, fontSize: fontSize.sm, lineHeight: 20 },
    noFilterCta: {
      alignSelf: "flex-start",
      marginTop: spacing.sm,
      backgroundColor: colors.accent,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
    },
    noFilterCtaText: { color: colors.accentForeground, fontSize: fontSize.sm, fontWeight: "700" },
    newBatchAction: { color: colors.accentForeground, fontSize: fontSize.sm, fontWeight: "700", textDecorationLine: "underline" },
    header: { paddingHorizontal: spacing.xl, paddingTop: spacing.lg, paddingBottom: spacing.md },
    // Title + filter picker na jednom řádku; když se nevejdou (např. DE
    // "Ausschreibungen" + "Alle Ausschreibungen · N"), picker se zalomí pod
    // nadpis a marginLeft:auto ho drží zarovnaný doprava.
    headerTopRow: { flexDirection: "row", flexWrap: "wrap", alignItems: "center", columnGap: spacing.sm, rowGap: spacing.sm },
    headerControls: { flexDirection: "row", alignItems: "center", gap: spacing.xs, marginLeft: "auto" },
    adHocBtn: {
      width: 36,
      height: 36,
      borderRadius: 18,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
      alignItems: "center",
      justifyContent: "center",
    },
    adHocBtnActive: { backgroundColor: colors.accent, borderColor: colors.accent },
    adHocIcon: { fontSize: 18, color: colors.text, fontWeight: "700", lineHeight: 18 },
    adHocIconActive: { color: colors.accentForeground },
    title: { fontSize: fontSize.xxl, fontWeight: "700", color: colors.text, letterSpacing: -0.5, flexShrink: 1 },
    searchRow: {
      flexDirection: "row",
      alignItems: "center",
      marginTop: spacing.md,
      gap: spacing.sm,
    },
    searchSpinner: { marginLeft: spacing.xs },
    searchClearBtn: {
      width: 26,
      height: 26,
      borderRadius: 13,
      backgroundColor: colors.textSubtle,
      alignItems: "center",
      justifyContent: "center",
      marginLeft: spacing.xs,
    },
    searchClearText: {
      color: colors.bg,
      fontSize: 18,
      lineHeight: 20,
      fontWeight: "700",
    },
    adHocPanel: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: spacing.sm,
      marginTop: spacing.md,
    },
    adHocChip: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radius.full,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.card,
    },
    adHocChipActive: { backgroundColor: colors.accent, borderColor: colors.accent },
    adHocChipText: { fontSize: fontSize.xs, color: colors.text, fontWeight: "500" },
    adHocChipTextActive: { color: colors.accentForeground, fontWeight: "600" },
    adHocClearChip: {
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      borderRadius: radius.full,
      borderWidth: 1,
      borderStyle: "dashed",
      borderColor: colors.border,
    },
    adHocClearChipText: { fontSize: fontSize.xs, color: colors.textSubtle, fontWeight: "500" },
    adHocSaveChip: { backgroundColor: colors.success, borderColor: colors.success },
    adHocSaveChipText: { fontSize: fontSize.xs, color: colors.accentForeground, fontWeight: "600" },
    searchInput: {
      backgroundColor: colors.card,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: radius.md,
      paddingHorizontal: spacing.md,
      paddingVertical: spacing.sm,
      fontSize: fontSize.sm,
      color: colors.text,
    },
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
    cardHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing.sm },
    cardFilter: { fontSize: fontSize.xs, color: colors.textSubtle, fontWeight: "500", flex: 1 },
    titleRow: { flexDirection: "row", alignItems: "flex-start", gap: spacing.sm },
    priceTag: { flexDirection: "row", alignItems: "center", gap: spacing.xs, paddingTop: 2 },
    priceText: { fontSize: fontSize.sm, color: colors.text, fontWeight: "600" },
    newDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: colors.link },
    cardTitle: { fontSize: fontSize.base, fontWeight: "600", color: colors.text, lineHeight: 22, flex: 1 },
    cardActions: {
      flexDirection: "row",
      justifyContent: "flex-end",
      gap: spacing.lg,
      marginTop: spacing.md,
      paddingTop: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.border,
    },
    actionBtn: { paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
    actionIcon: { fontSize: 22, color: colors.textSubtle },
    actionIconStarred: { color: "#F59E0B" },
    cardMeta: { marginTop: spacing.md },
    cardMetaText: { fontSize: fontSize.xs, color: colors.textMuted, marginBottom: spacing.xs },
    cardMetaSub: { fontSize: fontSize.xs, color: colors.textSubtle },
    empty: { alignItems: "center", paddingVertical: spacing.xxl * 2 },
    emptyTitle: { fontSize: fontSize.base, fontWeight: "600", color: colors.text, marginBottom: spacing.sm },
    emptyBody: { fontSize: fontSize.sm, color: colors.textSubtle, textAlign: "center", paddingHorizontal: spacing.xl },
    entitlementEmpty: { flex: 1, alignItems: "center", justifyContent: "center", paddingHorizontal: spacing.xl },
    entitlementTitle: { fontSize: fontSize.base, fontWeight: "600", color: colors.text, marginBottom: spacing.sm, textAlign: "center" },
    entitlementBody: { fontSize: fontSize.sm, color: colors.textSubtle, textAlign: "center", lineHeight: 20 },
    loadingState: { paddingVertical: spacing.xxl, paddingHorizontal: spacing.xl, alignItems: "center" },
    loadingEmoji: { fontSize: 48, marginBottom: spacing.md },
    loadingTitle: { fontSize: fontSize.base, fontWeight: "600", color: colors.text, marginBottom: spacing.xs },
    loadingBody: { fontSize: fontSize.sm, color: colors.textSubtle, textAlign: "center" },
  });
