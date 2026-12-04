# Veritra — mobile

iOS aplikace pro vyhledávání veřejných zakázek. Frontend Expo (React Native + TypeScript) napojený na backend mrickwood.cz přes `/api/auth/mobile/*` a `/api/mobile/*`.

## Stack

- Expo SDK 54 (React Native 0.81)
- Expo Router (file-based navigation)
- React Query (data fetching + cache)
- Expo SecureStore (JWT v iOS Keychain)
- Expo Notifications (push přes Expo Push Service)

## Development

```bash
# Lokální dev proti dev serveru (DATABASE_URL=dev_mrickwoodapp)
EXPO_PUBLIC_API_BASE_URL=http://localhost:3001 npx expo start --ios
```

Defaultně appka tlačí na `https://mrickwood.cz`. Pro lokální vývoj nastav `EXPO_PUBLIC_API_BASE_URL` na URL kde běží `npm run dev` ve web projektu.

## Auth flow

1. User zadá email+heslo → POST `/api/auth/mobile/login`
2. Server vrátí HS256 JWT (30d TTL) + user info
3. Token uložen v SecureStore (`veritra.session.token`)
4. Každý request přidává `Authorization: Bearer <token>`
5. Při startu appka volá `/api/auth/mobile/me` pro verifikaci; 401 → odhlášení

## Struktura

```
app/                  expo-router routes
  _layout.tsx         root layout + auth guard
  (auth)/login.tsx    login screen
  (tabs)/             bottom tab navigator
    index.tsx         seznam matchů
    settings.tsx      profil + odhlášení
  match/[id].tsx      detail zakázky (deep link target)
lib/
  api.ts              typed fetch wrapper
  auth-context.tsx    auth state + signIn/signOut
  auth-storage.ts     SecureStore helpers
  config.ts           runtime config
  endpoints.ts        typed API endpoints
  notifications.ts    Expo push registrace
constants/theme.ts    design tokens (sjednoceno s webem)
```

## Backend endpointy

Mobile-specific:
- `POST /api/auth/mobile/login` — email+password → JWT
- `GET /api/auth/mobile/me` — verify JWT, return user
- `GET /api/mobile/filters` — user's lead filters
- `GET /api/mobile/matches?filterId=` — last 30d matches
- `POST /api/mobile/matches/:id/view` — mark as viewed
- `POST /api/mobile/devices/register` — Expo push token
- `POST /api/mobile/devices/unregister` — sign-out cleanup

## Build & deploy

EAS build flow přijde až bude EAS Project ID nastavený v `app.json`.

```bash
# Po `eas login` a `eas init`:
eas build --platform ios --profile development
```

## Repo, OTA a build (převzato ze Znalostí #227, 4. 12. 2026)

- Veritra mobil (Expo/React Native) je samostatné repo `/srv/projects/mrickwood-mobile` (balíček `cz.mrickwood.veritra`, scheme `veritra://`; ne RWX-mobile ani mrickwood-web). Backend sdílí s webem (`veritra.io`, v2 API s mobilním JWT; auth přes web `/mobile` redirect).
- **OTA** (čistě JS): v repu `export EXPO_TOKEN=$(grep ^EXPO_TOKEN= .env.local | cut -d= -f2-)` → `npx eas-cli update --branch production --message "…" --non-interactive` (větev `production`, runtime 1.0.0, iOS + Android).
- **Nativní modul = nutný EAS build, OTA nestačí** (např. `expo-local-authentication`, `react-native-purchases`). Opravnou verzi do obchodů odeslat sama, novou verzi s funkcemi nebo cenami nejdřív ukázat Michalovi.
- Číslo WhatsApp podpory je centrálně `site.ts whatsappNumber` / `config.ts SUPPORT_WHATSAPP_URL`.
- **i18n:** `lib/i18n/translations.ts` (`Dict` vynucuje kompletní klíče), 10 jazyků vč. ja přes `dict-ja.json`; postup `mrickwood-web/docs/ADDING_A_LANGUAGE.md`.
- **Admin záložka:** jen `user.role === "ADMIN"`, parita s webem přes `/api/v2/admin/*` (`withAuth(handler, { requireAdmin: true })`, `adminApi` v `lib/admin-api.ts`); „pauza“ subscription = `cancelAtPeriodEnd`. Administrace Veritry se postupně převádí do RWX Admin mobilu (most `/api/mobile/admin/veritra/<cesta>`, viz `rwx-admin/mobile`). Mazat admin obrazovky v tomto repu až po Michalově testu.
- **AI funkce:** AI analýza zakázky a příprava dokumentace (SSE přes XHR `lib/sse.ts`, soubory `lib/file-open.ts`); kredit mobil jen zobrazuje, dobití odkazuje na web. „Otevřít v AI asistentovi“ viz `mrickwood-web/docs/AI.md`.
- **Logování aktivity:** `UserActivity` zapisuje web (`/api/track`) i mobil (`lib/tracker.ts` → `/api/v2/track`, batch 20) a `withAuth` pro mobilní mutace; `User.lastSeenAt` z mobilu se touchuje v `identifyByJwt` (throttle 15 min).

