/**
 * Nový onboarding (Michal 11. 12. 2026): sestavení filtru v 5 krocích – Firma (popis
 * činnosti), Obory s důvodem, Území (klikací mapa krajů), Velikost zakázek, Shrnutí
 * s počtem zakázek týdně, 5 příklady a spuštěním 14denní zkušební verze. Každý krok
 * jde přeskočit, pak zůstane náš odhad. Stejné API jako web (/api/v2/onboarding/*).
 *
 * App Store 3.1.1: IČO ani jiné firemní údaje se v mobilu NEsbírají (viz profile.tsx).
 * Návrh proto vychází z toho, co už o účtu víme (IČO zadané na webu, web z domény
 * e-mailu) a z popisu činnosti. Výběr zemí s ceníkem zůstává v Nastavení.
 */
import { useCallback, useEffect, useMemo, useState } from "react";
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import LocaleSwitcher from "@/components/LocaleSwitcher";
import MapaKraju from "@/components/MapaKraju";
import { ApiError } from "@/lib/api";
import {
  endpoints,
  type OnboardingNahled,
  type OnboardingPasmoId,
  type OnboardingProfil,
} from "@/lib/endpoints";
import { markGuidePending } from "@/lib/guide";
import { bcp47, useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme-context";
import { fontSize, radius, spacing, type Colors } from "@/constants/theme";

const KROKY = ["firma", "obory", "uzemi", "velikost", "shrnuti"] as const;
type Krok = (typeof KROKY)[number];
const PRAZDNY: OnboardingProfil = {
  ico: null, zeme: "CZ", nazev: null, krajSidla: null, obory: [], krajeAktivity: {}, kraje: [],
  mena: "CZK", pasma: [], vybranaPasma: [], zakazek: 0, smluv: 0, domena: null,
};

export default function OnboardingFiltr() {
  const { t, locale } = useI18n();
  const tt = useCallback((k: string, p?: Record<string, string | number>) => t("onboardingFilter", k as never, p), [t]);
  const { colors } = useTheme();
  const st = useMemo(() => makeStyles(colors), [colors]);
  const router = useRouter();
  const qc = useQueryClient();

  const [krok, setKrok] = useState<Krok>("firma");
  const [profil, setProfil] = useState<OnboardingProfil | null>(null);
  const [hleda, setHleda] = useState(true);
  const [chyba, setChyba] = useState<string | null>(null);
  const [popis, setPopis] = useState("");
  const [obory, setObory] = useState<string[]>([]);
  const [kraje, setKraje] = useState<string[]>([]);
  const [pasma, setPasma] = useState<OnboardingPasmoId[]>([]);
  const [preskocene, setPreskocene] = useState<Krok[]>([]);
  const [vsechnyObory, setVsechnyObory] = useState(false);
  const [nahled, setNahled] = useState<OnboardingNahled | null>(null);
  const [nahledNacita, setNahledNacita] = useState(false);
  const [spousti, setSpousti] = useState(false);
  const [posledniKraj, setPosledniKraj] = useState<string | null>(null);

  const taxonomie = useQuery({
    queryKey: ["industry-taxonomy", locale],
    queryFn: () => endpoints.industryTaxonomy(locale),
    staleTime: 60 * 60 * 1000,
  });
  const subs = useQuery({
    queryKey: ["account-subscriptions"],
    queryFn: () => endpoints.listSubscriptions(),
    staleTime: 30 * 1000,
  });
  const zeme = profil?.zeme ?? "CZ";
  const mapa = useQuery({
    queryKey: ["onboarding-mapa", zeme, locale],
    queryFn: () => endpoints.onboardingMapa(zeme, locale),
    enabled: !!profil,
    staleTime: 24 * 60 * 60 * 1000,
  });

  const maPredplatne = useMemo(() => {
    const ted = Date.now();
    return (subs.data ?? []).some(
      (s) =>
        s.service === "LEADS" &&
        (s.state === "ACTIVE" || s.state === "PAST_DUE" || (s.state === "TRIAL" && (!s.trialEndsAt || new Date(s.trialEndsAt).getTime() > ted))),
    );
  }, [subs.data]);

  const dohledat = useCallback(
    async (text?: string) => {
      setHleda(true);
      setChyba(null);
      try {
        const p = await endpoints.onboardingProfilFirmy(text);
        setProfil(p);
        setObory(p.obory.map((o) => o.tag));
        if (!p.obory.length) setVsechnyObory(true);
        setKraje(p.kraje);
        setPasma(p.vybranaPasma);
      } catch {
        setChyba(tt("lookupFailed"));
        setProfil((p) => p ?? PRAZDNY);
      } finally {
        setHleda(false);
      }
    },
    [tt],
  );

  useEffect(() => {
    void dohledat();
  }, [dohledat]);

  const volba = useMemo(
    () => ({ obory, kraje, mena: profil?.mena ?? ("CZK" as const), pasma, preskocene }),
    [obory, kraje, profil?.mena, pasma, preskocene],
  );

  useEffect(() => {
    if (krok !== "shrnuti") return;
    let zivy = true;
    setNahledNacita(true);
    endpoints
      .onboardingNahled(volba)
      .then((n) => zivy && setNahled(n))
      .catch(() => zivy && setNahled(null))
      .finally(() => zivy && setNahledNacita(false));
    return () => {
      zivy = false;
    };
  }, [krok, volba]);

  const index = KROKY.indexOf(krok);
  // Filtr bez oboru nic neposílá (stejně jako na webu): bez výběru se dál nejde.
  const chybiObor = (krok === "obory" || krok === "shrnuti") && !hleda && !obory.length;
  const dal = () => setKrok(KROKY[Math.min(index + 1, KROKY.length - 1)]);
  const zpet = () => setKrok(KROKY[Math.max(index - 1, 0)]);
  const preskocit = () => {
    if (profil) {
      if (krok === "obory") setObory(profil.obory.map((o) => o.tag));
      if (krok === "uzemi") setKraje(profil.kraje);
      if (krok === "velikost") setPasma(profil.vybranaPasma);
    }
    setPreskocene((p) => (p.includes(krok) ? p : [...p, krok]));
    dal();
  };

  async function spustit() {
    setSpousti(true);
    setChyba(null);
    try {
      await endpoints.onboardingUlozitFiltr(volba);
    } catch {
      setChyba(tt("saveFailed"));
      setSpousti(false);
      return;
    }
    const doAplikace = async (pruvodce: boolean) => {
      await Promise.all([
        qc.invalidateQueries({ queryKey: ["account-subscriptions"] }),
        qc.invalidateQueries({ queryKey: ["billing"] }),
        qc.invalidateQueries({ queryKey: ["service", "leads"] }),
        qc.invalidateQueries({ queryKey: ["matches"] }),
        qc.invalidateQueries({ queryKey: ["filters"] }),
      ]);
      if (pruvodce) await markGuidePending();
      router.replace("/(tabs)/matches");
    };
    if (maPredplatne) return doAplikace(false);
    try {
      await endpoints.activateLeadsBatch([zeme]);
      await doAplikace(true);
    } catch (e) {
      // 409 = zkušební doba pro tuto firmu už proběhla (jiný účet) → aplikace ukáže
      // obrazovku předplatného (na iOS bez platby v aplikaci, Apple 3.1.1).
      if (e instanceof ApiError && e.status === 409) return doAplikace(false);
      setChyba(tt("trialFailed"));
      setSpousti(false);
    }
  }

  // ── Popisky ──
  const nazevOboru = (tag: string) => taxonomie.data?.tags.find((x) => x.id === tag)?.label ?? tag;
  const nazevKraje = (k: string) => mapa.data?.regiony.find((r) => r.kod === k)?.nazev ?? k;
  const fmtMena = (n: number) => {
    try {
      return new Intl.NumberFormat(bcp47(locale), { style: "currency", currency: profil?.mena ?? "CZK", notation: "compact", maximumFractionDigits: 1 }).format(n);
    } catch {
      return `${n} ${profil?.mena ?? ""}`;
    }
  };
  const fmtHodnota = (n: number, mena: string) => {
    try {
      return new Intl.NumberFormat(bcp47(locale), { style: "currency", currency: mena, maximumFractionDigits: 0 }).format(n);
    } catch {
      return `${Math.round(n)} ${mena}`;
    }
  };
  const popisPasma = (p: { od: number | null; do: number | null }) =>
    p.od === null ? tt("bandUpTo", { value: fmtMena(p.do ?? 0) }) : p.do === null ? tt("bandFrom", { value: fmtMena(p.od) }) : `${fmtMena(p.od)} – ${fmtMena(p.do)}`;
  const duvod = (o: OnboardingProfil["obory"][number]) =>
    o.zdroj === "zakazky"
      ? o.pocet ? tt("reasonTenders", { n: o.pocet }) : tt("reasonTendersNoCount")
      : o.zdroj === "smlouvy" ? tt("reasonContracts")
      : o.zdroj === "rejstrik" ? tt("reasonRegister")
      : o.zdroj === "web" ? tt("reasonWeb")
      : o.zdroj === "vstup" ? tt("reasonEntryTender")
      : tt("reasonDescription");
  const prepniObor = (tag: string) => setObory((p) => (p.includes(tag) ? p.filter((x) => x !== tag) : [...p, tag]));
  const prepniKraj = (kod: string) =>
    setKraje((p) => {
      const dalsi = p.includes(kod) ? p.filter((x) => x !== kod) : [...p, kod];
      return dalsi.length === (mapa.data?.regiony.length ?? 0) ? [] : dalsi;
    });
  const prepniPasmo = (id: OnboardingPasmoId) =>
    setPasma((p) => {
      const dalsi = p.includes(id) ? p.filter((x) => x !== id) : [...p, id];
      return dalsi.length === (profil?.pasma.length ?? 4) ? [] : dalsi;
    });

  const souhrnObory = obory.length ? obory.map(nazevOboru).join(", ") : tt("noIndustries");
  const souhrnUzemi = kraje.length ? kraje.map(nazevKraje).join(", ") : tt("wholeCountry");
  const souhrnVelikost = pasma.length && profil ? profil.pasma.filter((p) => pasma.includes(p.id)).map(popisPasma).join(", ") : tt("anySize");

  return (
    <SafeAreaView style={st.screen} edges={["top"]}>
      <ScrollView contentContainerStyle={st.content} keyboardShouldPersistTaps="handled">
        <View style={st.topBar}>
          <LocaleSwitcher />
        </View>

        <View style={st.kroky} accessibilityLabel={tt("stepsLabel")}>
          {KROKY.map((k, i) => (
            <Pressable
              key={k}
              disabled={i >= index || hleda}
              onPress={() => setKrok(k)}
              style={[st.krok, k === krok && st.krokAktivni, i < index && st.krokHotovy]}
            >
              <Text style={[st.krokText, k === krok && st.krokTextAktivni, i > index && st.krokTextBudouci]}>{i + 1}</Text>
            </Pressable>
          ))}
        </View>

        <Text style={st.nadpisKroku}>{tt(`step_${krok}`)}</Text>
        <Text style={st.title}>{tt(`title_${krok}`)}</Text>
        <Text style={st.subtitle}>{tt(`intro_${krok}`)}</Text>

        {chyba ? <Text style={st.chyba}>{chyba}</Text> : null}

        {krok === "firma" ? (
          <>
            <View style={st.karta}>
              {hleda ? (
                <View style={st.radek}>
                  <ActivityIndicator color={colors.text} />
                  <Text style={st.muted}>{tt("lookingUp")}</Text>
                </View>
              ) : profil?.nazev || profil?.ico ? (
                <>
                  <Text style={st.silny}>{profil.nazev ?? profil.ico}</Text>
                  {profil.ico ? <Text style={st.muted}>{tt("companyId", { ico: profil.ico })}</Text> : null}
                  <Text style={[st.text, { marginTop: spacing.sm }]}>
                    {profil.zakazek || profil.smluv
                      ? tt("foundHistory", { tenders: profil.zakazek, contracts: profil.smluv })
                      : profil.domena
                        ? tt("foundWeb", { domain: profil.domena })
                        : tt("foundNoHistory")}
                  </Text>
                </>
              ) : (
                <Text style={st.text}>{profil?.domena ? tt("foundWeb", { domain: profil.domena }) : tt("noCompanyMobile")}</Text>
              )}
            </View>
            <View style={st.karta}>
              <Text style={st.label}>{profil?.obory.length ? tt("describeOptional") : tt("describe")}</Text>
              <TextInput
                value={popis}
                onChangeText={setPopis}
                multiline
                maxLength={1000}
                placeholder={tt("describePlaceholder")}
                placeholderTextColor={colors.textFaint}
                style={st.textarea}
              />
              <Pressable
                onPress={() => dohledat(popis.trim())}
                disabled={hleda || popis.trim().length < 5}
                style={[st.tlacitkoModre, (hleda || popis.trim().length < 5) && st.disabled]}
              >
                <Text style={st.tlacitkoModreText}>{hleda ? tt("lookingUpShort") : tt("suggest")}</Text>
              </Pressable>
            </View>
          </>
        ) : null}

        {krok === "obory" ? (
          <>
            <View style={st.karta}>
              {profil?.obory.length ? (
                <>
                  <Text style={st.label}>{tt("suggestedIndustries")}</Text>
                  {profil.obory.map((o) => {
                    const vybran = obory.includes(o.tag);
                    return (
                      <Pressable key={o.tag} onPress={() => prepniObor(o.tag)} style={[st.volba, vybran && st.volbaVybrana]} accessibilityState={{ checked: vybran }}>
                        <View style={[st.check, vybran && st.checkOn]}>{vybran ? <Text style={st.checkZnak}>✓</Text> : null}</View>
                        <View style={{ flex: 1 }}>
                          <Text style={st.silny}>{nazevOboru(o.tag)}</Text>
                          <Text style={st.muted}>{duvod(o)}</Text>
                        </View>
                      </Pressable>
                    );
                  })}
                </>
              ) : (
                <Text style={st.text}>{tt("noSuggestedIndustries")}</Text>
              )}
            </View>
            <View style={st.karta}>
              <Pressable onPress={() => setVsechnyObory((v) => !v)}>
                <Text style={st.odkaz}>{vsechnyObory ? tt("hideAllIndustries") : tt("showAllIndustries")}</Text>
              </Pressable>
              {vsechnyObory
                ? (taxonomie.data?.areas ?? []).map((a) => (
                    <View key={a.id} style={{ marginTop: spacing.md }}>
                      <Text style={st.oblast}>{a.icon} {a.label}</Text>
                      <View style={st.chipy}>
                        {(taxonomie.data?.tags ?? [])
                          .filter((x) => x.area === a.id)
                          .map((x) => {
                            const vybran = obory.includes(x.id);
                            return (
                              <Pressable key={x.id} onPress={() => prepniObor(x.id)} style={[st.chip, vybran && st.chipOn]}>
                                <Text style={[st.chipText, vybran && st.chipTextOn]}>{x.label}</Text>
                              </Pressable>
                            );
                          })}
                      </View>
                    </View>
                  ))
                : null}
            </View>
          </>
        ) : null}

        {krok === "uzemi" ? (
          <View style={st.karta}>
            {!mapa.data ? (
              <ActivityIndicator color={colors.text} />
            ) : mapa.data.mapa ? (
              <>
                <MapaKraju
                  mapa={mapa.data}
                  vybrane={kraje}
                  onZmena={setKraje}
                  aktivita={profil?.krajeAktivity}
                  sidlo={profil?.krajSidla}
                  onNad={setPosledniKraj}
                />
                <View style={[st.radek, { justifyContent: "space-between", marginTop: spacing.sm }]}>
                  <Text style={st.muted}>
                    {kraje.length ? tt("selectedCount", { n: kraje.length }) : tt("wholeCountry")}
                    {posledniKraj ? ` · ${nazevKraje(posledniKraj)}` : ""}
                  </Text>
                  {kraje.length ? (
                    <Pressable onPress={() => setKraje([])} style={st.malyKnoflik}>
                      <Text style={st.text}>{tt("wholeCountry")}</Text>
                    </Pressable>
                  ) : null}
                </View>
                {profil && (Object.keys(profil.krajeAktivity).length || profil.krajSidla) ? <Text style={[st.muted, { marginTop: spacing.xs }]}>{tt("mapHint")}</Text> : null}
              </>
            ) : (
              <>
                <View style={st.chipy}>
                  {mapa.data.regiony.map((r) => {
                    const vybran = kraje.includes(r.kod);
                    return (
                      <Pressable key={r.kod} onPress={() => prepniKraj(r.kod)} style={[st.chip, vybran && st.chipOn]}>
                        <Text style={[st.chipText, vybran && st.chipTextOn]}>{r.nazev}</Text>
                      </Pressable>
                    );
                  })}
                </View>
                <Text style={[st.muted, { marginTop: spacing.sm }]}>{tt("regionsHint")}</Text>
              </>
            )}
          </View>
        ) : null}

        {krok === "velikost" ? (
          <View style={st.karta}>
            <View style={st.pasma}>
              {(profil?.pasma ?? []).map((p) => {
                const vybran = pasma.includes(p.id);
                return (
                  <Pressable key={p.id} onPress={() => prepniPasmo(p.id)} style={[st.pasmo, vybran && st.pasmoOn]} accessibilityState={{ selected: vybran }}>
                    <Text style={st.silny}>{tt(`band_${p.id}`)}</Text>
                    <Text style={st.muted}>{popisPasma(p)}</Text>
                  </Pressable>
                );
              })}
            </View>
            <Text style={[st.text, { marginTop: spacing.md }]}>
              {pasma.length ? tt("sizeSelected", { sizes: souhrnVelikost }) : tt("sizeAny")}
              {profil && profil.vybranaPasma.length && (profil.zakazek || profil.smluv) ? ` ${tt("sizeFromHistory")}` : ""}
            </Text>
          </View>
        ) : null}

        {krok === "shrnuti" ? (
          <>
            <View style={st.karta}>
              {(
                [
                  ["obory", tt("summaryIndustries"), souhrnObory],
                  ["uzemi", tt("summaryRegion"), souhrnUzemi],
                  ["velikost", tt("summarySize"), souhrnVelikost],
                ] as const
              ).map(([k, nadpis, hodnota]) => (
                <View key={k} style={st.souhrnRadek}>
                  <View style={{ flex: 1 }}>
                    <Text style={st.oblast}>{nadpis}</Text>
                    <Text style={st.text}>{hodnota}</Text>
                  </View>
                  <Pressable onPress={() => setKrok(k)}>
                    <Text style={st.odkaz}>{tt("edit")}</Text>
                  </Pressable>
                </View>
              ))}
            </View>
            <View style={st.karta}>
              {nahledNacita ? (
                <View style={st.radek}>
                  <ActivityIndicator color={colors.text} />
                  <Text style={st.muted}>{tt("previewLoading")}</Text>
                </View>
              ) : !nahled ? (
                <Text style={st.muted}>{tt("previewFailed")}</Text>
              ) : (
                <>
                  <Text style={st.velky}>{nahled.vic ? tt("perWeekMore", { n: nahled.zaTyden }) : tt("perWeek", { n: nahled.zaTyden })}</Text>
                  {nahled.priklady.length ? (
                    <>
                      <Text style={[st.muted, { marginTop: spacing.md, marginBottom: spacing.sm }]}>{tt("examples")}</Text>
                      {nahled.priklady.map((p) => (
                        <View key={p.id} style={st.priklad}>
                          <Text style={st.silny} numberOfLines={2}>{p.title}</Text>
                          <Text style={st.muted} numberOfLines={2}>
                            {[
                              p.zadavatel,
                              p.nuts ? nazevKraje(p.nuts.slice(0, 5)) : "",
                              p.hodnota && p.mena ? fmtHodnota(p.hodnota, p.mena) : "",
                              p.lhuta ? tt("deadline", { date: new Intl.DateTimeFormat(bcp47(locale), { day: "numeric", month: "numeric" }).format(new Date(p.lhuta)) }) : "",
                            ].filter(Boolean).join(" · ")}
                          </Text>
                        </View>
                      ))}
                    </>
                  ) : (
                    <Text style={[st.text, { marginTop: spacing.sm }]}>{tt("noExamples")}</Text>
                  )}
                </>
              )}
            </View>
          </>
        ) : null}

        <View style={st.akce}>
          {chybiObor ? <Text style={st.chyba}>{tt("industryRequired")}</Text> : null}
          {krok === "shrnuti" ? (
            <Pressable onPress={spustit} disabled={spousti || hleda || chybiObor} style={[st.tlacitko, (spousti || hleda || chybiObor) && st.disabled]} testID="spustit-trial">
              <Text style={st.tlacitkoText}>{spousti ? tt("starting") : maPredplatne ? tt("saveFilter") : tt("startTrial")}</Text>
            </Pressable>
          ) : (
            <Pressable onPress={dal} disabled={hleda || chybiObor} style={[st.tlacitko, (hleda || chybiObor) && st.disabled]} testID="pokracovat">
              <Text style={st.tlacitkoText}>{tt("continue")}</Text>
            </Pressable>
          )}
          <View style={[st.radek, { justifyContent: "center", gap: spacing.xl }]}>
            {index > 0 ? (
              <Pressable onPress={zpet} disabled={spousti}>
                <Text style={st.muted}>{tt("back")}</Text>
              </Pressable>
            ) : null}
            {krok !== "shrnuti" && krok !== "firma" && !(krok === "obory" && !profil?.obory.length) ? (
              <Pressable onPress={preskocit} disabled={hleda}>
                <Text style={st.muted}>{tt("skip")}</Text>
              </Pressable>
            ) : null}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const MODRA = "#2563EB";

function makeStyles(c: Colors) {
  return StyleSheet.create({
    screen: { flex: 1, backgroundColor: c.bg },
    content: { padding: spacing.lg, paddingBottom: spacing.xl, gap: spacing.md },
    topBar: { alignItems: "flex-end" },
    kroky: { flexDirection: "row", justifyContent: "center", gap: spacing.sm },
    krok: { width: 30, height: 30, borderRadius: radius.full, alignItems: "center", justifyContent: "center", borderWidth: 1, borderColor: c.border },
    krokAktivni: { backgroundColor: c.accent, borderColor: c.accent },
    krokHotovy: { borderColor: c.borderHover },
    krokText: { fontSize: fontSize.sm, color: c.text, fontWeight: "600" },
    krokTextAktivni: { color: c.accentForeground },
    krokTextBudouci: { color: c.textFaint },
    nadpisKroku: { fontSize: fontSize.xs, color: MODRA, fontWeight: "600", textTransform: "uppercase", letterSpacing: 1, textAlign: "center", marginTop: spacing.sm },
    title: { fontSize: fontSize.xxl, fontWeight: "700", color: c.text, textAlign: "center" },
    subtitle: { fontSize: fontSize.base, color: c.textSubtle, textAlign: "center" },
    chyba: { backgroundColor: c.warningBg, color: c.text, padding: spacing.md, borderRadius: radius.md, fontSize: fontSize.sm },
    karta: { backgroundColor: c.card, borderColor: c.border, borderWidth: 1, borderRadius: radius.lg, padding: spacing.lg, gap: spacing.sm },
    radek: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
    text: { fontSize: fontSize.sm, color: c.textMuted },
    muted: { fontSize: fontSize.xs, color: c.textSubtle },
    silny: { fontSize: fontSize.sm, color: c.text, fontWeight: "600" },
    velky: { fontSize: fontSize.lg, color: c.text, fontWeight: "700" },
    label: { fontSize: fontSize.sm, color: c.text, fontWeight: "600" },
    odkaz: { fontSize: fontSize.sm, color: c.link, fontWeight: "500" },
    oblast: { fontSize: fontSize.xs, color: c.textSubtle, fontWeight: "600", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: spacing.xs },
    textarea: { minHeight: 80, borderWidth: 1, borderColor: c.border, borderRadius: radius.md, padding: spacing.md, fontSize: fontSize.sm, color: c.text, textAlignVertical: "top" },
    tlacitkoModre: { backgroundColor: MODRA, borderRadius: radius.md, paddingVertical: spacing.md, alignItems: "center" },
    tlacitkoModreText: { color: "#FFFFFF", fontSize: fontSize.sm, fontWeight: "600" },
    volba: { flexDirection: "row", gap: spacing.md, alignItems: "flex-start", borderWidth: 1, borderColor: c.border, borderRadius: radius.md, padding: spacing.md },
    volbaVybrana: { borderColor: MODRA },
    check: { width: 20, height: 20, borderRadius: 5, borderWidth: 1.5, borderColor: c.borderHover, alignItems: "center", justifyContent: "center", marginTop: 1 },
    checkOn: { backgroundColor: MODRA, borderColor: MODRA },
    checkZnak: { color: "#FFFFFF", fontSize: 12, fontWeight: "700" },
    chipy: { flexDirection: "row", flexWrap: "wrap", gap: spacing.xs },
    chip: { borderWidth: 1, borderColor: c.border, borderRadius: radius.full, paddingVertical: 6, paddingHorizontal: spacing.md },
    chipOn: { borderColor: MODRA, backgroundColor: "rgba(37,99,235,0.1)" },
    chipText: { fontSize: fontSize.xs, color: c.textMuted },
    chipTextOn: { color: MODRA, fontWeight: "600" },
    malyKnoflik: { borderWidth: 1, borderColor: c.border, borderRadius: radius.md, paddingVertical: 4, paddingHorizontal: spacing.md },
    pasma: { flexDirection: "row", flexWrap: "wrap", gap: spacing.sm },
    pasmo: { flexBasis: "47%", flexGrow: 1, borderWidth: 1, borderColor: c.border, borderRadius: radius.md, padding: spacing.md, gap: 2 },
    pasmoOn: { borderColor: MODRA, backgroundColor: "rgba(37,99,235,0.08)" },
    souhrnRadek: { flexDirection: "row", gap: spacing.md, alignItems: "flex-start", paddingVertical: spacing.xs },
    priklad: { borderWidth: 1, borderColor: c.border, borderRadius: radius.md, padding: spacing.md, gap: 2, marginBottom: spacing.xs },
    akce: { gap: spacing.md, marginTop: spacing.md },
    tlacitko: { backgroundColor: c.accent, borderRadius: radius.md, paddingVertical: spacing.lg, alignItems: "center" },
    tlacitkoText: { color: c.accentForeground, fontSize: fontSize.base, fontWeight: "600" },
    disabled: { opacity: 0.4 },
  });
}
