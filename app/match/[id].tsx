import { useEffect, useMemo, useState, useRef } from "react";
import { ActivityIndicator, Alert, KeyboardAvoidingView, Modal, Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Stack, useLocalSearchParams, useRouter, type Router } from "expo-router";
import { HeaderBackButton } from "@react-navigation/elements";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import * as WebBrowser from "expo-web-browser";
import { endpoints, type LeadMatchRow, type TenderDocument } from "@/lib/endpoints";
import { useTheme } from "@/lib/theme-context";
import { fontSize, radius, spacing, type Colors } from "@/constants/theme";
import {
  iconForKind,
  cleanTedDocName,
  inferDocExt,
  inferDocKind,
  openTenderDocument,
} from "@/lib/tender-doc-viewer";
import { useI18n } from "@/lib/i18n";
import { ApiError } from "@/lib/api";
import AiOpenSheet from "@/components/AiOpenSheet";

// Jazyk(y) země zakázky (ISO country → app locales). Země bez UI jazyka
// (SE/NO/FI/DK…) překlad nabízejí vždy.
const COUNTRY_LANGS: Record<string, string[]> = {
  CZ: ["cs"],
  SK: ["sk"],
  DE: ["de"],
  AT: ["de"],
  CH: ["de", "fr", "it"],
  PL: ["pl"],
  NL: ["nl"],
  BE: ["nl", "fr"],
  FR: ["fr"],
  IT: ["it"],
  ES: ["es"],
  JP: ["ja"],
  GB: ["en"],
  IE: ["en"],
};