## iOS: Apple 3.1.1 – appka je login-only (převzato ze Znalostí #226, 4. 12. 2026)

**NIKDY nepřidávat zpět registraci, „sign up“, ani sbírání business identifikátorů (IČO/DIČ/firma/adresa).** Apple opakovaně zamítl build pod Guideline 3.1.1 (in-app registrace business účtu vede k placenému tarifu mimo IAP = „external mechanism for purchases“). Apple testuje funkci, ne text tlačítka (přejmenování „Registrovat“ → „Continue“ by neprošlo). Nový účet a fakturační údaje se dělají jen na webu (`veritra.io/dashboard/settings/billing`), appka na to ani neodkazuje. Mobilní profil = jen osobní kontakt; země se derivuje z předvolby telefonu. Krok „Dokončete profil“ v appce neexistuje (jméno = backend fallback, souhlasy = OAuth clickwrap, země = tichá derivace); nezaváděj nové profile gaty do `RouterGuard` ani `countries.tsx`.

**Aktuální billing na iOS:** tarifní model po vzoru eProtokolu – v aplikaci žádný platební mechanismus. `components/TariffIOS.tsx` ukazuje aktivní země + cyklus + cenu z backendu, „Potvrdit tarif“ → PATCH billing (INVOICE) + POST proforma, faktura jde e-mailem, platí se převodem mimo appku. Žádný Stripe, karty ani PDF faktur na iOS. Android drží legacy self-service.

### Zaparkované IAP (popis stavu, ne aktivní řešení)

- Jedna subscription group „LEADS“, 54 produktů `veritra.leads.s{S}l{L}.{m|y}`; země drží backend (`BillingProfile.appleScopes`); katalog `mrickwood-web/src/lib/iap-catalog.ts`; `appAccountToken = UUIDv5(userId)` – namespace v `apple-iap.ts` NEMĚNIT.
- Cenotvorba: `gross = net × 1,21 / 0,85` (≈ ×1,4235; DPH 21 % + Small Business 15 %), např. 280 Kč → 399 Kč, 540 → 769 Kč (Michal 12. 6. 2026: „procenta si přidáme ať z toho mám stejné peníze“). Varianta s RevenueCat: `veritra_leads_<cc>_<monthly|yearly>`.
- **Postup nové země v App Store Connect:** `asc-create-iap.mts <CC>` → `asc-sub-localize.mts` (fr-FR + it; subs musí mít lokalizaci pro KAŽDÝ listing jazyk, jinak MISSING_METADATA) → `asc-reprice-all.mts run <CC>` (cena pro všech ~175 zemí, jinak zůstane MISSING_METADATA) → RevenueCat produkt + attach na entitlement → `asc-submit-subs.mts submit` (subscription na živé appce jde do review samostatně přes `POST /v1/subscriptionSubmissions`; `reviewSubmissionItems` pro subs vrací 409).

## Guide videa a obchodní screenshoty

- Web: 28 videí (7 jazyků × orientation, emailDigest, aiAnalysis, companySubscription) na Spaces `Veritra/guides/<loc>/<topic>.mp4`; `/videonavody` čte `Veritra/guides/manifest.json` (ne `AVAILABLE_GUIDE_VIDEOS`) – přidání jazyka = `scripts/_upload-guides-manifest.mts` bez deploye. Hlasy ElevenLabs per jazyk (`VOICE_BY_LOCALE` v `guide-tts.mts`; multilingual hlas četl „Veritra“ jako „Ventira“ → nativní hlasy). QA `guide-qa.mts` (Gemini). Nahrávání běží proti lokální MariaDB :3307 + dev server, nikdy proti produkci.
- Mobilní guide videa: 3 témata (mOrientation, mEmailDigest, mSubscription; aiAnalysis se netočí), emulátor AVD `video_phone`, záznam přes `adb emu screenrecord` (ne `adb shell screenrecord`). Pasti emulátoru: `RKStorage` smazat před relaunchem (jinak cache předchozí země), guide účet musí mít roli USER, dev client otevřít přes `veritra://expo-development-client/?url=…`.
- Obchodní screenshoty: hybridní pipeline (satori framy + Gemini telefon s klíčovacím displejem #FF00FF + PIL kompozice), 10 jazyků, ASC lokalizace `asc-localize-110.mts`.