export default function MatchDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const qc = useQueryClient();
  const { colors } = useTheme();
  const { t, locale } = useI18n();
  const styles = useMemo(() => makeStyles(colors), [colors]);

  // Primárně tahá z cache /matches. Pokud cache nemá řádek (deep link z push
  // notif, nebo cache vypadla), fallback fetchne celý list a najde.
  // Cache tvar: useInfiniteQuery má { pages: [{matches,...}] }; useQuery má
  // { matches: [...] }. Akceptujeme oba.
  type CachedShape =
    | { pages: Array<{ matches: LeadMatchRow[] }>; pageParams: unknown[] }
    | { matches: LeadMatchRow[] };
  const allCached = qc
    .getQueriesData<CachedShape>({ queryKey: ["matches"] })
    .flatMap(([, data]) => {
      if (!data) return [] as LeadMatchRow[];
      if ("pages" in data) return data.pages.flatMap((p) => p.matches);
      if ("matches" in data) return data.matches;
      return [] as LeadMatchRow[];
    });
  const cached = allCached.find((m) => m.matchId === id) ?? null;

  const fallback = useQuery({
    queryKey: ["matches", "fallback-for-detail"],
    queryFn: () => endpoints.myMatches(),
    enabled: !cached && !!id,
    staleTime: 0,
  });

  const zeSeznamu = cached ?? fallback.data?.matches.find((m) => m.matchId === id) ?? null;

  // Odkaz `live-<tenderId>` míří na zakázku, kterou uživatel nemusí mít mezi
  // shodami (marketing capture, Reporty, admin). Když ji seznam nezná, dotáhne
  // se detail zakázky napřímo.
  const zivaZakazka = /^live-(\d+)$/.exec(String(id ?? ""));
  const zivy = useQuery({
    queryKey: ["match-live", zivaZakazka?.[1] ?? ""],
    queryFn: () => endpoints.liveTenderDetail(Number(zivaZakazka![1])),
    // U nákupního systému se detail čte vždy, výzvy v něm seznam nenese.
    enabled: !!zivaZakazka && (zeSeznamu ? zeSeznamu.tender.typZaznamu === "DNS" : !fallback.isLoading && !fallback.isFetching),
    staleTime: 60_000,
    retry: false,
  });

  const match = zeSeznamu ?? zivy.data ?? null;

  const markViewed = useMutation({
    mutationFn: (matchId: string) => endpoints.markViewed(matchId),
    // „Viděno“ se zapíše rovnou do načtených seznamů. Dřív se kvůli tomu znovu stahoval celý
    // seznam (všechny načtené stránky) a po návratu z detailu seznam odskočil nahoru.
    onSuccess: (_d, matchId) => {
      const ted = new Date().toISOString();
      const oznac = (m: LeadMatchRow) => (m.matchId === matchId && !m.viewedAt ? { ...m, viewedAt: ted } : m);
      qc.setQueriesData<CachedShape>({ queryKey: ["matches"] }, (data) => {
        if (!data) return data;
        if ("pages" in data) return { ...data, pages: data.pages.map((p) => ({ ...p, matches: p.matches.map(oznac) })) };
        if ("matches" in data) return { ...data, matches: data.matches.map(oznac) };
        return data;
      });
    },
  });

  const [emailing, setEmailing] = useState(false);
  const [reporting, setReporting] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportDetail, setReportDetail] = useState("");
  // Překlad zakázky do jazyka UI (10/měs. zdarma, pak z AI konta; server cachuje).
  const [translation, setTranslation] = useState<{ title: string; description: string | null } | null>(null);
  const [showTranslation, setShowTranslation] = useState(true);
  const [translateBusy, setTranslateBusy] = useState(false);
  const [translatePending, setTranslatePending] = useState(false);
  const translatePokusy = useRef(0);
  const [aiSheetOpen, setAiSheetOpen] = useState(false);
  const [translateQuota, setTranslateQuota] = useState<{
    remainingFree: number;
    price: number;
    currency: string;
    alreadyTranslated: boolean;
  } | null>(null);

  const tenderId = match?.tender.id ?? null;
  const tenderCountry = match?.tender.country ?? null;
  // Jazyk(y) země zakázky — při shodě s UI locale se překlad nenabízí.
  const countryLangs =
    tenderCountry != null
      ? (COUNTRY_LANGS[tenderCountry] ?? [])
      : null;
  const wantsTranslation = countryLangs != null && !countryLangs.includes(locale);

  async function translateTender() {
    if (!tenderId || translateBusy) return;
    setTranslateBusy(true);
    try {
      const res = await endpoints.translateTender(tenderId, locale);
      if (res.pending) {
        // Překlad připravuje server; zeptáme se znovu (viz efekt níže).
        setTranslatePending(true);
        return;
      }
      setTranslatePending(false);
      setTranslation({ title: res.title, description: res.description });
      setShowTranslation(true);
      setTranslateQuota((q) =>
        q ? { ...q, remainingFree: res.remainingFree, alreadyTranslated: true } : q,
      );
    } catch (err) {
      const insufficient = err instanceof ApiError && err.status === 402;
      Alert.alert(
        insufficient
          ? t("matchDetail", "translateInsufficientTitle")
          : t("matchDetail", "errorTitle"),
        insufficient
          ? t("matchDetail", "translateInsufficientBody")
          : t("matchDetail", "translateFailed"),
      );
    } finally {
      setTranslateBusy(false);
    }
  }

  // Čekající ruční překlad: zeptat se znovu každých 20 s, nejdéle 10 minut.
  useEffect(() => {
    if (!translatePending || translation || translateBusy) return;
    if (translatePokusy.current >= 30) return;
    const tm = setTimeout(() => {
      translatePokusy.current += 1;
      void translateTender();
    }, 20_000);
    return () => clearTimeout(tm);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [translatePending, translation, translateBusy]);

  const wantsQuota = wantsTranslation && tenderId != null;
  useEffect(() => {
    if (!wantsQuota || !tenderId) return;
    let cancelled = false;
    (async () => {
      try {
        const q = await endpoints.translateTenderQuota(tenderId, locale);
        if (cancelled) return;
        setTranslateQuota(q);
        // Už dřív přeloženou zakázku rovnou obnovíme (repeat = zdarma, z cache).
        if (q.ready?.title) {
          // Překlad připravený předem: rovnou zobrazit, bez kvóty.
          setTranslation({ title: q.ready.title, description: q.ready.description ?? null });
          if (q.preferOriginal) setShowTranslation(false);
        } else if (q.alreadyTranslated) {
          const res = await endpoints.translateTender(tenderId, locale);
          if (!cancelled && !res.pending) setTranslation({ title: res.title, description: res.description });
        }
      } catch {
        /* hint není kritický */
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wantsQuota, tenderId, locale]);

  async function sendSummary() {
    if (!match || emailing) return;
    setEmailing(true);
    try {
      const res = await endpoints.emailTenderSummary(match.tender.id);
      Alert.alert(
        t("matchDetail", "emailSentTitle"),
        t("matchDetail", "emailSentBody", { email: res.email }),
      );
    } catch (err) {
      Alert.alert(
        t("matchDetail", "errorTitle"),
        err instanceof Error ? err.message : t("matchDetail", "emailFailed"),
      );
    } finally {
      setEmailing(false);
    }
  }

  function reportInvalid() {
    if (!match || reporting) return;
    setReportDetail("");
    setReportModalOpen(true);
  }

  async function submitReport() {
    if (!match || reporting) return;
    setReporting(true);
    try {
      const detail = reportDetail.trim();
      const odeslat = () =>
        endpoints.submitFeedback({
          kind: "WRONG_TENDER",
          tenderId: String(match.tender.id),
          message:
            `Neplatná zakázka — tender #${match.tender.id}\n${match.tender.title}\n${match.tender.url}` +
            (detail ? `\n\nUpřesnění uživatele: ${detail}` : ""),
        });
      try {
        await odeslat();
      } catch (e) {
        // 9. 9. 2026: hlášení padalo na přechodné chybě serveru (databáze vyčerpala
        // spojení, 500). Zpráva se přitom neuloží, takže jeden pokus navíc je bezpečný
        // a uživatel o hlášení nepřijde. Chyby 4xx (validace) se neopakují.
        if (!(e instanceof ApiError) || e.status < 500) throw e;
        await new Promise((r) => setTimeout(r, 1500));
        await odeslat();
      }
      setReportModalOpen(false);
      Alert.alert(
        t("matchDetail", "emailSentTitle"),
        t("matchDetail", "reportInvalidSent"),
      );
    } catch (err) {
      Alert.alert(
        t("matchDetail", "errorTitle"),
        err instanceof ApiError
          ? err.message
          : t("matchDetail", "reportInvalidFailed"),
      );
    } finally {
      setReporting(false);
    }
  }

  useEffect(() => {
    // Auto-mark viewed při otevření detailu (jen poprvé). Synthetic IDs
    // (live-{tenderId}) z live searche nemají leadMatch řádek — skip.
    if (
      match &&
      !match.viewedAt &&
      !markViewed.isPending &&
      !match.matchId.startsWith("live-")
    ) {
      markViewed.mutate(match.matchId);
    }
  }, [match, markViewed]);

  async function openInBrowser() {
    if (!match) return;
    await WebBrowser.openBrowserAsync(match.tender.url);
  }

  if (!match) {
    if (fallback.isLoading || fallback.isFetching || zivy.isLoading || zivy.isFetching) {
      return (
        <SafeAreaView style={styles.safe}>
          <Stack.Screen
            options={{
              title: t("matchDetail", "title"),
              headerShown: true,
              headerBackTitle: t("matchDetail", "back"),
            }}
          />
          <View style={styles.notFound}>
            <ActivityIndicator color={colors.textSubtle} />
          </View>
        </SafeAreaView>
      );
    }
    return (
      <SafeAreaView style={styles.safe}>
        <Stack.Screen
          options={{
            title: t("matchDetail", "title"),
            headerShown: true,
            headerBackTitle: t("matchDetail", "back"),
          }}
        />
        <View style={styles.notFound}>
          <Text style={styles.notFoundTitle}>{t("matchDetail", "notFoundTitle")}</Text>
          <Text style={styles.notFoundBody}>{t("matchDetail", "notFoundBody")}</Text>
          <Pressable onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.backBtnText}>{t("matchDetail", "back")}</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  const tender = match.tender;
  const vyzvy = zivy.data?.tender.vyzvy;
  const jeSystem = tender.typZaznamu === "DNS" || tender.typZaznamu === "KVALIFIKACE";
  return (
    <SafeAreaView style={styles.safe} edges={["bottom"]}>
      <Stack.Screen
        options={{
          title: "",
          headerShown: true,
          headerBackTitle: t("matchDetail", "back"),
          headerStyle: { backgroundColor: colors.bg },
          headerTintColor: colors.text,
          headerTitleStyle: { fontSize: fontSize.sm, fontWeight: "600" },
          // Explicit headerLeft přes router.back() — defaultní iOS back button
          // občas nereaguje na tap (expo-router quirk u screen mimo declared
          // root stack), tlačítko vypadá identicky jako swipe-back gesture.
          headerLeft: () => (
            <HeaderBackButton
              tintColor={colors.text}
              label={t("matchDetail", "back")}
              displayMode="default"
              onPress={() => (router.canGoBack() ? router.back() : router.replace("/(tabs)/matches"))}
            />
          ),
          headerRight: () => (
            <View style={styles.headerActions}>
              <Pressable
                onPress={sendSummary}
                hitSlop={6}
                disabled={emailing}
                style={({ pressed }) => [
                  styles.headerBtn,
                  emailing && { opacity: 0.5 },
                  pressed && !emailing && { opacity: 0.7 },
                ]}
              >
                {emailing ? (
                  <ActivityIndicator size="small" color={colors.text} />
                ) : (
                  <Text style={styles.headerBtnText}>{t("matchDetail", "btnEmail")}</Text>
                )}
              </Pressable>
              <Pressable
                onPress={openInBrowser}
                hitSlop={6}
                style={({ pressed }) => [
                  styles.headerBtn,
                  styles.headerBtnPrimary,
                  pressed && { opacity: 0.85 },
                ]}
              >
                <Text style={styles.headerBtnTextPrimary}>{t("matchDetail", "btnOpenPortal")}</Text>
              </Pressable>
            </View>
          ),
        }}
      />
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>
          {showTranslation && translation ? translation.title : tender.title}
        </Text>
        {tender.contractingAuthority?.name && (
          <Text style={styles.subtitle}>{tender.contractingAuthority.name}</Text>
        )}
        {(() => {
          const ca = tender.contractingAuthority;
          if (!ca) return null;
          const region = [ca.district, ca.region].filter(Boolean).join(", ") || null;
          const parts = [
            ca.ico ? t("matchDetail", "icoLine", { ico: ca.ico }) : null,
            region,
          ].filter(Boolean);
          if (parts.length === 0) return null;
          return <Text style={styles.subtitleSub}>{parts.join(" · ")}</Text>;
        })()}

        {tender.typZaznamu && tender.typZaznamu !== "ZAKAZKA" ? (
          <View style={styles.systemBox}>
            <Text style={styles.systemText}>
              {tender.typZaznamu === "VYZVA_V_DNS"
                ? t("nakupniSystem", "vyzvaInfo")
                : [
                    t("nakupniSystem", tender.typZaznamu === "DNS" ? "infoDns" : "infoKvalifikace"),
                    tender.systemPrvniLhutaAt
                      ? t("nakupniSystem", new Date(tender.systemPrvniLhutaAt).getTime() < Date.now() ? "infoPrvniMinula" : "infoPrvniBude", { date: formatDate(tender.systemPrvniLhutaAt) })
                      : null,
                  ].filter(Boolean).join(" ")}
            </Text>
            {tender.systemId ? (
              <Pressable onPress={() => router.push({ pathname: "/match/[id]", params: { id: `live-${tender.systemId}` } })}>
                <Text style={styles.systemLink}>{t("nakupniSystem", "vyzvaSystem")}</Text>
              </Pressable>
            ) : null}
            {vyzvy?.length ? (
              <View style={{ gap: spacing.xs }}>
                <Text style={[styles.systemText, { fontWeight: "600" }]}>{t("nakupniSystem", "vyzvyNadpis")}</Text>
                <Text style={styles.systemText}>{t("nakupniSystem", "vyzvyPozn")}</Text>
                {vyzvy.map((v) => (
                  <Pressable key={v.id} onPress={() => router.push({ pathname: "/match/[id]", params: { id: `live-${v.id}` } })}>
                    <Text style={styles.systemLink}>
                      {v.title}{v.deadlineAt ? ` · ${formatDate(v.deadlineAt)}` : ""}
                    </Text>
                  </Pressable>
                ))}
              </View>
            ) : null}
          </View>
        ) : null}
        {translatePending && !translation ? (
          <Text style={styles.translateHint}>{t("matchDetail", "translatePending")}</Text>
        ) : null}
        {wantsTranslation && !translation && (
          <Pressable
            onPress={translateTender}
            disabled={translateBusy}
            style={({ pressed }) => [
              styles.translateBtn,
              (pressed || translateBusy) && { opacity: 0.7 },
            ]}
          >
            {translateBusy ? (
              <ActivityIndicator size="small" color={colors.text} />
            ) : (
              <Text style={styles.translateBtnText}>
                {t("matchDetail", "translateBtn")}
                {translateQuota && !translateQuota.alreadyTranslated && (
                  <Text style={styles.translateHint}>
                    {"  "}
                    {translateQuota.remainingFree > 0
                      ? t("matchDetail", "translateFreeLeft", {
                          count: translateQuota.remainingFree,
                        })
                      : t("matchDetail", "translatePriceHint", {
                          price: `${translateQuota.price} ${translateQuota.currency}`,
                        })}
                  </Text>
                )}
              </Text>
            )}
          </Pressable>
        )}
        {translation && (
          <View style={styles.translateToggleRow}>
            <Pressable
              onPress={() => setShowTranslation(false)}
              style={[styles.translateToggle, !showTranslation && styles.translateToggleActive]}
            >
              <Text
                style={[
                  styles.translateToggleText,
                  !showTranslation && styles.translateToggleTextActive,
                ]}
              >
                {t("matchDetail", "translateOriginal")}
              </Text>
            </Pressable>
            <Pressable
              onPress={() => setShowTranslation(true)}
              style={[styles.translateToggle, showTranslation && styles.translateToggleActive]}
            >
              <Text
                style={[
                  styles.translateToggleText,
                  showTranslation && styles.translateToggleTextActive,
                ]}
              >
                🌐 {t("matchDetail", "translateTranslated")}
              </Text>
            </Pressable>
          </View>
        )}

        {(() => {
          const desc =
            showTranslation && translation?.description
              ? translation.description
              : tender.description;
          if (!desc || desc.trim().length === 0) return null;
          return (
            <View style={styles.descSection}>
              <Text style={styles.sectionLabel}>{t("matchDetail", "descLabel")}</Text>
              <Text style={styles.descText}>{desc}</Text>
              {showTranslation && translation && (
                <Text style={styles.translateNote} onPress={() => WebBrowser.openBrowserAsync(tender.url)}>
                  {t("matchDetail", "translateNote", { portal: (tender.url.match(/^https?:\/\/(?:www\.)?([^/]+)/) ?? [])[1] ?? tender.portalType ?? "" })}
                </Text>
              )}
            </View>
          );
        })()}

        <View style={styles.metaGrid}>
          {(tender.deadlineAt || tender.publishedAt) && (
            <View style={styles.metaRow}>
              {tender.deadlineAt && (
                <View style={{ flex: 1 }}>
                  <MetaCell
                    styles={styles}
                    label={jeSystem ? t("nakupniSystem", "platiDo") : t("matchDetail", "deadlineLabel")}
                    value={jeSystem && !tender.systemPlatiDo ? t("nakupniSystem", "prihlasitPrubezne") : formatDate((jeSystem && tender.systemPlatiDo) || tender.deadlineAt)}
                    accent
                  />
                </View>
              )}
              {tender.publishedAt && (
                <View style={{ flex: 1 }}>
                  <MetaCell
                    styles={styles}
                    label={t("matchDetail", "publishedLabel")}
                    value={formatDate(tender.publishedAt)}
                  />
                </View>
              )}
            </View>
          )}
          {tender.estimatedValue ? (
            <MetaCell
              styles={styles}
              label={tender.estimatedValueZDokumentace
                ? `${t("matchDetail", "valueLabel")} · ${t("matchDetail", "valueFromDocs")}`
                : t("matchDetail", "valueLabel")}
              value={formatMoney(tender.estimatedValue, tender.currency)}
              onPress={tender.estimatedValueZDokumentace
                ? () => {
                    const z = tender.estimatedValueZDokumentace!;
                    Alert.alert(
                      t("matchDetail", "valueFromDocs"),
                      [t("matchDetail", "valueFromDocsHint"), z.doc, z.evidence ? `„${z.evidence}“` : ""].filter(Boolean).join("\n\n"),
                    );
                  }
                : undefined}
            />
          ) : null}
        </View>

        {(() => {
          // AI akce jen tam, kde máme reálné podklady: ne JEN TED notice PDF (25 jazykových
          // mutací oznámení) a ne přílohy, které jsou jen na portálu zadavatele (onPortal) —
          // ty server nestahuje. Zakázky bez příloh nechávám (analysis endpoint má vlastní guard).
          const dcs = tender.documents ?? [];
          const usable = dcs.some((d) => !d.onPortal && !d.url.includes("ted.europa.eu"));
          if (dcs.length > 0 && !usable) return null;
          return (
        <View style={styles.aiSection}>
          <Text style={styles.sectionLabel}>{t("matchDetail", "aiSectionLabel")}</Text>
          <Pressable
            onPress={() =>
              router.push({ pathname: "/tender/[id]/analysis", params: { id: String(tender.id), title: tender.title } })
            }
            style={({ pressed }) => [styles.aiBtn, pressed && { opacity: 0.85 }]}
          >
            <Text style={styles.aiBtnIcon}>🤖</Text>
            <Text style={styles.aiBtnText}>{t("matchDetail", "btnAiAnalysis")}</Text>
            <Text style={styles.docChevron}>›</Text>
          </Pressable>
          <Pressable
            onPress={() =>
              router.push({ pathname: "/tender/[id]/doc-prep", params: { id: String(tender.id), title: tender.title } })
            }
            style={({ pressed }) => [styles.aiBtn, pressed && { opacity: 0.85 }]}
          >
            <Text style={styles.aiBtnIcon}>📄</Text>
            <Text style={styles.aiBtnText}>{t("matchDetail", "btnAiDocPrep")}</Text>
            <Text style={styles.docChevron}>›</Text>
          </Pressable>
          {/* Cizí asistent (ChatGPT, Claude, Gemini…): zakázka odchází jako tokenovaný balíček, viz AiOpenSheet */}
          <Pressable onPress={() => setAiSheetOpen(true)} style={({ pressed }) => [styles.aiBtn, pressed && { opacity: 0.85 }]}>
            <Text style={styles.aiBtnIcon}>✨</Text>
            <Text style={styles.aiBtnText}>{t("aiShare", "btnOpen")}</Text>
            <Text style={styles.docChevron}>›</Text>
          </Pressable>
          <AiOpenSheet visible={aiSheetOpen} tenderId={tender.id} onClose={() => setAiSheetOpen(false)} />
        </View>
          );
        })()}

        {(() => {
          const docs = tender.documents ?? [];
          // Přílohy, které jsou jen na portálu zadavatele (převodník vasedio zrušen 8. 10. 2026):
          // „login" = portál vyžaduje účet. Kommersannons dává dokumenty jen po vyjádření zájmu
          // → zakázka bez příloh se chová jako „po přihlášení".
          const portalKind: "portal" | "login" | null = docs.some((d) => d.onPortal === "login")
            ? "login"
            : docs.some((d) => d.onPortal)
              ? "portal"
              : docs.length === 0 && tender.portalType === "se-kommers"
                ? "login"
                : null;
          if (docs.length === 0 && !portalKind) return null;
          return (
            <View style={styles.docsSection}>
              <Text style={styles.sectionLabel}>
                {t("matchDetail", "documentsLabel", { count: docs.length })}
              </Text>
              {portalKind ? (
                <View style={styles.docsPortalNote}>
                  <Text style={styles.docsPortalText}>
                    {t("matchDetail", portalKind === "login" ? "docsOnPortalLogin" : "docsOnPortal")}
                  </Text>
                  <Pressable
                    onPress={() => WebBrowser.openBrowserAsync(tender.url)}
                    style={({ pressed }) => [styles.docsPortalBtn, pressed && { opacity: 0.85 }]}
                  >
                    <Text style={styles.docsPortalBtnText}>{t("matchDetail", "cta")}</Text>
                  </Pressable>
                </View>
              ) : null}
              {docs.map((d, i) => (
                <DocumentRow
                  key={`${d.url}-${i}`}
                  styles={styles}
                  doc={d}
                  router={router}
                  locale={locale}
                />
              ))}
            </View>
          );
        })()}

        <Pressable
          onPress={reportInvalid}
          disabled={reporting}
          style={({ pressed }) => [
            styles.reportInvalidBtn,
            reporting && { opacity: 0.5 },
            pressed && !reporting && { opacity: 0.85 },
          ]}
        >
          {reporting ? (
            <ActivityIndicator color={colors.accentForeground} size="small" />
          ) : (
            <Text style={styles.reportInvalidText}>
              {t("matchDetail", "reportInvalidBtn")}
            </Text>
          )}
        </Pressable>
      </ScrollView>

      {/* Nahlášení chybné zakázky s nepovinným upřesněním (CEO 30. 8. 2026) */}
      <Modal
        visible={reportModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => !reporting && setReportModalOpen(false)}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : undefined}
          style={styles.reportModalBackdrop}
        >
          <View style={styles.reportModalCard}>
            <Text style={styles.reportModalTitle}>
              {t("matchDetail", "reportInvalidConfirmTitle")}
            </Text>
            <Text style={styles.reportModalBody}>
              {t("matchDetail", "reportInvalidConfirmBody")}
            </Text>
            <TextInput
              value={reportDetail}
              onChangeText={setReportDetail}
              placeholder={t("matchDetail", "reportInvalidDetailPlaceholder")}
              placeholderTextColor={colors.textSubtle}
              multiline
              numberOfLines={4}
              maxLength={1000}
              editable={!reporting}
              style={styles.reportModalInput}
              textAlignVertical="top"
            />
            <View style={styles.reportModalActions}>
              <Pressable
                onPress={() => setReportModalOpen(false)}
                disabled={reporting}
                style={({ pressed }) => [styles.reportModalCancel, pressed && { opacity: 0.7 }]}
              >
                <Text style={styles.reportModalCancelText}>
                  {t("matchDetail", "reportInvalidConfirmNo")}
                </Text>
              </Pressable>
              <Pressable
                onPress={submitReport}
                disabled={reporting}
                style={({ pressed }) => [styles.reportModalSubmit, (pressed || reporting) && { opacity: 0.7 }]}
              >
                {reporting ? (
                  <ActivityIndicator color={colors.accentForeground} size="small" />
                ) : (
                  <Text style={styles.reportModalSubmitText}>
                    {t("matchDetail", "reportInvalidConfirmYes")}
                  </Text>
                )}
              </Pressable>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

function DocumentRow({
  styles,
  doc,
  router,
  locale,
}: {
  styles: ReturnType<typeof makeStyles>;
  doc: TenderDocument;
  router: Router;
  locale: string;
}) {
  const { colors } = useTheme();
  const kind = inferDocKind(doc);
  const ext = inferDocExt(doc);
  const meta = [ext?.toUpperCase(), formatFileSize(doc.fileSizeBytes)]
    .filter(Boolean)
    .join(" · ");
  const [opening, setOpening] = useState(false);

  async function handlePress() {
    if (opening) return;
    setOpening(true);
    try {
      // Náhled/proxy může chvíli trvat (server stahuje + cachuje) — spinner drží
      // vizuální odezvu, ať uživatel nemačká opakovaně. Příloha „na portálu" otevře
      // stránku zakázky u zadavatele.
      await openTenderDocument(doc, router, locale);
    } finally {
      setOpening(false);
    }
  }

  return (
    <Pressable
      onPress={handlePress}
      disabled={opening}
      style={({ pressed }) => [styles.docRow, (pressed || opening) && { opacity: 0.6 }]}
    >
      <View style={styles.docIcon}>
        <Text style={styles.docIconText}>{iconForKind(kind)}</Text>
      </View>
      <View style={styles.docText}>
        <Text style={styles.docName} numberOfLines={2}>
          {cleanTedDocName(doc.name, doc.url)}
        </Text>
        {meta ? <Text style={styles.docMeta}>{meta}</Text> : null}
      </View>
      {opening ? (
        <ActivityIndicator size="small" color={colors.textFaint} style={styles.docChevron} />
      ) : doc.onPortal ? (
        <Text style={styles.docBadge}>{doc.onPortal === "login" ? "🔒" : "↗"}</Text>
      ) : (
        <Text style={styles.docChevron}>›</Text>
      )}
    </Pressable>
  );
}

function formatFileSize(bytes: number | null): string | null {
  if (!bytes) return null;
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} kB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

function MetaCell({
  styles,
  label,
  value,
  accent,
  onPress,
}: {
  styles: ReturnType<typeof makeStyles>;
  label: string;
  value: string;
  accent?: boolean;
  onPress?: () => void;
}) {
  return (
    <Pressable onPress={onPress} disabled={!onPress} style={[styles.metaCell, accent && styles.metaCellAccent]}>
      <Text style={styles.metaLabel}>{label}</Text>
      <Text style={[styles.metaValue, accent && styles.metaValueAccent]}>{value}</Text>
    </Pressable>
  );
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("cs-CZ", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function formatMoney(value: number, currency: string | null): string {
  try {
    return new Intl.NumberFormat("cs-CZ", {
      style: "currency",
      currency: currency ?? "CZK",
      maximumFractionDigits: 0,
    }).format(value);
  } catch {
    return `${value.toLocaleString("cs-CZ")} ${currency ?? "CZK"}`;
  }
}

const makeStyles = (colors: Colors) =>
  StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.xl, paddingBottom: spacing.xxl * 2 },
  title: { fontSize: fontSize.xl, fontWeight: "700", color: colors.text, lineHeight: 30, letterSpacing: -0.3 },
  subtitle: { fontSize: fontSize.sm, color: colors.textMuted, marginTop: spacing.sm, fontWeight: "500" },
  subtitleSub: { fontSize: fontSize.xs, color: colors.textSubtle, marginTop: spacing.xs },
  systemBox: { borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, backgroundColor: colors.card, padding: spacing.md, marginTop: spacing.md, gap: spacing.sm },
  systemText: { fontSize: fontSize.sm, color: colors.text, lineHeight: 20 },
  systemLink: { fontSize: fontSize.sm, color: colors.link, textDecorationLine: "underline", lineHeight: 20 },
  metaGrid: {
    marginTop: spacing.xl,
    gap: spacing.md,
  },
  metaRow: { flexDirection: "row", gap: spacing.md },
  metaCell: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  metaCellAccent: { borderColor: colors.text },
  metaLabel: { fontSize: fontSize.xs, color: colors.textSubtle, fontWeight: "500", textTransform: "uppercase", letterSpacing: 0.5 },
  metaValue: { fontSize: fontSize.base, color: colors.text, fontWeight: "600", marginTop: spacing.xs },
  metaValueAccent: { color: colors.text },
  section: { marginTop: spacing.xl, padding: spacing.lg, backgroundColor: colors.card, borderRadius: radius.md, borderWidth: 1, borderColor: colors.border },
  sectionLabel: { fontSize: fontSize.xs, color: colors.textSubtle, fontWeight: "500", textTransform: "uppercase", letterSpacing: 0.5 },
  sectionValue: { fontSize: fontSize.base, color: colors.text, marginTop: spacing.xs },
  descSection: {
    marginTop: spacing.xl,
    padding: spacing.lg,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  descText: { fontSize: fontSize.sm, color: colors.text, marginTop: spacing.sm, lineHeight: 20 },
  aiSection: { marginTop: spacing.xl },
  aiBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  translateBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginTop: spacing.md,
    alignSelf: "flex-start",
  },
  translateBtnText: { fontSize: fontSize.sm, color: colors.text, fontWeight: "600" },
  translateHint: { fontSize: fontSize.xs, color: colors.textSubtle, fontWeight: "400" },
  translateToggleRow: {
    flexDirection: "row",
    marginTop: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    overflow: "hidden",
    alignSelf: "flex-start",
  },
  translateToggle: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.card,
  },
  translateToggleActive: { backgroundColor: colors.text },
  translateToggleText: { fontSize: fontSize.sm, color: colors.text, fontWeight: "600" },
  translateToggleTextActive: { color: colors.bg },
  translateNote: { fontSize: fontSize.xs, color: colors.textSubtle, marginTop: spacing.sm },
  aiBtnIcon: { fontSize: 18, marginRight: spacing.md },
  aiBtnText: { flex: 1, fontSize: fontSize.sm, color: colors.text, fontWeight: "600" },
  docsSection: { marginTop: spacing.xl },
  docRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  docIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    backgroundColor: colors.bg,
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  docIconText: { fontSize: 18 },
  docText: { flex: 1 },
  docName: { fontSize: fontSize.sm, color: colors.text, fontWeight: "500" },
  docMeta: { fontSize: fontSize.xs, color: colors.textSubtle, marginTop: 2 },
  docChevron: { fontSize: 20, color: colors.textFaint, marginLeft: spacing.sm },
  docBadge: { fontSize: fontSize.sm, color: colors.textFaint, marginLeft: spacing.sm },
  docsPortalNote: {
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    marginTop: spacing.sm,
  },
  docsPortalText: { fontSize: fontSize.sm, color: colors.textSubtle, lineHeight: 20 },
  docsPortalBtn: { marginTop: spacing.sm, alignSelf: "flex-start" },
  docsPortalBtnText: { fontSize: fontSize.sm, color: colors.accent, fontWeight: "600" },
  headerActions: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  reportModalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    padding: spacing.lg,
  },
  reportModalCard: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    padding: spacing.lg,
    gap: spacing.sm,
  },
  reportModalTitle: {
    fontSize: fontSize.lg,
    fontWeight: "700",
    color: colors.text,
  },
  reportModalBody: {
    fontSize: fontSize.sm,
    color: colors.textSubtle,
  },
  reportModalInput: {
    minHeight: 96,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.sm,
    fontSize: fontSize.base,
    color: colors.text,
    backgroundColor: colors.bg,
  },
  reportModalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  reportModalCancel: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
  },
  reportModalCancelText: {
    color: colors.textSubtle,
    fontSize: fontSize.base,
    fontWeight: "600",
  },
  reportModalSubmit: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
    backgroundColor: colors.danger,
    minWidth: 110,
    alignItems: "center",
  },
  reportModalSubmitText: {
    color: colors.accentForeground,
    fontSize: fontSize.base,
    fontWeight: "700",
  },
  reportInvalidBtn: {
    marginTop: spacing.xxl,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.accent,
    backgroundColor: colors.accent,
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
  },
  reportInvalidText: { fontSize: fontSize.xs, color: colors.accentForeground, fontWeight: "600" },
  headerBtn: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.full,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    minWidth: 56,
    alignItems: "center",
    justifyContent: "center",
  },
  headerBtnPrimary: { backgroundColor: colors.accent, borderColor: colors.accent },
  headerBtnText: { color: colors.text, fontSize: fontSize.xs, fontWeight: "600" },
  headerBtnTextPrimary: { color: colors.accentForeground, fontSize: fontSize.xs, fontWeight: "600" },
  notFound: { flex: 1, padding: spacing.xl, justifyContent: "center", alignItems: "center" },
  notFoundTitle: { fontSize: fontSize.lg, fontWeight: "600", color: colors.text, marginBottom: spacing.sm },
  notFoundBody: { fontSize: fontSize.sm, color: colors.textSubtle, textAlign: "center" },
  backBtn: { marginTop: spacing.xl, paddingHorizontal: spacing.xl, paddingVertical: spacing.md, borderRadius: radius.md, backgroundColor: colors.accent },
  backBtnText: { color: colors.accentForeground, fontSize: fontSize.sm, fontWeight: "600" },
});
