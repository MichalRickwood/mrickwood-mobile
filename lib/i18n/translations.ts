/**
 * Veritra translations — cs / en / de.
 *
 * Klíče match s logickými sekcemi (Login, Register, Profile, atd.).
 * Pro nové stringy přidej do všech 3 jazyků, jinak fallback na cs.
 */

// Generované slovníky (scripts/translate-mobile-dict.mts) → JSON.
import jaDict from "./dict-ja.json";
import plDict from "./dict-pl.json";
import nlDict from "./dict-nl.json";
import esDict from "./dict-es.json";

export type Locale = "cs" | "en" | "de" | "sk" | "fr" | "it" | "ja" | "pl" | "nl" | "es";

export const LOCALES: Locale[] = ["cs", "en", "de", "sk", "fr", "it", "ja", "pl", "nl", "es"];

/**
 * BCP-47 tag pro Intl.* (datum/číslo). JEDINÝ zdroj — komponenty nesmí mít
 * vlastní `{cs,en,de}` mapy (ty ignorovaly sk/fr/it/ja → špatný formát).
 * `Record<Locale>` → přidání jazyka vynutí doplnění (tsc).
 */
export const BCP47: Record<Locale, string> = {
  cs: "cs-CZ", en: "en-GB", de: "de-DE", sk: "sk-SK", fr: "fr-FR", it: "it-IT", ja: "ja-JP",
  pl: "pl-PL", nl: "nl-NL", es: "es-ES",
};
export function bcp47(locale: string): string {
  return BCP47[(LOCALES as string[]).includes(locale) ? (locale as Locale) : "cs"];
}

export interface Dict {
  brand: {
    tagline: string;
  };
  guide: {
    title: string;
    settingsRow: string;
    settingsRowHint: string;
    next: string;
    back: string;
    done: string;
    skip: string;
    videoSoon: string;
    welcomeTitle: string;
    welcomeBody: string;
    trialTitle: string;
    trialBody: string;
    agendaTitle: string;
    orientationTitle: string;
    orientationBody: string;
    emailDigestTitle: string;
    emailDigestBody: string;
    aiAnalysisTitle: string;
    aiAnalysisBody: string;
    subscriptionTitle: string;
    subscriptionBody: string;
  };
  authLanding: {
    subtitle: string;
    loginBtn: string;
    errorGeneric: string;
    errorNetwork: string;
  };
  login: {
    title: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    submit: string;
    submitting: string;
    or: string;
    noAccount: string;
    register: string;
    forgotPassword: string;
    errorInvalid: string;
    errorAccount: string;
    errorGeneric: string;
    errorNetwork: string;
  };
  forgotPassword: {
    title: string;
    subtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    submit: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    backToLogin: string;
    errorEmailInvalid: string;
    errorGeneric: string;
  };
  register: {
    title: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    consentVopPre: string;
    consentVopLink: string;
    consentGdprPre: string;
    consentGdprLink: string;
    consentGdprTail: string;
    submit: string;
    submitting: string;
    haveAccount: string;
    loginLink: string;
    successTitle: string;
    successBody: string;
    successCta: string;
    successCheckBtn: string;
    successCheckBtnLoading: string;
    successNotVerified: string;
    errorDefault: string;
    errorNetwork: string;
  };
  profileComplete: {
    title: string;
    subtitle: string;
    phoneLabel: string;
    phonePlaceholder: string;
    countryLabel: string;
    countryPlaceholder: string;
    icoLabel: string;
    icoPlaceholder: string;
    lookupSearching: string;
    lookupNotFound: string;
    lookupError: string;
    submit: string;
    submitting: string;
    signOut: string;
    error: string;
  };
  /** Oddělení zakázek a nákupních systémů (DNS), texty shodné s webem (NakupniSystem). */
  nakupniSystem: {
    tabZakazky: string;
    tabSystemy: string;
    badgeDns: string;
    badgeKvalifikace: string;
    badgeVyzva: string;
    prihlasitDo: string;
    prihlasitPrubezne: string;
    prvniLhuta: string;
    infoDns: string;
    infoKvalifikace: string;
    infoPrvniMinula: string;
    infoPrvniBude: string;
    vyzvaInfo: string;
    vyzvaSystem: string;
    vyzvyNadpis: string;
    vyzvyPozn: string;
    platiDo: string;
  };
  matches: {
    title: string;
    starredTab: string;
    starredCounter: string;
    starredEmptyTitle: string;
    starredEmptyBody: string;
    excludedTab: string;
    excludedCounter: string;
    excludedEmptyTitle: string;
    excludedEmptyBody: string;
    noCountriesTitle: string;
    noCountriesBody: string;
    viewSwitchStarred: string;
    viewSwitchExcluded: string;
    viewSwitchChanges: string;
    changesTab: string;
    changesEmptyTitle: string;
    changesEmptyBody: string;
    changesToday: string;
    changesYesterday: string;
    changesUnavailable: string;
    counterAll: string;
    counterFilter: string;
    filterAll: string;
    filterPickerTitle: string;
    filterPickerEmpty: string;
    filterAdd: string;
    matchesSearchPlaceholder: string;
    adHocTitle: string;
    adHocClear: string;
    adHocApply: string;
    filterFormEditTitle: string;
    filterFormName: string;
    filterFormNamePlaceholder: string;
    filterFormStep1: string;
    filterFormStep2: string;
    filterFormStep3: string;
    filterFormStep4: string;
    filterFormStep5: string;
    filterFormZadavatelAll: string;
    filterFormZadavatelSearch: string;
    filterFormZadavatelEmpty: string;
    filterFormZadavatelNoResults: string;
    filterFormModeKeywords: string;
    filterFormModeIndustry: string;
    filterFormModeCpv: string;
    filterFormPickEmpty: string;
    filterFormPickCount: string;
    filterFormKeywords: string;
    filterFormKeywordsHelp: string;
    filterFormKeywordsPlaceholder: string;
    filterFormRegions: string;
    filterFormAllRegions: string;
    filterRegionsWholeCountry: string;
    filterRegionsWholeCountryOnly: string;
    filterFormValueRange: string;
    filterFormValueAny: string;
    filterFormMinPlaceholder: string;
    filterFormMaxPlaceholder: string;
    filterFormEmailDigest: string;
    filterFormEmailDigestHelp: string;
    filterFormStrict: string;
    filterFormStrictHelp: string;
    filterFormSave: string;
    filterFormSaving: string;
    filterFormDelete: string;
    filterFormDeleting: string;
    filterFormConfirmDeleteTitle: string;
    filterFormConfirmDeleteBody: string;
    filterFormErrName: string;
    filterFormErrSave: string;
    filterFormNotFound: string;
    deadline: string;
    emptyTitle: string;
    newBatchBanner: string;
    newBatchShowAll: string;
    noFilterTitle: string;
    noFilterBody: string;
    noFilterCta: string;
    relayTitle: string;
    relayBody: string;
    relayPlaceholder: string;
    relayHint: string;
    relaySave: string;
    relaySaveFailed: string;
    relaySkip: string;
    relayTaken: string;
    relaySent: string;
    emptyBody: string;
    loadingTitle: string;
    loadingBody: string;
    errorTitle: string;
    errorBody: string;
  };
  matchDetail: {
    headerLabel: string;
    deadlineLabel: string;
    valueLabel: string;
    valueFromDocs: string;
    valueFromDocsHint: string;
    publishedLabel: string;
    regionLabel: string;
    cpvLabel: string;
    typeLabel: string;
    filterLabel: string;
    cta: string;
    notFoundTitle: string;
    notFoundBody: string;
    back: string;
    title: string;
    descLabel: string;
    documentsLabel: string;
    docsOnPortal: string;
    docsOnPortalLogin: string;
    btnEmail: string;
    btnOpenPortal: string;
    icoLine: string;
    emailSentTitle: string;
    emailSentBody: string;
    errorTitle: string;
    emailFailed: string;
    reportInvalidBtn: string;
    reportInvalidConfirmTitle: string;
    reportInvalidConfirmBody: string;
    reportInvalidDetailPlaceholder: string;
    reportInvalidConfirmYes: string;
    reportInvalidConfirmNo: string;
    reportInvalidSent: string;
    reportInvalidFailed: string;
    btnAiAnalysis: string;
    btnAiDocPrep: string;
    aiSectionLabel: string;
    translateBtn: string;
    translateOriginal: string;
    translateTranslated: string;
    translateNote: string;
    translateFreeLeft: string;
    translatePriceHint: string;
    translateFailed: string;
    translatePending: string;
    translateInsufficientTitle: string;
    translateInsufficientBody: string;
  };
  aiAnalysis: {
    profileLabel: string;
    profilePicked: string;
    switchPaidTitle: string;
    switchPaidBody: string;
    switchBtn: string;
    title: string;
    errorTitle: string;
    balance: string;
    firstFree: string;
    profileRequiredTitle: string;
    profileRequiredBody: string;
    profileRequiredCta: string;
    profileRequiredWithout: string;
    emptyHint: string;
    analyzing: string;
    progressDownloading: string;
    progressFetch: string;
    progressRead: string;
    progressUnzip: string;
    jumpToLatest: string;
    inputPlaceholder: string;
    send: string;
    reportBtn: string;
    insufficientTitle: string;
    insufficientBody: string;
    streamFailedBody: string;
    aiUnavailableBody: string;
    retry: string;
    errorReported: string;
    pdfBtn: string;
    pdfMenuTitle: string;
    pdfEmailOption: string;
    pdfDownloadOption: string;
    pdfEmailSentTitle: string;
    pdfEmailSentBody: string;
    topUpWeb: string;
  };
  errorScreen: {
    title: string;
    body: string;
    retry: string;
  };
  docPrep: {
    profileLabel: string;
    title: string;
    errorTitle: string;
    identityRequiredTitle: string;
    identityRequiredBody: string;
    identityRequiredCta: string;
    noDocs: string;
    analyzeBtn: string;
    analyzeHint: string;
    analyzing: string;
    balance: string;
    firstFree: string;
    deadline: string;
    submission: string;
    signature: string;
    vat: string;
    docsLabel: string;
    classGenerate: string;
    classFill: string;
    classUpload: string;
    classExtra: string;
    warnings: string;
    qualificationLabel: string;
    qualGcp: string;
    qualOwn: string;
    priceLabel: string;
    priceAmount: string;
    pricePlaceholder: string;
    priceInputPlaceholder: string;
    generateBtn: string;
    generating: string;
    filesLabel: string;
    pending: string;
    download: string;
    uploadOnWeb: string;
    insufficientTitle: string;
    insufficientBody: string;
    topUpWeb: string;
  };
  aiShare: {
    btnOpen: string;
    sheetTitle: string;
    sheetHint: string;
    includeProfile: string;
    preparing: string;
    preparingDocs: string;
    opening: string;
    copiedHint: string;
    copyPrompt: string;
    copied: string;
    noPrefill: string;
    errorTitle: string;
    cancel: string;
    settingsRow: string;
    settingsRowHint: string;
    screenTitle: string;
    defaultProvider: string;
    defaultProviderHint: string;
    askEveryTime: string;
    includeProfileHint: string;
    promptTitle: string;
    promptHint: string;
    promptPlaceholder: string;
    save: string;
    saved: string;
    mcpTitle: string;
    mcpHint: string;
    mcpCopy: string;
    linksTitle: string;
    linksHint: string;
    linksEmpty: string;
    linkActive: string;
    linkRevoked: string;
    linkExpired: string;
    linkOpens: string;
    revoke: string;
    revokeConfirm: string;
    loadFailed: string;
  };
  companyProfiles: {
    menuLabel: string;
    menuHint: string;
    screenTitle: string;
    addBtn: string;
    addNote: string;
    labelPlaceholder: string;
    icoPlaceholder: string;
    createBtn: string;
    defaultBadge: string;
    setDefault: string;
    rename: string;
    renameTitle: string;
    deleteBtn: string;
    deleteConfirmTitle: string;
    deleteConfirmBody: string;
    cancelBtn: string;
    lastProfileError: string;
    limitError: string;
    profileRow: string;
    identityRow: string;
    identityMissing: string;
  };
  companyProfile: {
    menuLabel: string;
    menuHint: string;
    screenTitle: string;
    errorTitle: string;
    noIcoTitle: string;
    noIcoBody: string;
    noIcoCta: string;
    intro: string;
    generateBtn: string;
    regenerate: string;
    generating: string;
    scanProgress: string;
    analyzing: string;
    generateHint: string;
    mdLabel: string;
    mdPlaceholder: string;
    saveBtn: string;
    savedTitle: string;
    savedBody: string;
    advancedWeb: string;
  };
  bidIdentity: {
    menuLabel: string;
    menuHint: string;
    screenTitle: string;
    errorTitle: string;
    savedTitle: string;
    savedBody: string;
    noIcoTitle: string;
    noIcoBody: string;
    noIcoCta: string;
    complete: string;
    incomplete: string;
    aresBtn: string;
    aresHint: string;
    bankLabel: string;
    dataBoxLabel: string;
    contactLabel: string;
    contactName: string;
    contactEmail: string;
    contactPhone: string;
    signatoryLabel: string;
    signatoryName: string;
    signatoryFunction: string;
    signatoryEmpty: string;
    signatoryPerson: string;
    addSignatory: string;
    remove: string;
    modeSole: string;
    modeJoint: string;
    saveBtn: string;
  };
  settings: {
    title: string;
    signedInAs: string;
    tenderTitles: string;
    tenderTitlesTranslated: string;
    tenderTitlesOriginal: string;
    sectionAccount: string;
    sectionAccountHint: string;
    accountEmail: string;
    accountName: string;
    profileBillingEmailLabel: string;
    profileBillingEmailHint: string;
    signOut: string;
    back: string;
    searchPlaceholder: string;
    signOutConfirmTitle: string;
    signOutConfirmBody: string;
    cancel: string;
    confirm: string;
    profileTitle: string;
    accountTitle: string;
    appearancePillSystem: string;
    appearancePillLight: string;
    appearancePillDark: string;
    appearanceTitle: string;
    appearanceSystem: string;
    appearanceLight: string;
    appearanceDark: string;
    sectionNotifications: string;
    sectionNotificationsHint: string;
    sectionSecurity: string;
    sectionSecurityHint: string;
    sectionBilling: string;
    sectionBillingHint: string;
    sectionCountries: string;
    sectionCountriesHint: string;
    countriesTitle: string;
    sectionFeedback: string;
    sectionFeedbackHint: string;
    sectionWhatsapp: string;
    sectionWhatsappHint: string;
    exportTitle: string;
    exportSubtitle: string;
    exportButton: string;
    exporting: string;
    exportError: string;
    exportSentMessage: string;
    deactivateTitle: string;
    deactivateSubtitle: string;
    deactivateButton: string;
    deleteTitle: string;
    deleteSubtitle: string;
    deleteButton: string;
    cancelTitleDeactivate: string;
    cancelTitleDelete: string;
    cancelWarnAccessLost: string;
    cancelWarnSubRunsToEnd: string;
    cancelWarnNoRefund: string;
    cancelWarnDataDeleted: string;
    cancelWarnAccountingKept: string;
    cancelWarnDataKept: string;
    cancelIntentDeactivate: string;
    cancelIntentDelete: string;
    cancelSendCode: string;
    cancelSending: string;
    cancelEmailSent: string;
    cancelEmailSentBody: string;
    cancelCodeLabel: string;
    cancelCodePlaceholder: string;
    cancelConfirm: string;
    cancelConfirming: string;
    cancelResend: string;
    cancelDoneDeactivate: string;
    cancelDoneDelete: string;
    cancelErrorGeneric: string;
    billingTitle: string;
    billingPlanLabel: string;
    billingStateLabel: string;
    billingCycleLabel: string;
    billingTrialEndsLabel: string;
    billingPaidUntilLabel: string;
    billingPlanFree: string;
    billingPlanPaid: string;
    billingStateTrial: string;
    billingStateActive: string;
    billingStatePastDue: string;
    billingStateSuspended: string;
    billingStateCanceled: string;
    billingCycleMonthly: string;
    billingCycleYearly: string;
    billingCancelNotice: string;
    billingManageOnWeb: string;
    billingManageOnWebHint: string;
    billingUpgradeCta: string;
    billingNotSet: string;
    billingProfileSection: string;
    billingProfileCompany: string;
    billingProfileManualToggle: string;
    billingProfileName: string;
    billingProfileIco: string;
    billingProfileDic: string;
    billingProfileAddress: string;
    billingProfileEmail: string;
    billingModeSection: string;
    billingModeCard: string;
    billingModeInvoice: string;
    billingCycleSection: string;
    billingCardSection: string;
    billingCardConnect: string;
    billingCardConnecting: string;
    billingCardDisconnect: string;
    billingCardExp: string;
    billingProformaSection: string;
    billingProformaGenerate: string;
    billingProformaGenerating: string;
    billingProformaRegenerate: string;
    billingProformaDelete: string;
    billingProformaActive: string;
    billingProformaConfirmDelete: string;
    billingProformaConfirmRegenerate: string;
    billingInvoicesSection: string;
    billingInvoicesEmpty: string;
    billingInvoicesOpenPdf: string;
    billingInvoicesOpening: string;
    billingInvoicesKindProforma: string;
    billingInvoicesKindTax: string;
    billingInvoicesConfirmDelete: string;
    billingInvoicesDeleting: string;
    billingServicesSection: string;
    billingAddCountry: string;
    billingServicesEmpty: string;
    billingServiceCancel: string;
    billingServiceReactivate: string;
    billingServiceCanceled: string;
    billingServicePriceMonthly: string;
    billingServicePriceYearly: string;
    billingServiceDeactivate: string;
    billingServiceDeactivateConfirmTitle: string;
    billingServiceDeactivateConfirmBody: string;
    billingServiceDeactivateCancel: string;
    billingServiceDeactivateConfirm: string;
    billingServiceTrialEnds: string;
    billingServicePaidUntil: string;
    billingCheckoutOpening: string;
    billingCheckoutFailed: string;
    billingDeepLinkSuccess: string;
    billingDeepLinkCancel: string;
    billingSavingProfile: string;
    billingProfileSavedToast: string;
    billingSaveFailed: string;
    serviceLeads: string;
    servicePricing: string;
    serviceProcurement: string;
    serviceManagement: string;
    securityTitle: string;
    passwordTitleChange: string;
    passwordTitleSet: string;
    passwordSubtitleSet: string;
    currentPasswordLabel: string;
    newPasswordLabel: string;
    newPasswordAgainLabel: string;
    passwordMinLengthError: string;
    passwordMismatchError: string;
    passwordSubmit: string;
    passwordSubmitting: string;
    passwordSavedToast: string;
    revokeAllTitle: string;
    revokeAllSubtitle: string;
    revokeAllBtn: string;
    revokeAllConfirmTitle: string;
    revokeAllConfirmBody: string;
    revokeAllSuccess: string;
    notificationsTitle: string;
    pushTitle: string;
    pushLabel: string;
    pushDesc: string;
    pushLeadsLabel: string;
    pushLeadsDesc: string;
    pushPublishLabel: string;
    pushPublishDesc: string;
    pushPermissionDenied: string;
    pushNotSupported: string;
    pushNeedBuild: string;
    pushFailed: string;
    pushChannelName: string;
    pushChannelDesc: string;
    emailTitle: string;
    digestLabel: string;
    digestDesc: string;
    educationalLabel: string;
    educationalDesc: string;
    marketingLabel: string;
    marketingDesc: string;
    marketingPayingNote: string;
    loadFailed: string;
    saveFailed: string;
    saved: string;
  };
  feedback: {
    title: string;
    subtitle: string;
    typeLabel: string;
    kindBug: string;
    kindImprovement: string;
    kindOther: string;
    kindMissingTender: string;
    missingTenderReward: string;
    descriptionLabel: string;
    placeholderBug: string;
    placeholderImprovement: string;
    placeholderMissingTender: string;
    placeholderOther: string;
    counter: string;
    submit: string;
    submitting: string;
    minLengthError: string;
    monthlyCapError: string;
    networkError: string;
    defaultError: string;
    thanksTitle: string;
    thanksBody: string;
    thanksAgain: string;
    attachmentsAdd: string;
    attachmentsTooBig: string;
    docPreviewTitle: string;
    docPreviewImageFailed: string;
    docPreviewMissingUrl: string;
    docPreviewErrorTitle: string;
    docPreviewOpenOriginal: string;
    docPreviewPreparing: string;
    docPreviewTimeout: string;
    docZipLoading: string;
    docZipEmpty: string;
  };
  filters: {
    chipRegion: string;
    chipRegionsN: string;
    chipPrice: string;
    chipPriceFrom: string;
    chipPriceTo: string;
    /** Označení měny value filtru — česky Kč, jinak EUR (lib/mena-filtru.ts). */
    currencyFilter: string;
    /** Toggle value filtru: propouštět i zakázky bez uvedené hodnoty. */
    includeUnknownValue: string;
    chipDeadline: string;
    chipDeadlineFrom: string;
    chipDeadlineTo: string;
    chipCategory: string;
    chipCategoryN: string;
    chipCpv: string;
    chipCpvN: string;
    chipZadavatel: string;
    chipZadavatelN: string;
    chipSave: string;
    sortTitle: string;
    sortNewest: string;
    sortDeadline: string;
    sortValue: string;
    deadlineTitle: string;
    deadlineFromLabel: string;
    deadlineToLabel: string;
    deadlineSelectRange: string;
    deadlineSelectEnd: string;
    deadlineSelectStart: string;
    deadlineSelected: string;
    categoryTitle: string;
    zadavatelTitle: string;
    cpvTitle: string;
    cpvSearchPlaceholder: string;
    cpvAll: string;
    cpvLevelOddil: string;
    cpvLevelSkupina: string;
    cpvLevelTrida: string;
    cpvLevelKategorie: string;
    cpvLevelPodkategorie: string;
    cpvNoResults: string;
    cpvEmpty: string;
    saveTitle: string;
    saveNamePlaceholder: string;
    saveSummaryRegions: string;
    saveSummaryValue: string;
    saveSummaryCategory: string;
    saveSummaryCpv: string;
    saveWarnDeadlineLost: string;
    saveErrName: string;
    saveErrFailed: string;
    saveCancel: string;
    saveSubmit: string;
    paywallTitle: string;
    paywallInactiveTitle: string;
    paywallReactivateBody: string;
    paywallReactivateBtn: string;
    paywallExpiredTrial: string;
    paywallSuspended: string;
    paywallCanceled: string;
    paywallNoSubscription: string;
    paywallGoToBillingBtn: string;
    paywallRecheckBtn: string;
    paywallActivateFailed: string;
    paywallReactivateFailed: string;
    paywallFineprint: string;
    paywallStatusError: string;
  };
  oauth: {
    divider: string;
    apple: string;
    google: string;
    github: string;
    consentPre: string;
    consentVopLink: string;
    consentAnd: string;
    consentGdprLink: string;
  };
  purchase: {
    title: string;
    partnerManagedTitle: string;
    partnerManagedBody: string;
    subtitle: string;
    monthlyOpt: string;
    yearlyOpt: string;
    cancel: string;
    success: string;
    failed: string;
    unavailable: string;
    restore: string;
    restoreDone: string;
    manage: string;
    valueLine: string;
    monthly: string;
    yearly: string;
    autoRenew: string;
    webAlsoPossible: string;
    terms: string;
    privacy: string;
  };
  onboardingFilter: {
    step_firma: string;
    step_obory: string;
    step_uzemi: string;
    step_velikost: string;
    step_shrnuti: string;
    title_firma: string;
    title_obory: string;
    title_uzemi: string;
    title_velikost: string;
    title_shrnuti: string;
    intro_firma: string;
    intro_obory: string;
    intro_uzemi: string;
    intro_velikost: string;
    intro_shrnuti: string;
    stepsLabel: string;
    lookupFailed: string;
    saveFailed: string;
    profileIncomplete: string;
    trialFailed: string;
    bandUpTo: string;
    bandFrom: string;
    reasonTenders: string;
    reasonTendersNoCount: string;
    reasonContracts: string;
    reasonRegister: string;
    reasonWeb: string;
    reasonDescription: string;
    reasonEntryTender: string;
    industryRequired: string;
    noIndustries: string;
    wholeCountry: string;
    anySize: string;
    allIndustries: string;
    lookingUp: string;
    lookingUpShort: string;
    companyId: string;
    foundHistory: string;
    foundWeb: string;
    foundNoHistory: string;
    noCompany: string;
    editCompany: string;
    describe: string;
    describeOptional: string;
    describePlaceholder: string;
    suggest: string;
    suggestedIndustries: string;
    noSuggestedIndustries: string;
    showAllIndustries: string;
    hideAllIndustries: string;
    mapHint: string;
    regionsLabel: string;
    regionsHint: string;
    band_s: string;
    band_m: string;
    band_l: string;
    band_xl: string;
    sizeSelected: string;
    sizeAny: string;
    sizeFromHistory: string;
    summaryIndustries: string;
    summaryRegion: string;
    summarySize: string;
    edit: string;
    previewLoading: string;
    previewFailed: string;
    perWeek: string;
    perWeekMore: string;
    examples: string;
    deadline: string;
    noExamples: string;
    startTrial: string;
    saveFilter: string;
    saveAndPay: string;
    starting: string;
    continue: string;
    back: string;
    skip: string;
    noCompanyMobile: string;
    selectedCount: string;
  };
  onboardingCountries: {
    title: string;
    subtitle: string;
    trialNote: string;
    icoLabel: string;
    icoPlaceholder: string;
    icoLoading: string;
    icoNotFound: string;
    icoHelp: string;
    currencyLabel: string;
    cycleLabel: string;
    cycleMonthly: string;
    cycleYearly: string;
    selectAll: string;
    deselectAll: string;
    alreadyActive: string;
    notAvailable: string;
    partialCoverage: string;
    activeTendersCount: string;
    requestCountry: string;
    requestSubmitted: string;
    subscribe: string;
    requestToggle: string;
    requestHelper: string;
    requestPlaceholder: string;
    requestSubmit: string;
    requestCancel: string;
    requestSending: string;
    discountTier: string;
    summaryTitle: string;
    summarySubtotal: string;
    summaryDiscount: string;
    summaryTotal: string;
    summaryAfterTrial: string;
    countriesCount: string;
    pricePerMonth: string;
    pricePerYear: string;
    cta: string;
    ctaAddToTrial: string;
    ctaSkip: string;
    activating: string;
    activateFailed: string;
    addedNotice: string;
    payCard: string;
    payCardShort: string;
    payInvoice: string;
    pay: string;
    payChoiceTitle: string;
    payConfirmTitle: string;
    payConfirmBody: string;
    payCancel: string;
    paidNotice: string;
    invoiceNotice: string;
    payFailed: string;
    addSelected: string;
    remove: string;
    reactivate: string;
    removeTitle: string;
    removeBody: string;
    removeBodyNoDate: string;
    removeConfirm: string;
    removeUntil: string;
    removeScheduled: string;
    removedNotice: string;
    perMonth: string;
    perYear: string;
    footerNote: string;
    backToSettings: string;
    back: string;
    unsavedTitle: string;
    unsavedBody: string;
    unsavedStay: string;
    unsavedDiscard: string;
  };
  companyLookup: {
    label: string;
    countryLabel: string;
    other: string;
    manualToggle: string;
    useLookup: string;
    searchPlaceholder: string;
    vatPlaceholder: string;
    viesVerified: string;
    viesHint: string;
    idPlaceholder: string;
    taxIdPlaceholder: string;
    verify: string;
    notFound: string;
    namePlaceholder: string;
    addressPlaceholder: string;
  };
  onboardingProfile: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    phoneLabel: string;
    phonePlaceholder: string;
    phoneOptional: string;
    icoLabel: string;
    icoPlaceholder: string;
    icoLoading: string;
    icoNotFound: string;
    icoHelp: string;
    cta: string;
    saving: string;
    saveFailed: string;
    nameRequired: string;
    phoneRequiredOauth: string;
    emailInvalid: string;
    consentIntro: string;
    consentVopLabel: string;
    consentGdprLabel: string;
    consentRequiredError: string;
  };
  mfa: {
    titulek: string;
    kde: string;
    vyberte: string;
    nebylJsem: string;
    schvaleno: string;
    zamitnuto: string;
    spatne: string;
    neplatna: string;
    zadna: string;
    noveTitulek: string;
    novePopis: string;
    cekam: string;
    kodOdkaz: string;
    kodPopis: string;
    kodPole: string;
    kodPotvrdit: string;
    kodSpatne: string;
    vyprselo: string;
    zpet: string;
  };
  auth: {
    registerTitle: string;
    registerSubtitle: string;
    loginBtn: string;
    loginSubtitle: string;
    showPassword: string;
    hidePassword: string;
    passwordHint: string;
    openEmailApp: string;
    registerBtn: string;
    name: string;
    namePh: string;
    email: string;
    emailPh: string;
    password: string;
    passwordPh: string;
    consentVop: string;
    termsLink: string;
    consentGdpr: string;
    privacyLink: string;
    toLogin: string;
    toRegister: string;
    verifyTitle: string;
    verifyBody: string;
    verifyGotIt: string;
    webBtn: string;
    webLoading: string;
    errEmailInvalid: string;
    errPasswordShort: string;
    errConsent: string;
    errExists: string;
    errInvalid: string;
    errNotVerified: string;
    errNetwork: string;
    errGeneric: string;
    orContinue: string;
    googleBtn: string;
    clickwrapPrefix: string;
    clickwrapAnd: string;
  };
  locale: {
    cs: string;
    en: string;
    de: string;
    sk: string;
    fr: string;
    it: string;
  };
  admin: {
    // Datová schránka (vymáhání výsledků zakázek)
    dsOvereniSelhaloId: string;
    dsUctyTitle: string;
    dsUctyPrazdne: string;
    dsPridatTitle: string;
    dsPridat: string;
    dsPridanoOk: string;
    dsPridatHint: string;
    dsSmazatSchranku: string;
    dsSmazatPotvrzeniSchranka: string;
    dsBiometrieOdemknout: string;
    dsSchrankaChybi: string;
    dsOvereniOdmitnuto: string;
    dsChybejiciSchranky: string;
    dsSchrankaLabel: string;
    dsPlacenaZprava: string;
    dsPlacenaHint: string;
    dsBiometrieUlozeni: string;
    dsBiometrieSmazani: string;
    dsSpatneUdaje: string;
    dsRow: string;
    dsRowHint: string;
    dsTitle: string;
    dsNastaveniTitle: string;
    dsPrehledTitle: string;
    dsDopisTitle: string;
    dsDavkaEmpty: string;
    dsPocetPripadu: string;
    dsCekaOdpovedi: string;
    dsNoCreds: string;
    dsNoCredsBtn: string;
    dsSchvalitBtn: string;
    dsStahnoutBtn: string;
    dsPrehledBtn: string;
    dsNastaveniBtn: string;
    dsVyradit: string;
    dsVratit: string;
    dsStupenLabel: string;
    dsStupen1: string;
    dsStupen2: string;
    dsStupen3: string;
    dsSpoustecSmlouva: string;
    dsSpoustec3m: string;
    dsLhuta: string;
    dsPotvrditTitle: string;
    dsPotvrditBody: string;
    dsPotvrditOk: string;
    dsZrusit: string;
    dsBiometrieZamitnuta: string;
    dsFazeOverovani: string;
    dsFazeOdesilani: string;
    dsFazeHlaseni: string;
    dsFazeSeznam: string;
    dsFazeStahovani: string;
    dsFazeDorucenky: string;
    dsHotovoTitle: string;
    dsHotovoOdeslano: string;
    dsHotovoStazeno: string;
    dsChybyTitle: string;
    dsChybaTitle: string;
    dsPrijemce: string;
    dsZakazka: string;
    dsZnacka: string;
    dsOtevritPdf: string;
    dsTextDopisu: string;
    dsOtevritZakazku: string;
    dsLogin: string;
    dsHeslo: string;
    dsHesloHint: string;
    dsVerzeTitle: string;
    dsVerzeApp: string;
    dsVerzeAktualizace: string;
    dsVerzeVestavena: string;
    dsZkontrolovatAktualizaci: string;
    dsAktualizaceStahuje: string;
    dsAktualizaceZadna: string;
    dsAktualizaceChyba: string;
    dsProstredi: string;
    dsProstrediTest: string;
    dsProstrediProd: string;
    dsOverit: string;
    dsOverenoAt: string;
    dsBiometrieChybi: string;
    dsOverenoOk: string;
    dsExpirace: string;
    dsSmazanoOk: string;
    dsVyplnUdaje: string;
    dsSouhrnOtevrene: string;
    dsSouhrnOdpovezeno: string;
    dsSouhrnVyreseno: string;
    dsSouhrnNedorucitelne: string;
    dsSouhrnCekaNavrh: string;
    dsFiltrVse: string;
    dsPrehledEmpty: string;
    dsDopisyLabel: string;
    dsOdpovediLabel: string;
    dsZadneOdpovedi: string;
    dsVytezeno: string;
    dsVitez: string;
    dsUcastnici: string;
    dsJistota: string;
    dsStavOTEVRENY: string;
    dsStavODPOVEZENO: string;
    dsStavVYRESENO: string;
    dsStavZAMITNUTO: string;
    dsStavNEDORUCITELNY: string;
    dsDopisNAVRH: string;
    dsDopisSCHVALENO: string;
    dsDopisODESLANO: string;
    dsDopisDORUCENO: string;
    dsDopisCHYBA: string;
    dsDopisVYRAZENO: string;
    dsTypPisemnaZprava: string;
    dsTypOznameniOVyberu: string;
    dsTypRozhodnutiOOdmitnuti: string;
    dsTypZruseniRizeni: string;
    dsTypJine: string;
    dsChybaNacteni: string;
    dsZkusitZnovu: string;
    // common
    title: string;
    back: string;
    loading: string;
    errorTitle: string;
    errorBody: string;
    retry: string;
    empty: string;
    save: string;
    saving: string;
    cancel: string;
    delete: string;
    confirm: string;
    close: string;
    add: string;
    done: string;
    actionFailed: string;
    // index rozcestník
    usersRow: string;
    usersRowHint: string;
    invoicesRow: string;
    invoicesRowHint: string;
    feedbackRow: string;
    feedbackRowHint: string;
    commsRow: string;
    commsRowHint: string;
    socialRow: string;
    socialRowHint: string;
    payoutsRow: string;
    payoutsRowHint: string;
    payoutPromptTitle: string;
    payoutPromptMsg: string;
    // users list
    usersTitle: string;
    searchUsers: string;
    statusActive: string;
    segAll: string;
    segNoFilter: string;
    segNoSub: string;
    statusInactive: string;
    statusAll: string;
    usersEmpty: string;
    unnamed: string;
    bandCritical: string;
    bandAtRisk: string;
    bandOk: string;
    bandHealthy: string;
    bandChampion: string;
    // user detail
    userDetailTitle: string;
    secProfile: string;
    secSubscriptions: string;
    secHealth: string;
    secActivity: string;
    secInvoices: string;
    secComments: string;
    secActions: string;
    lblEmail: string;
    lblName: string;
    lblCompany: string;
    lblPhone: string;
    lblRole: string;
    lblCreated: string;
    lblLastSeen: string;
    lblSource: string;
    lblUtm: string;
    lblVerified: string;
    yes: string;
    no: string;
    roleUser: string;
    roleAdmin: string;
    makeAdmin: string;
    makeUser: string;
    changeRoleTitle: string;
    changeRoleMsg: string;
    deleteUser: string;
    deleteUserTitle: string;
    deleteUserMsg: string;
    pause: string;
    resume: string;
    pausedBadge: string;
    srcApp: string;
    srcMobileWeb: string;
    srcWeb: string;
    healthScore: string;
    noSubs: string;
    noActivity: string;
    noInvoices: string;
    noComments: string;
    addComment: string;
    commentPlaceholder: string;
    deleteCommentTitle: string;
    deleteCommentMsg: string;
    paidUntil: string;
    trialEnds: string;
    // invoices
    invoicesTitle: string;
    searchInvoices: string;
    invoicesEmpty: string;
    openPdf: string;
    markPaid: string;
    markPaidTitle: string;
    markPaidMsg: string;
    paymentRefPlaceholder: string;
    kindProforma: string;
    kindTaxDoc: string;
    // feedback
    feedbackTitle: string;
    feedbackEmpty: string;
    feedbackDetailTitle: string;
    kindBug: string;
    kindImprovement: string;
    kindOther: string;
    kindMissingTender: string;
    kindWrongTender: string;
    // AI triáž (Feedback.aiTriage)
    triageTitle: string;
    triageConfidence: string;
    triageRootCause: string;
    triageSuggestedReply: string;
    triageScopeSystematic: string;
    triageScopeOneOff: string;
    triageAffected: string;
    triageCopy: string;
    triageCopied: string;
    triageEvidence: string;
    openTender: string;
    fbNew: string;
    fbInProgress: string;
    fbResolved: string;
    fbWontFix: string;
    fbDuplicate: string;
    filterAll: string;
    adminNote: string;
    adminNotePlaceholder: string;
    saveNote: string;
    grantMonth: string;
    grantMonthTitle: string;
    grantMonthMsg: string;
    deleteFeedbackTitle: string;
    deleteFeedbackMsg: string;
    attachments: string;
    changeStatus: string;
    secMessage: string;
    secUser: string;
    anonymous: string;
    // communications
    commsTitle: string;
    commsEmpty: string;
    searchEmails: string;
    emailDetailTitle: string;
    dirAll: string;
    dirIn: string;
    dirOut: string;
    allStatuses: string;
    allCategories: string;
    emailFrom: string;
    emailTo: string;
    emailSubject: string;
    emailBody: string;
    noBody: string;
    // social
    socialTitle: string;
    socialEmpty: string;
    socialDetailTitle: string;
    kindPost: string;
    kindAd: string;
    generate: string;
    generateTitle: string;
    generateMsg: string;
    generating: string;
    approve: string;
    reject: string;
    rejectTitle: string;
    rejectMsg: string;
    editCaption: string;
    saveCaption: string;
    deletePostTitle: string;
    deletePostMsg: string;
    repliesTitle: string;
    repliesBtn: string;
    actionsBtn: string;
    // Claude session běžící na serveru (components/OpenInClaude.tsx)
    claudeTitulek: string;
    claudeBezi: string;
    claudeFronta: string;
    claudeBezAdresy: string;
    claudeOtevritSession: string;
    claudeOtevritClaude: string;
    claudeZadaniTitulek: string;
    claudeZavrit: string;
    claudeFallback: string;
    claudeSelhaloObecne: string;
    filterStatus: string;
    filterKind: string;
    filterCountry: string;
    repliesEmpty: string;
    replyApprove: string;
    replyReject: string;
    replyDelete: string;
    withLink: string;
    replyDeleteTitle: string;
    replyDeleteMsg: string;
    replyRejectTitle: string;
    cycleApprove: string;
    cycleReject: string;
    cycleApproveTitle: string;
    cycleApproveMsg: string;
    cycleRejectTitle: string;
    cycleRejectMsg: string;
    relevance: string;
    scheduledFor: string;
    country: string;
    allCountries: string;
    draftReply: string;
    perfBtn: string;
    perfTitle: string;
    perfEmpty: string;
    showTranslations: string;
    editVisual: string;
    saveVisual: string;
    rerender: string;
    rerendering: string;
    headlineLabel: string;
    subheadlineLabel: string;
    featuresLabel: string;
    openLink: string;
    registerLinkLabel: string;
    platformsLabel: string;
    publishedAt: string;
    // fronty práce (úkoly session)
    ukolyRow: string;
    ukolyRowHint: string;
    ukolyTitle: string;
    ukolyEmpty: string;
    ukolyAll: string;
    ukolyFilterTitle: string;
    ukolyTargetTitle: string;
    ukolyTargetLabel: string;
    ukolyShowClosed: string;
    ukolyHideClosed: string;
    ukolyPlaceholder: string;
    ukolyAdd: string;
    ukolyNextStep: string;
    ukolyNextStepHint: string;
    ukolyStatusNEW: string;
    ukolyStatusIN_PROGRESS: string;
    ukolyStatusBLOCKED: string;
    ukolyStatusDONE: string;
    ukolyStatusDROPPED: string;
    ukolySaveFailed: string;
    // triáž příchozí pošty
    inboxTitle: string;
    inboxRow: string;
    inboxRowHint: string;
    inboxPending: string;
    inboxAll: string;
    inboxEmpty: string;
    inboxFrom: string;
    inboxOriginal: string;
    inboxSummary: string;
    inboxReasons: string;
    inboxDeadline: string;
    inboxOffers: string;
    inboxFix: string;
    inboxFixHint: string;
    inboxCopyCommand: string;
    inboxSuggestedReply: string;
    inboxReplyHint: string;
    inboxCopyReply: string;
    inboxCopied: string;
    inboxDecisionNote: string;
    inboxApprove: string;
    inboxReject: string;
    inboxMarkDone: string;
    inboxDecided: string;
    inboxProposalOnly: string;
    inboxApproveSends: string;
    inboxAsk: string;
    inboxAskPlaceholder: string;
    inboxAskSend: string;
    inboxAskSending: string;
    inboxAskPending: string;
    inboxReplySubject: string;
    inboxReplySent: string;
    inboxReplyFailed: string;

    // Veritra · Reporty
    repRow: string;
    repRowHint: string;
    repTitle: string;
    repModelRow: string;
    repModelRowHint: string;
    repSubjektyRow: string;
    repSubjektyRowHint: string;
    repCenyRow: string;
    repCenyRowHint: string;
    repKonkRow: string;
    repKonkRowHint: string;
    repIntro: string;
    repNotDeployed: string;
    repErrorTitle: string;
    repRetry: string;
    repEmpty: string;
    repSearch: string;
    repLoad: string;
    repCountry: string;
    repCpv: string;
    repCpvHint: string;
    repCpvInvalid: string;
    repYearFrom: string;
    repYearTo: string;
    repNuts: string;
    repOptional: string;
    repBuyerIco: string;
    repFilters: string;
    repSample: string;
    repSegmentTooBig: string;
    repSegmentEmpty: string;
    repModelTitle: string;
    repModelIntro: string;
    repModelNoCountry: string;
    repModelQ: string;
    repModelQPh: string;
    repModelLatest: string;
    repModelFound: string;
    repModelQuality: string;
    repModelQualityHint: string;
    repModelNoPredictions: string;
    repModelStored: string;

    // Reporty — 2. kolo (země, firmy, prokliky, stránkování)
    repCountrySearch: string;
    repBuckets: string;
    repBucketsHint: string;
    repBucketUnknown: string;
    repByIco: string;
    repNameOnlyHint: string;
    repRegistryRecalc: string;
    repRivalsHint: string;
    repWinsHint: string;
    repContractsCut: string;
    repOrigin: string;
    repOrigin_soutez: string;
    repOrigin_objednavka: string;
    repOrigin_dodatek: string;
    repOrigin_ramcova: string;
    repOrigin_neurceno: string;
    repOrigin_soutez_odvozena: string;
    repOrigin_jina: string;
    repOrigin_vedlejsi: string;
    repContractsFromCompetitions: string;
    repBuyerMatched: string;
    repCountryRows: string;
    repNotInOurData: string;
    repDefunct: string;
    repAresDown: string;
    repParticipationsTitle: string;
    repParticipationsHint: string;
    repOffered: string;
    repOutcomeUnknown: string;
    repWon: string;
    repLost: string;
    repRank: string;
    repWinsByNameWarn: string;
    repContracts: string;
    repContractsHint: string;
    repContractsPending: string;
    repContractsCount: string;
    repContractsVolume: string;
    repSubject: string;
    repCounterparty: string;
    repAmount: string;
    repDirectHint: string;
    repOpenPriceLevels: string;
    repOpenCompetition: string;
    repOpenProfile: string;
    repOpenTender: string;
    repAwardDetail: string;
    repPaywallTitle: string;
    repAccessLabel: string;
    repAccessOn: string;
    repAccessOff: string;
    repEnable: string;
    repDisable: string;
    repPaywallBody: string;
    repPaywallContact: string;
    repPaywallWrite: string;
    repActivating: string;
    repActivated: string;
    repActivateError: string;
    repBetaTitle: string;
    repBetaBody: string;
    repBiddersTitle: string;
    repBiddersIncomplete: string;
    repBiddersNone: string;
    repAwardNotFound: string;
    repFilterYear: string;
    repBucketCompetitive: string;
    repBucketSingle: string;
    repBucketDirect: string;
    repClearFilter: string;
    repFilteredLocally: string;
    repSharedTenders: string;
    repSharedPending: string;
    repSource: string;
    repOpenInBrowser: string;
    repNothingToShow: string;
    repCompetitor: string;
    repPredictedRival: string;
    repNoRegNo: string;
    repNoRegNoHint: string;
    repModelNoEval: string;
    repPredictionsN: string;
    repWithP1: string;
    repEvaluated: string;
    repCoverage: string;
    repP2Mae: string;
    repP1Hit: string;
    repAvgQ50: string;
    repAvgWidth: string;
    repVersion: string;
    repLastRun: string;
    repDetailTitle: string;
    repP1Title: string;
    repP1None: string;
    repP2Title: string;
    repP3Title: string;
    repP3Hint: string;
    repNoEstimate: string;
    repOlderPredictions: string;
    repReality: string;
    repNoLink: string;
    repBidders: string;
    repNoBidders: string;
    repNoPrediction: string;
    repProbability: string;
    repEstimate: string;
    repDeadline: string;
    repPublished: string;
    repProcedure: string;
    repPortal: string;
    repActive: string;
    repClosed: string;
    repPredictedAt: string;
    repOpenSource: string;
    repHasPrediction: string;
    repSubjektyTitle: string;
    repSubjQ: string;
    repSubjQPh: string;
    repSubjResults: string;
    repSubjHint: string;
    repSupplier: string;
    repBuyer: string;
    repProfileSupplier: string;
    repProfileBuyer: string;
    repWins: string;
    repWinsAwards: string;
    repObdobi: string;
    repObdobiLetos: string;
    repObdobi12m: string;
    repObdobi3y: string;
    repObdobiVse: string;
    repObdobiLoni: string;
    repObdobiDnes: string;
    repFirmaVybrat: string;
    repPouzit: string;
    repZavrit: string;
    repRoleVyber: string;
    repContractsInRegistry: string;
    repParticipations: string;
    repWinRate: string;
    repVolumeWon: string;
    repTopBuyers: string;
    repTopWinners: string;
    repCpvMix: string;
    repWinsByYear: string;
    repBidsByYear: string;
    repVolumeByYear: string;
    repTendersByYear: string;
    repLastAwards: string;
    repRivals: string;
    repLiveTenders: string;
    repRegistryNote: string;
    repAvgBids: string;
    repOneBidShare: string;
    repPriceVsEstimate: string;
    repCriteria: string;
    repAwards: string;
    repCompetitive: string;
    repDirect: string;
    repCancelled: string;
    repPeriod: string;
    repAliases: string;
    repRole: string;
    repRegNo: string;
    repNotInRegistry: string;
    repCenyTitle: string;
    repCenyPrices: string;
    repCenyEstimates: string;
    repCenyRatio: string;
    repCenyEurNote: string;
    repBidDistribution: string;
    repBidsTenPlus: string;
    repTrendByYear: string;
    repMedianPrice: string;
    repMedianRatio: string;
    repQuartiles: string;
    repMin: string;
    repQ1: string;
    repMedian: string;
    repQ3: string;
    repMax: string;
    repPriceEqualsEstimate: string;
    repNoPriceData: string;
    repKonkTitle: string;
    repKonkFirms: string;
    repKonkWinners: string;
    repKonkPairs: string;
    repKonkPairsHint: string;
    repKonkTrend: string;
    repKonkCap: string;
    repKonkNoBids: string;
    repTendersWithBids: string;
    repBidSample: string;
  };
}

// Admin sekce je owner-only interní nástroj → reálné cs+en, jinde EN fallback.
const ADMIN_CS: Dict["admin"] = {
  // Datová schránka (vymáhání výsledků zakázek)
  dsOvereniSelhaloId: "ISDS nevrátilo ID schránky — přihlášení funguje, ale schránku nelze identifikovat.",
  dsUctyTitle: "Nastavené schránky",
  dsUctyPrazdne: "Zatím není nastavená žádná schránka.",
  dsPridatTitle: "Přidat schránku",
  dsPridat: "Přidat a ověřit",
  dsPridanoOk: "Schránka {nazev} ({dbId}) uložena.",
  dsPridatHint: "ID schránky a název držitele si aplikace zjistí sama z ISDS — neopisuj je.",
  dsSmazatSchranku: "Smazat schránku",
  dsSmazatPotvrzeniSchranka: "Opravdu smazat údaje ke schránce {nazev} z telefonu?",
  dsBiometrieOdemknout: "Odemkni heslo ke schránce {schranka}",
  dsSchrankaChybi: "Schránka {dbId} není v telefonu nastavená — dopisy přeskočeny.",
  dsOvereniOdmitnuto: "Ověření pro schránku {schranka} se nezdařilo — přeskočeno.",
  dsChybejiciSchranky: "Chybí údaje ke schránkám: {seznam}",
  dsSchrankaLabel: "Schránka",
  dsPlacenaZprava: "placená zpráva",
  dsPlacenaHint: "Schránka není OVM — půjde Poštovní datová zpráva placená z kreditu (10 Kč).",
  dsBiometrieUlozeni: "Potvrď uložení údajů k datové schránce",
  dsBiometrieSmazani: "Potvrď smazání údajů k datové schránce",
  dsSpatneUdaje: "Přihlášení odmítnuto (HTTP 401) — zkontroluj jméno a heslo. Opakované pokusy vedou k dočasné blokaci.",
  dsRow: "Datová schránka",
  dsRowHint: "Vymáhání výsledků zakázek",
  dsTitle: "Datová schránka",
  dsNastaveniTitle: "Nastavení datové schránky",
  dsPrehledTitle: "Přehled vymáhání",
  dsDopisTitle: "Dopis",
  dsDavkaEmpty: "Žádné dopisy nečekají na schválení.",
  dsPocetPripadu: "Otevřených případů: {n}",
  dsCekaOdpovedi: "Čekají odpovědi ke stažení.",
  dsNoCreds: "V telefonu není nastavená žádná datová schránka.",
  dsNoCredsBtn: "Nastavit schránku",
  dsSchvalitBtn: "Schválit a odeslat ({n})",
  dsStahnoutBtn: "Jen stáhnout odpovědi",
  dsPrehledBtn: "Přehled případů",
  dsNastaveniBtn: "Nastavení",
  dsVyradit: "Vyřadit",
  dsVratit: "Vrátit do dávky",
  dsStupenLabel: "Stupeň {n}",
  dsStupen1: "připomínka § 217",
  dsStupen2: "žádost podle InfZ",
  dsStupen3: "stížnost § 16a",
  dsSpoustecSmlouva: "Smlouva v registru",
  dsSpoustec3m: "3 měsíce bez výsledku",
  dsLhuta: "Lhůta",
  dsPotvrditTitle: "Odeslat dopisy?",
  dsPotvrditBody: "Do datových schránek zadavatelů odejde {n} dopisů. Odeslání nejde vzít zpět.",
  dsPotvrditOk: "Odeslat",
  dsZrusit: "Zrušit",
  dsBiometrieZamitnuta: "Ověření se nezdařilo — akce zrušena.",
  dsFazeOverovani: "Ověřuji příjemce {i}/{n}",
  dsFazeOdesilani: "Odesílám {i}/{n}",
  dsFazeHlaseni: "Zapisuji výsledky",
  dsFazeSeznam: "Načítám seznam došlých zpráv",
  dsFazeStahovani: "Stahuji odpověď {i}/{n}",
  dsFazeDorucenky: "Stahuji doručenky {i}/{n}",
  dsHotovoTitle: "Hotovo",
  dsHotovoOdeslano: "Odesláno {odeslano}, chyby {chyby}.",
  dsHotovoStazeno: "Staženo {stazeno} odpovědí, doručenek {dorucenky}.",
  dsChybyTitle: "Chyby",
  dsChybaTitle: "Nepovedlo se",
  dsPrijemce: "Příjemce",
  dsZakazka: "Zakázka",
  dsZnacka: "Naše značka",
  dsOtevritPdf: "Otevřít PDF",
  dsTextDopisu: "Text dopisu",
  dsOtevritZakazku: "Otevřít zakázku",
  dsLogin: "Přihlašovací jméno",
  dsHeslo: "Heslo",
  dsHesloHint: "Heslo se uloží do zabezpečeného úložiště telefonu za biometrii, zvlášť pro každou schránku. Na server se neposílá nikdy.",
  dsVerzeTitle: "Verze aplikace",
  dsVerzeApp: "Aplikace {verze}",
  dsVerzeAktualizace: "Aktualizace z {kdy}",
  dsVerzeVestavena: "Běží vestavěná verze z instalace, žádná aktualizace zatím nedošla.",
  dsZkontrolovatAktualizaci: "Zkontrolovat aktualizaci",
  dsAktualizaceStahuje: "Stahuji novou verzi, aplikace se za chvíli sama restartuje.",
  dsAktualizaceZadna: "Máš nejnovější verzi.",
  dsAktualizaceChyba: "Aktualizaci se nepodařilo stáhnout: {duvod}",
  dsProstredi: "Prostředí",
  dsProstrediTest: "Testovací",
  dsProstrediProd: "Ostrá schránka",
  dsOverit: "Ověřit přihlášení",
  dsOverenoAt: "Naposledy ověřeno {kdy}",
  dsBiometrieChybi: "Zařízení nemá nastavenou biometrii ani zámek obrazovky — údaje k datové schránce nelze bezpečně uložit.",
  dsOverenoOk: "Přihlášení funguje: {jmeno}, role {role}.",
  dsExpirace: "Heslo vyprší {kdy}.",
  dsSmazanoOk: "Údaje z telefonu smazány.",
  dsVyplnUdaje: "Vyplň přihlašovací jméno i heslo.",
  dsSouhrnOtevrene: "Otevřené",
  dsSouhrnOdpovezeno: "Odpovězeno",
  dsSouhrnVyreseno: "Vyřešeno",
  dsSouhrnNedorucitelne: "Nedoručitelné",
  dsSouhrnCekaNavrh: "Čeká návrh",
  dsFiltrVse: "Vše",
  dsPrehledEmpty: "Žádné případy.",
  dsDopisyLabel: "Dopisy",
  dsOdpovediLabel: "Odpovědi",
  dsZadneOdpovedi: "Zatím bez odpovědi.",
  dsVytezeno: "Vytěženo",
  dsVitez: "Vítěz",
  dsUcastnici: "Účastníci",
  dsJistota: "Jistota",
  dsStavOTEVRENY: "Otevřený",
  dsStavODPOVEZENO: "Odpovězeno",
  dsStavVYRESENO: "Vyřešeno",
  dsStavZAMITNUTO: "Zamítnuto",
  dsStavNEDORUCITELNY: "Nedoručitelný",
  dsDopisNAVRH: "Návrh",
  dsDopisSCHVALENO: "Schváleno",
  dsDopisODESLANO: "Odesláno",
  dsDopisDORUCENO: "Doručeno",
  dsDopisCHYBA: "Chyba",
  dsDopisVYRAZENO: "Vyřazeno",
  dsTypPisemnaZprava: "Písemná zpráva zadavatele",
  dsTypOznameniOVyberu: "Oznámení o výběru",
  dsTypRozhodnutiOOdmitnuti: "Rozhodnutí o odmítnutí",
  dsTypZruseniRizeni: "Zrušení řízení",
  dsTypJine: "Jiné",
  dsChybaNacteni: "Data se nepodařilo načíst.",
  dsZkusitZnovu: "Zkusit znovu",
  title: "Admin",
  back: "Zpět",
  loading: "Načítám…",
  errorTitle: "Něco se pokazilo",
  errorBody: "Nepodařilo se načíst data. Zkus to znovu.",
  retry: "Zkusit znovu",
  empty: "Nic tu není.",
  save: "Uložit",
  saving: "Ukládám…",
  cancel: "Zrušit",
  delete: "Smazat",
  confirm: "Potvrdit",
  close: "Zavřít",
  add: "Přidat",
  done: "Hotovo",
  actionFailed: "Akce selhala.",
  usersRow: "Uživatelé",
  usersRowHint: "Účty, předplatná, zdraví, komentáře",
  invoicesRow: "Faktury",
  invoicesRowHint: "Vyhledávání, PDF, označit zaplaceno",
  feedbackRow: "Zpětná vazba",
  feedbackRowHint: "Bugy, návrhy, chybějící zakázky",
  commsRow: "Komunikace",
  commsRowHint: "Log e-mailů",
  socialRow: "Sociální sítě",
  socialRowHint: "Fronta příspěvků a odpovědí",
  payoutsRow: "Výplaty provizí",
  payoutsRowHint: "Souhrn referral výplat za rok",
  payoutPromptTitle: "Výplaty provizí",
  payoutPromptMsg: "Zadej rok",
  usersTitle: "Uživatelé",
  searchUsers: "Hledat e-mail / jméno / firmu",
  statusActive: "Aktivní",
  segAll: "Vše",
  segNoFilter: "Bez filtru",
  segNoSub: "Bez aktivace",
  statusInactive: "Neaktivní",
  statusAll: "Vše",
  usersEmpty: "Žádní uživatelé.",
  unnamed: "(bez jména)",
  bandCritical: "Kritický",
  bandAtRisk: "Ohrožený",
  bandOk: "OK",
  bandHealthy: "Zdravý",
  bandChampion: "Šampion",
  userDetailTitle: "Uživatel",
  secProfile: "Profil",
  secSubscriptions: "Předplatná",
  secHealth: "Zdraví účtu",
  secActivity: "Aktivita",
  secInvoices: "Faktury",
  secComments: "Komentáře",
  secActions: "Akce",
  lblEmail: "E-mail",
  lblName: "Jméno",
  lblCompany: "Firma",
  lblPhone: "Telefon",
  lblRole: "Role",
  lblCreated: "Vytvořeno",
  lblLastSeen: "Naposledy viděn",
  lblSource: "Zdroj registrace",
  lblUtm: "Marketingový zdroj (UTM)",
  lblVerified: "Ověřený e-mail",
  yes: "Ano",
  no: "Ne",
  roleUser: "USER",
  roleAdmin: "ADMIN",
  makeAdmin: "Povýšit na ADMIN",
  makeUser: "Změnit na USER",
  changeRoleTitle: "Změnit roli",
  changeRoleMsg: "Opravdu změnit roli tohoto uživatele?",
  deleteUser: "Smazat uživatele",
  deleteUserTitle: "Smazat uživatele",
  deleteUserMsg: "Trvale smaže účet i data. Tuto akci nelze vzít zpět.",
  pause: "Pozastavit",
  resume: "Obnovit",
  pausedBadge: "Pozastaveno",
  srcApp: "App",
  srcMobileWeb: "Mobilní web",
  srcWeb: "Web",
  healthScore: "Skóre",
  noSubs: "Žádná předplatná.",
  noActivity: "Žádná aktivita.",
  noInvoices: "Žádné faktury.",
  noComments: "Žádné komentáře.",
  addComment: "Přidat komentář",
  commentPlaceholder: "Napiš interní poznámku…",
  deleteCommentTitle: "Smazat komentář",
  deleteCommentMsg: "Opravdu smazat tento komentář?",
  paidUntil: "Zaplaceno do",
  trialEnds: "Trial do",
  invoicesTitle: "Faktury",
  searchInvoices: "Hledat číslo / odběratel / IČO / e-mail",
  invoicesEmpty: "Žádné faktury.",
  openPdf: "Otevřít PDF",
  markPaid: "Označit zaplaceno",
  markPaidTitle: "Označit zaplaceno",
  markPaidMsg: "Označit tuto proformu jako zaplacenou a vystavit daňový doklad?",
  paymentRefPlaceholder: "Reference platby (volitelné)",
  kindProforma: "Proforma",
  kindTaxDoc: "Daňový doklad",
  feedbackTitle: "Zpětná vazba",
  feedbackEmpty: "Žádná zpětná vazba.",
  feedbackDetailTitle: "Detail",
  kindBug: "Bug",
  kindImprovement: "Návrh",
  kindOther: "Jiné",
  kindMissingTender: "Chybějící zakázka",
  kindWrongTender: "Chybná zakázka",
  triageTitle: "AI triáž",
  triageConfidence: "jistota",
  triageRootCause: "Příčina",
  triageSuggestedReply: "Návrh odpovědi",
  triageScopeSystematic: "Systematická chyba",
  triageScopeOneOff: "Jednorázová chyba",
  triageAffected: "Odhad dopadu",
  triageCopy: "Kopírovat",
  triageCopied: "Zkopírováno ✓",
  triageEvidence: "Podklady (JSON)",
  openTender: "Otevřít zakázku",
  fbNew: "Nový",
  fbInProgress: "V řešení",
  fbResolved: "Vyřešeno",
  fbWontFix: "Neřeší se",
  fbDuplicate: "Duplicita",
  filterAll: "Vše",
  adminNote: "Interní poznámka",
  adminNotePlaceholder: "Poznámka adminů…",
  saveNote: "Uložit poznámku",
  grantMonth: "Přidat měsíc zdarma",
  grantMonthTitle: "Přidat měsíc",
  grantMonthMsg: "Prodloužit předplatné o měsíc jako poděkování?",
  deleteFeedbackTitle: "Smazat zpětnou vazbu",
  deleteFeedbackMsg: "Opravdu smazat tento záznam?",
  attachments: "Přílohy",
  changeStatus: "Změnit stav",
  secMessage: "Zpráva",
  secUser: "Uživatel",
  anonymous: "Anonym",
  commsTitle: "Komunikace",
  commsEmpty: "Žádné e-maily.",
  searchEmails: "Hledat příjemce / předmět",
  emailDetailTitle: "E-mail",
  dirAll: "Vše",
  dirIn: "Příchozí",
  dirOut: "Odchozí",
  allStatuses: "Všechny stavy",
  allCategories: "Všechny kategorie",
  emailFrom: "Od",
  emailTo: "Komu",
  emailSubject: "Předmět",
  emailBody: "Obsah",
  noBody: "Bez obsahu.",
  socialTitle: "Sociální sítě",
  socialEmpty: "Žádné příspěvky.",
  socialDetailTitle: "Příspěvek",
  kindPost: "Post",
  kindAd: "Reklama",
  generate: "Vygenerovat příspěvek",
  generateTitle: "Vygenerovat",
  generateMsg: "Vygenerovat nový příspěvek?",
  generating: "Generuji…",
  approve: "Schválit",
  reject: "Odmítnout",
  rejectTitle: "Odmítnout",
  rejectMsg: "Zadej důvod (volitelné)",
  editCaption: "Upravit text",
  saveCaption: "Uložit text",
  deletePostTitle: "Smazat příspěvek",
  deletePostMsg: "Opravdu smazat tento příspěvek?",
  repliesTitle: "Odpovědi (X)",
  repliesBtn: "Odpovědi",
  actionsBtn: "Akce",
  claudeTitulek: "Session běží na serveru",
  claudeBezi: "Session {jmeno} běží na serveru.",
  claudeFronta: "Session je ve frontě. Na serveru běží maximum session naráz; jakmile se uvolní místo, naskočí. Zkus to za chvíli.",
  claudeBezAdresy: " Adresa session ještě nedorazila — najdeš ji v appce Claude pod Remote Control.",
  claudeOtevritSession: "Otevřít session",
  claudeOtevritClaude: "Otevřít Claude",
  claudeZadaniTitulek: "Zadání pro Claude",
  claudeZavrit: "Zavřít",
  claudeFallback: "Session na serveru se spustit nepodařila ({chyba}).\n\nNíže je zadání — označ, zkopíruj a vlož do nové konverzace v Claude. Nebude mít přístup k datům, ale poradí.\n\n{zadani}",
  claudeSelhaloObecne: "Session se nepodařilo spustit.",
  filterStatus: "Stav",
  filterKind: "Druh",
  filterCountry: "Země",
  repliesEmpty: "Žádné odpovědi ke schválení.",
  replyApprove: "Schválit a odeslat",
  replyReject: "Odmítnout",
  replyDelete: "Smazat",
  withLink: "S odkazem",
  replyDeleteTitle: "Smazat odpověď",
  replyDeleteMsg: "Opravdu smazat tuto odpověď?",
  replyRejectTitle: "Odmítnout odpověď",
  cycleApprove: "Schválit várku",
  cycleReject: "Odmítnout várku",
  cycleApproveTitle: "Schválit várku",
  cycleApproveMsg: "Schválit všechny čekající příspěvky v cyklu?",
  cycleRejectTitle: "Odmítnout várku",
  cycleRejectMsg: "Odmítnout všechny čekající příspěvky v cyklu?",
  relevance: "Relevance",
  scheduledFor: "Naplánováno",
  country: "Země",
  allCountries: "Všechny země",
  draftReply: "Návrh odpovědi",
  perfBtn: "Výkon",
  perfTitle: "Výkon publikací",
  perfEmpty: "Zatím nic nepublikováno.",
  showTranslations: "Překlady",
  editVisual: "Upravit vizuál",
  saveVisual: "Uložit + přegenerovat",
  rerender: "Přegenerovat obrázek",
  rerendering: "Generuji obrázek…",
  headlineLabel: "Titulek",
  subheadlineLabel: "Podtitulek",
  featuresLabel: "Funkce (1 na řádek, max 4)",
  openLink: "Otevřít",
  registerLinkLabel: "Odkaz registrace",
  platformsLabel: "Sítě",
  publishedAt: "Publikováno",
    // fronty práce (úkoly session)
    ukolyRow: "Fronty práce",
    ukolyRowHint: "Úkoly rozdělené po sessions",
    ukolyTitle: "Fronty práce",
    ukolyEmpty: "Fronta je prázdná.",
    ukolyAll: "Vše",
    ukolyFilterTitle: "Zobrazit frontu",
    ukolyTargetTitle: "Zařadit do fronty",
    ukolyTargetLabel: "Fronta",
    ukolyShowClosed: "Ukázat uzavřené",
    ukolyHideClosed: "Skrýt uzavřené",
    ukolyPlaceholder: "Co je potřeba udělat",
    ukolyAdd: "Přidat",
    ukolyNextStep: "Další krok",
    ukolyNextStepHint: "Co udělat, až se k úkolu vrátíš",
    ukolyStatusNEW: "nový",
    ukolyStatusIN_PROGRESS: "rozpracovaný",
    ukolyStatusBLOCKED: "blokovaný",
    ukolyStatusDONE: "hotový",
    ukolyStatusDROPPED: "zahozený",
    ukolySaveFailed: "Uložení se nepovedlo.",
    // triáž příchozí pošty
    inboxTitle: "Pošta",
    inboxRow: "Pošta",
    inboxRowHint: "Návrhy triáže příchozí pošty",
    inboxPending: "K rozhodnutí",
    inboxAll: "Vše",
    inboxEmpty: "Žádné návrhy k rozhodnutí.",
    inboxFrom: "Od",
    inboxOriginal: "Původní mail",
    inboxSummary: "Shrnutí",
    inboxReasons: "Důvody",
    inboxDeadline: "Lhůta",
    inboxOffers: "Nabídky",
    inboxFix: "Návrh opravy",
    inboxFixHint: "Příkaz se sám nespouští — zkopíruj ho do konzole na serveru.",
    inboxCopyCommand: "Kopírovat příkaz",
    inboxSuggestedReply: "Návrh odpovědi",
    inboxReplyHint: "Text můžeš přepsat, odešle se přesně to, co je tady.",
    inboxCopyReply: "Kopírovat odpověď",
    inboxCopied: "Zkopírováno",
    inboxDecisionNote: "Poznámka k rozhodnutí (nepovinné)",
    inboxApprove: "Schválit",
    inboxReject: "Odmítnout",
    inboxMarkDone: "Hotovo",
    inboxDecided: "Rozhodnuto",
    inboxProposalOnly: "Tohle je jen návrh. Schválením se nic neodešle.",
    inboxApproveSends: "Schválením se odpověď rovnou odešle odesílateli.",
    inboxAsk: "Doptat se na rozbor",
    inboxAskPlaceholder: "Zeptej se na cokoli k tomuhle mailu…",
    inboxAskSend: "Odeslat dotaz",
    inboxAskSending: "Odesílám…",
    inboxAskPending: "Přemýšlím nad odpovědí…",
    inboxReplySubject: "Předmět odpovědi",
    inboxReplySent: "Odpověď odeslána",
    inboxReplyFailed: "Odpověď se nepodařilo odeslat",

    // Veritra · Reporty
    repRow: "Reporty",
    repRowHint: "Model, dodavatelé, cenové hladiny, konkurence",
    repTitle: "Reporty",
    repModelRow: "Model",
    repModelRowHint: "Uložené predikce a kvalita modelu",
    repSubjektyRow: "Profil firmy",
    repSubjektyRowHint: "Výhry, účasti, konkurence a smlouvy firmy — výchozí je vaše firma",
    repCenyRow: "Cenové hladiny",
    repCenyRowHint: "Kvartily cen v segmentu země × CPV × roky",
    repKonkRow: "Konkurence",
    repKonkRowHint: "Kdo v segmentu soutěží a s kým se potkává",
    repIntro: "Data Veritry (zadání a nabídky z evropských registrů), jen čtení.",
    repNotDeployed: "Report zatím není na serveru dostupný — backend se teprve nasazuje. Zkus to za chvíli.",
    repErrorTitle: "Report se nenačetl",
    repRetry: "Zkusit znovu",
    repEmpty: "Nic nenalezeno.",
    repSearch: "Hledat",
    repLoad: "Načíst",
    repCountry: "Země",
    repCpv: "CPV prefix",
    repCpvHint: "2–5 číslic",
    repCpvInvalid: "CPV prefix musí mít 2–5 číslic.",
    repYearFrom: "Rok od",
    repYearTo: "Rok do",
    repNuts: "NUTS",
    repOptional: "nepovinné",
    repBuyerIco: "Zadavatel (IČ)",
    repFilters: "Filtry",
    repSample: "Vzorek",
    repSegmentTooBig: "Segment je moc velký (přes {n} zadání). Zuž filtr — kratší rozmezí let, delší CPV prefix nebo NUTS.",
    repSegmentEmpty: "V tomhle segmentu nejsou žádná zadání.",
    repModelTitle: "Model",
    repModelIntro: "Predikce se počítají mimo appku (Python) a ukládají do databáze — tady se jen čtou.",
    repModelNoCountry: "Model pro tuto zemi není.",
    repModelQ: "Zakázka — id nebo text v názvu",
    repModelQPh: "1334139 / chodník",
    repModelLatest: "Poslední uložené predikce",
    repModelFound: "Nalezené zakázky",
    repModelQuality: "Kvalita modelu po zemích",
    repModelQualityHint: "U každé metriky je n = počet vzorků, ze kterých se počítá. Metrika bez n se neukazuje.",
    repModelNoPredictions: "Žádné uložené predikce.",
    repModelStored: "uložené predikce",

    // Reporty — 2. kolo (země, firmy, prokliky, stránkování)
    repCountrySearch: "Hledat zemi",
    repBuckets: "Druh řízení",
    repBucketsHint: "Rozhoduje počet nabídek, ne označení od portálu — u malých zakázek portál hlásí soutěž i tam, kde zadavatel oslovil jedinou firmu.",
    repBucketUnknown: "Neznámo",
    repByIco: "{n} podle IČO",
    repNameOnlyHint: "{n} z toho se páruje jen podle názvu — subjekt vystupuje pod víc zápisy, takže mezi nimi mohou být i cizí firmy.",
    repRegistryRecalc: "Souhrny v seznamu firem se přepočítávají jednou týdně (naposled {d}), čísla v profilu se počítají teď.",
    repRivalsHint: "Klik na „společné zakázky“ zúží účasti na ty, kde podaly obě firmy.",
    repWinsHint: "Zakázky, kde subjekt vystupuje jako vítěz.",
    repContractsCut: "Registr smluv od července 2016, smlouvy od {n} Kč bez DPH, aktualizace denně. Jiný zdroj než výsledky řízení výš, čísla se nemusí krýt.",
    repOrigin: "původ",
    repOrigin_soutez: "soutěž",
    repOrigin_objednavka: "objednávka",
    repOrigin_dodatek: "dodatek",
    repOrigin_ramcova: "rámcová",
    repOrigin_neurceno: "neurčeno",
    repOrigin_soutez_odvozena: "soutěž (odvozeno)",
    repOrigin_jina: "jiná",
    repOrigin_vedlejsi: "dílčí plnění",
    repContractsFromCompetitions: "Smluv ze soutěží",
    repBuyerMatched: "Filtr se chytil na: {name}",
    repCountryRows: "{n} zadání",
    repNotInOurData: "v našich datech zatím není",
    repDefunct: "zaniklá",
    repAresDown: "Rejstřík firem se teď nepodařilo dotázat — ukazujeme jen naše data.",
    repParticipationsTitle: "Účasti v soutěžích",
    repParticipationsHint: "Co subjekt podal, bez ohledu na výsledek. Výhry jsou podmnožina.",
    repOffered: "nabídnutá cena",
    repOutcomeUnknown: "neuvedeno",
    repWon: "vyhrál",
    repLost: "nevyhrál",
    repRank: "pořadí",
    repWinsByNameWarn: "Výhry se párovaly jen podle názvu — subjekt nemá registrační číslo, takže mezi nimi mohou být i cizí firmy se stejným názvem.",
    repContracts: "Smlouvy v registru smluv",
    repContractsHint: "Jen ČR. Původ: soutěž = smlouva spárovaná se zadáním v našich datech (IČO obou stran, datum, hodnota); objednávka, dodatek a rámcová podle předmětu; jinak neurčeno.",
    repContractsPending: "Server tuhle část zatím neposílá.",
    repContractsCount: "Smluv",
    repContractsVolume: "Objem smluv",
    repSubject: "Předmět",
    repCounterparty: "Protistrana",
    repAmount: "Částka",
    repDirectHint: "Jako „přímé zadání“ se počítá jen to, co tak označil sám portál. Skutečné zadání bez soutěže bývá vidět až ve smlouvách.",
    repOpenPriceLevels: "Cenové hladiny",
    repOpenCompetition: "Konkurence",
    repOpenProfile: "Profil",
    repOpenTender: "Detail zakázky",
    repAwardDetail: "Detail zadání",
    repPaywallTitle: "Modul Reporty brzy spustíme",
    repAccessLabel: "Reporty (služba s předplatným)",
    repAccessOn: "zapnuto z administrace",
    repAccessOff: "bez přístupu",
    repEnable: "Zapnout",
    repDisable: "Vypnout",
    repPaywallBody: "Cenové hladiny oborů, konkurence v segmentu, profily dodavatelů a zadavatelů a pravděpodobný počet nabídek a cena u živých zakázek, vše nad výsledky zadávacích řízení z celé EU.",
    repPaywallContact: "Chcete do první neveřejné testovací verze? Zapněte si ji jedním tlačítkem. Zůstane vám do oficiálního spuštění a jako dík dostanete po spuštění týden zdarma.",
    repPaywallWrite: "Aktivovat testovací verzi",
    repActivating: "Aktivuji…",
    repActivated: "Hotovo, Reporty jsou zapnuté.",
    repActivateError: "Aktivace se nepovedla, zkuste to za chvíli.",
    repBetaTitle: "První verze ve vývoji",
    repBetaBody: "Reporty jsou v testovacím provozu. Čísla vycházejí z výsledků zadávacích řízení, která průběžně doplňujeme a čistíme; něco může chybět nebo sedět jen přibližně. Každou nesrovnalost nám prosím napište.",
    repBiddersTitle: "Uchazeči",
    repBiddersIncomplete: "Zdroj hlásí víc nabídek, než kolik uchazečů uvedl jménem. Seznam je neúplný.",
    repBiddersNone: "Zdroj jména uchazečů neuvedl.",
    repAwardNotFound: "Zadání se nepodařilo otevřít.",
    repFilterYear: "Rok {rok}",
    repBucketCompetitive: "V soutěži",
    repBucketSingle: "Jediná nabídka",
    repBucketDirect: "Přímé zadání",
    repClearFilter: "Zrušit filtr",
    repFilteredLocally: "Filtruje se v už načtených řádcích — server zúžení podle roku zatím neumí.",
    repSharedTenders: "Společné zakázky",
    repSharedPending: "Výpis společných zakázek dvou firem server zatím neumí.",
    repSource: "zdroj",
    repOpenInBrowser: "Otevřít v prohlížeči",
    repNothingToShow: "Pro tenhle filtr tu nic není.",
    repCompetitor: "Konkurent",
    repPredictedRival: "Predikovaný uchazeč",
    repNoRegNo: "bez registračního čísla",
    repNoRegNoHint: "Firma nemá registrační číslo — vede se jen pod normalizovaným názvem, takže profil nemusí sedět přesně.",
    repModelNoEval: "Zatím není co vyhodnotit — žádná predikce nemá spárovaný skutečný výsledek.",
    repPredictionsN: "Predikcí",
    repWithP1: "S P1",
    repEvaluated: "Vyhodnoceno",
    repCoverage: "Pokrytí 80 %",
    repP2Mae: "MAE počtu nabídek",
    repP1Hit: "Zásah P1",
    repAvgQ50: "Ø q50",
    repAvgWidth: "Ø šířka q10–q90",
    repVersion: "Verze",
    repLastRun: "Poslední běh",
    repDetailTitle: "Predikce zakázky",
    repP1Title: "P1 · pravděpodobní uchazeči",
    repP1None: "Uložená predikce nemá seznam uchazečů — model P1 se pro tuto zemi netrénoval.",
    repP2Title: "P2 · očekávaný počet nabídek",
    repP3Title: "P3 · očekávaná cena",
    repP3Hint: "q10/q50/q90 je poměr k odhadu zadavatele; absolutní cena se z něj dopočítá.",
    repNoEstimate: "Zakázka nemá odhad — absolutní cenu nelze dopočítat, zůstává jen poměr.",
    repOlderPredictions: "Starší predikce",
    repReality: "Skutečnost",
    repNoLink: "Výsledek zatím není spárovaný — model se proti němu nedá vyhodnotit.",
    repBidders: "Uchazeči",
    repNoBidders: "Seznam uchazečů u výsledku není.",
    repNoPrediction: "Pro tuto zakázku není uložená žádná predikce.",
    repProbability: "Pravděpodobnost",
    repEstimate: "Odhad",
    repDeadline: "Lhůta",
    repPublished: "Zveřejněno",
    repProcedure: "Druh řízení",
    repPortal: "Portál",
    repActive: "Běží",
    repClosed: "Uzavřeno",
    repPredictedAt: "Predikováno",
    repOpenSource: "Otevřít zdroj v prohlížeči",
    repHasPrediction: "má predikci",
    repSubjektyTitle: "Profil firmy",
    repSubjQ: "Název nebo IČ",
    repSubjQPh: "Strabag / 60838744",
    repSubjResults: "Nalezené subjekty",
    repSubjHint: "Vyber profil — dodavatel (co vyhrál a kde soutěží) nebo zadavatel (co zadává a komu).",
    repSupplier: "Dodavatel",
    repBuyer: "Zadavatel",
    repProfileSupplier: "Profil dodavatele",
    repProfileBuyer: "Profil zadavatele",
    repWins: "Výher",
    repWinsAwards: "Výher v řízeních",
    repObdobi: "Období (od – do)",
    repObdobiLetos: "letos",
    repObdobi12m: "12 měsíců",
    repObdobi3y: "3 roky",
    repObdobiVse: "vše",
    repObdobiLoni: "loni",
    repObdobiDnes: "dnes",
    repFirmaVybrat: "Firma a období",
    repPouzit: "Použít",
    repZavrit: "Zavřít",
    repRoleVyber: "Role firmy",
    repContractsInRegistry: "Smluv v registru",
    repParticipations: "Účastí",
    repWinRate: "Podíl výher",
    repVolumeWon: "Objem výher",
    repTopBuyers: "Hlavní zadavatelé",
    repTopWinners: "Hlavní vítězové",
    repCpvMix: "CPV mix (3 číslice)",
    repWinsByYear: "Výhry po letech",
    repBidsByYear: "Účasti po letech",
    repVolumeByYear: "Objem po letech",
    repTendersByYear: "Soutěže po letech",
    repLastAwards: "Poslední zadání",
    repRivals: "Nejčastější konkurenti",
    repLiveTenders: "Soutěže z portálů",
    repRegistryNote: "Registr sčítá i názvové varianty subjektu, řádky níž jen to, co jde dohledat podle IČ nebo přesného názvu — čísla se nemusí rovnat.",
    repAvgBids: "Ø nabídek",
    repOneBidShare: "Podíl s jednou nabídkou",
    repPriceVsEstimate: "Ø cena/odhad",
    repCriteria: "Hodnotící kritéria",
    repAwards: "Zadání",
    repCompetitive: "V soutěži",
    repDirect: "Přímé zadání",
    repCancelled: "Zrušených",
    repPeriod: "Období",
    repAliases: "Názvů",
    repRole: "Role",
    repRegNo: "IČ",
    repNotInRegistry: "Subjekt v registru pro tuhle zemi není.",
    repCenyTitle: "Cenové hladiny",
    repCenyPrices: "Vysoutěžená cena",
    repCenyEstimates: "Odhad zadavatele",
    repCenyRatio: "Poměr cena/odhad",
    repCenyEurNote: "Ceny jsou přepočtené na EUR. Měny v segmentu: {meny}",
    repBidDistribution: "Rozdělení počtu nabídek",
    repBidsTenPlus: "10+",
    repTrendByYear: "Trend po letech",
    repMedianPrice: "Medián ceny",
    repMedianRatio: "Medián poměru",
    repQuartiles: "Kvartily",
    repMin: "Min",
    repQ1: "Q1",
    repMedian: "Medián",
    repQ3: "Q3",
    repMax: "Max",
    repPriceEqualsEstimate: "Cena = odhad",
    repNoPriceData: "V segmentu nejsou ceny, ze kterých by šlo kvartily spočítat.",
    repKonkTitle: "Konkurence",
    repKonkFirms: "Firmy podle účastí",
    repKonkWinners: "Vítězové v segmentu",
    repKonkPairs: "Kdo se s kým potkává",
    repKonkPairsHint: "Počet soutěží, ve kterých obě firmy podaly nabídku.",
    repKonkTrend: "Účasti po letech",
    repKonkCap: "Vzorek nabídek narazil na strop {n} — čísla jsou uříznutá, zuž filtr.",
    repKonkNoBids: "V segmentu nejsou žádné nabídky — jen vítězové ze zadání.",
    repTendersWithBids: "Soutěží s nabídkami",
    repBidSample: "Vzorek nabídek",
};

const ADMIN_EN: Dict["admin"] = {
  // Data box (chasing tender results)
  dsOvereniSelhaloId: "ISDS returned no box ID — the sign-in works but the box cannot be identified.",
  dsUctyTitle: "Configured boxes",
  dsUctyPrazdne: "No box configured yet.",
  dsPridatTitle: "Add a box",
  dsPridat: "Add and check",
  dsPridanoOk: "Box {nazev} ({dbId}) saved.",
  dsPridatHint: "The app reads the box ID and the holder's name from ISDS itself — no need to type them.",
  dsSmazatSchranku: "Delete box",
  dsSmazatPotvrzeniSchranka: "Really delete the credentials for {nazev} from this phone?",
  dsBiometrieOdemknout: "Unlock the password for {schranka}",
  dsSchrankaChybi: "Box {dbId} is not configured on this phone — letters skipped.",
  dsOvereniOdmitnuto: "Authentication for {schranka} failed — skipped.",
  dsChybejiciSchranky: "Missing credentials for: {seznam}",
  dsSchrankaLabel: "Box",
  dsPlacenaZprava: "paid message",
  dsPlacenaHint: "The box is not a public authority — this goes as a paid Postal data message from credit (CZK 10).",
  dsBiometrieUlozeni: "Confirm saving the data box credentials",
  dsBiometrieSmazani: "Confirm deleting the data box credentials",
  dsSpatneUdaje: "Sign-in rejected (HTTP 401) — check the name and password. Repeated attempts lead to a temporary block.",
  dsRow: "Data box",
  dsRowHint: "Chasing tender results",
  dsTitle: "Data box",
  dsNastaveniTitle: "Data box settings",
  dsPrehledTitle: "Chasing overview",
  dsDopisTitle: "Letter",
  dsDavkaEmpty: "No letters are waiting for approval.",
  dsPocetPripadu: "Open cases: {n}",
  dsCekaOdpovedi: "There are replies waiting to be downloaded.",
  dsNoCreds: "No data box is configured on this phone.",
  dsNoCredsBtn: "Set up a box",
  dsSchvalitBtn: "Approve and send ({n})",
  dsStahnoutBtn: "Only download replies",
  dsPrehledBtn: "Case overview",
  dsNastaveniBtn: "Settings",
  dsVyradit: "Drop",
  dsVratit: "Return to batch",
  dsStupenLabel: "Level {n}",
  dsStupen1: "§ 217 reminder",
  dsStupen2: "freedom-of-information request",
  dsStupen3: "§ 16a complaint",
  dsSpoustecSmlouva: "Contract in the register",
  dsSpoustec3m: "3 months with no result",
  dsLhuta: "Deadline",
  dsPotvrditTitle: "Send the letters?",
  dsPotvrditBody: "{n} letters will be sent to the buyers' data boxes. Sending cannot be undone.",
  dsPotvrditOk: "Send",
  dsZrusit: "Cancel",
  dsBiometrieZamitnuta: "Authentication failed — action cancelled.",
  dsFazeOverovani: "Verifying recipient {i}/{n}",
  dsFazeOdesilani: "Sending {i}/{n}",
  dsFazeHlaseni: "Recording results",
  dsFazeSeznam: "Loading the list of incoming messages",
  dsFazeStahovani: "Downloading reply {i}/{n}",
  dsFazeDorucenky: "Downloading delivery receipts {i}/{n}",
  dsHotovoTitle: "Done",
  dsHotovoOdeslano: "Sent {odeslano}, errors {chyby}.",
  dsHotovoStazeno: "Downloaded {stazeno} replies, {dorucenky} delivery receipts.",
  dsChybyTitle: "Errors",
  dsChybaTitle: "It did not work",
  dsPrijemce: "Recipient",
  dsZakazka: "Tender",
  dsZnacka: "Our reference",
  dsOtevritPdf: "Open PDF",
  dsTextDopisu: "Letter text",
  dsOtevritZakazku: "Open tender",
  dsLogin: "Login name",
  dsHeslo: "Password",
  dsHesloHint: "The password is stored in the phone's secure storage behind biometrics, separately per box. It is never sent to the server.",
  dsVerzeTitle: "App version",
  dsVerzeApp: "App {verze}",
  dsVerzeAktualizace: "Update from {kdy}",
  dsVerzeVestavena: "Running the built-in version, no update has arrived yet.",
  dsZkontrolovatAktualizaci: "Check for update",
  dsAktualizaceStahuje: "Downloading a new version, the app will restart shortly.",
  dsAktualizaceZadna: "You have the latest version.",
  dsAktualizaceChyba: "Could not download the update: {duvod}",
  dsProstredi: "Environment",
  dsProstrediTest: "Test",
  dsProstrediProd: "Live box",
  dsOverit: "Check sign-in",
  dsOverenoAt: "Last checked {kdy}",
  dsBiometrieChybi: "This device has no biometrics or screen lock set up — data box credentials cannot be stored safely.",
  dsOverenoOk: "Sign-in works: {jmeno}, role {role}.",
  dsExpirace: "The password expires on {kdy}.",
  dsSmazanoOk: "Credentials deleted from the phone.",
  dsVyplnUdaje: "Fill in both the login name and the password.",
  dsSouhrnOtevrene: "Open",
  dsSouhrnOdpovezeno: "Answered",
  dsSouhrnVyreseno: "Resolved",
  dsSouhrnNedorucitelne: "Undeliverable",
  dsSouhrnCekaNavrh: "Proposal waiting",
  dsFiltrVse: "All",
  dsPrehledEmpty: "No cases.",
  dsDopisyLabel: "Letters",
  dsOdpovediLabel: "Replies",
  dsZadneOdpovedi: "No reply yet.",
  dsVytezeno: "Extracted",
  dsVitez: "Winner",
  dsUcastnici: "Bidders",
  dsJistota: "Confidence",
  dsStavOTEVRENY: "Open",
  dsStavODPOVEZENO: "Answered",
  dsStavVYRESENO: "Resolved",
  dsStavZAMITNUTO: "Refused",
  dsStavNEDORUCITELNY: "Undeliverable",
  dsDopisNAVRH: "Proposal",
  dsDopisSCHVALENO: "Approved",
  dsDopisODESLANO: "Sent",
  dsDopisDORUCENO: "Delivered",
  dsDopisCHYBA: "Error",
  dsDopisVYRAZENO: "Dropped",
  dsTypPisemnaZprava: "Contracting authority report",
  dsTypOznameniOVyberu: "Award notice",
  dsTypRozhodnutiOOdmitnuti: "Refusal decision",
  dsTypZruseniRizeni: "Procedure cancelled",
  dsTypJine: "Other",
  dsChybaNacteni: "The data could not be loaded.",
  dsZkusitZnovu: "Try again",
  title: "Admin",
  back: "Back",
  loading: "Loading…",
  errorTitle: "Something went wrong",
  errorBody: "Failed to load data. Try again.",
  retry: "Retry",
  empty: "Nothing here.",
  save: "Save",
  saving: "Saving…",
  cancel: "Cancel",
  delete: "Delete",
  confirm: "Confirm",
  close: "Close",
  add: "Add",
  done: "Done",
  actionFailed: "Action failed.",
  usersRow: "Users",
  usersRowHint: "Accounts, subscriptions, health, comments",
  invoicesRow: "Invoices",
  invoicesRowHint: "Search, PDF, mark paid",
  feedbackRow: "Feedback",
  feedbackRowHint: "Bugs, ideas, missing tenders",
  commsRow: "Communications",
  commsRowHint: "Email log",
  socialRow: "Social",
  socialRowHint: "Post and reply queue",
  payoutsRow: "Referral payouts",
  payoutsRowHint: "Payout summary for a year",
  payoutPromptTitle: "Referral payouts",
  payoutPromptMsg: "Enter year",
  usersTitle: "Users",
  searchUsers: "Search email / name / company",
  statusActive: "Active",
  segAll: "All",
  segNoFilter: "No filter",
  segNoSub: "No activation",
  statusInactive: "Inactive",
  statusAll: "All",
  usersEmpty: "No users.",
  unnamed: "(no name)",
  bandCritical: "Critical",
  bandAtRisk: "At risk",
  bandOk: "OK",
  bandHealthy: "Healthy",
  bandChampion: "Champion",
  userDetailTitle: "User",
  secProfile: "Profile",
  secSubscriptions: "Subscriptions",
  secHealth: "Account health",
  secActivity: "Activity",
  secInvoices: "Invoices",
  secComments: "Comments",
  secActions: "Actions",
  lblEmail: "Email",
  lblName: "Name",
  lblCompany: "Company",
  lblPhone: "Phone",
  lblRole: "Role",
  lblCreated: "Created",
  lblLastSeen: "Last seen",
  lblSource: "Signup source",
  lblUtm: "Marketing source (UTM)",
  lblVerified: "Email verified",
  yes: "Yes",
  no: "No",
  roleUser: "USER",
  roleAdmin: "ADMIN",
  makeAdmin: "Promote to ADMIN",
  makeUser: "Change to USER",
  changeRoleTitle: "Change role",
  changeRoleMsg: "Really change this user's role?",
  deleteUser: "Delete user",
  deleteUserTitle: "Delete user",
  deleteUserMsg: "Permanently deletes the account and data. This cannot be undone.",
  pause: "Pause",
  resume: "Resume",
  pausedBadge: "Paused",
  srcApp: "App",
  srcMobileWeb: "Mobile web",
  srcWeb: "Web",
  healthScore: "Score",
  noSubs: "No subscriptions.",
  noActivity: "No activity.",
  noInvoices: "No invoices.",
  noComments: "No comments.",
  addComment: "Add comment",
  commentPlaceholder: "Write an internal note…",
  deleteCommentTitle: "Delete comment",
  deleteCommentMsg: "Really delete this comment?",
  paidUntil: "Paid until",
  trialEnds: "Trial until",
  invoicesTitle: "Invoices",
  searchInvoices: "Search number / buyer / ICO / email",
  invoicesEmpty: "No invoices.",
  openPdf: "Open PDF",
  markPaid: "Mark paid",
  markPaidTitle: "Mark paid",
  markPaidMsg: "Mark this proforma as paid and issue a tax document?",
  paymentRefPlaceholder: "Payment reference (optional)",
  kindProforma: "Proforma",
  kindTaxDoc: "Tax document",
  feedbackTitle: "Feedback",
  feedbackEmpty: "No feedback.",
  feedbackDetailTitle: "Detail",
  kindBug: "Bug",
  kindImprovement: "Idea",
  kindOther: "Other",
  kindMissingTender: "Missing tender",
  kindWrongTender: "Incorrect tender",
  triageTitle: "AI triage",
  triageConfidence: "confidence",
  triageRootCause: "Root cause",
  triageSuggestedReply: "Suggested reply",
  triageScopeSystematic: "Systematic issue",
  triageScopeOneOff: "One-off issue",
  triageAffected: "Estimated impact",
  triageCopy: "Copy",
  triageCopied: "Copied ✓",
  triageEvidence: "Evidence (JSON)",
  openTender: "Open tender",
  fbNew: "New",
  fbInProgress: "In progress",
  fbResolved: "Resolved",
  fbWontFix: "Won't fix",
  fbDuplicate: "Duplicate",
  filterAll: "All",
  adminNote: "Internal note",
  adminNotePlaceholder: "Admin note…",
  saveNote: "Save note",
  grantMonth: "Grant free month",
  grantMonthTitle: "Grant month",
  grantMonthMsg: "Extend subscription by a month as a thank-you?",
  deleteFeedbackTitle: "Delete feedback",
  deleteFeedbackMsg: "Really delete this record?",
  attachments: "Attachments",
  changeStatus: "Change status",
  secMessage: "Message",
  secUser: "User",
  anonymous: "Anonymous",
  commsTitle: "Communications",
  commsEmpty: "No emails.",
  searchEmails: "Search recipient / subject",
  emailDetailTitle: "Email",
  dirAll: "All",
  dirIn: "Inbound",
  dirOut: "Outbound",
  allStatuses: "All statuses",
  allCategories: "All categories",
  emailFrom: "From",
  emailTo: "To",
  emailSubject: "Subject",
  emailBody: "Body",
  noBody: "No body.",
  socialTitle: "Social",
  socialEmpty: "No posts.",
  socialDetailTitle: "Post",
  kindPost: "Post",
  kindAd: "Ad",
  generate: "Generate post",
  generateTitle: "Generate",
  generateMsg: "Generate a new post?",
  generating: "Generating…",
  approve: "Approve",
  reject: "Reject",
  rejectTitle: "Reject",
  rejectMsg: "Enter a reason (optional)",
  editCaption: "Edit caption",
  saveCaption: "Save caption",
  deletePostTitle: "Delete post",
  deletePostMsg: "Really delete this post?",
  repliesTitle: "Replies (X)",
  repliesBtn: "Replies",
  actionsBtn: "Actions",
  claudeTitulek: "Session is running on the server",
  claudeBezi: "Session {jmeno} is running on the server.",
  claudeFronta: "The session is queued. Only a limited number run at once; it will start as soon as a slot frees up. Try again shortly.",
  claudeBezAdresy: " The session address hasn't arrived yet — find it in the Claude app under Remote Control.",
  claudeOtevritSession: "Open session",
  claudeOtevritClaude: "Open Claude",
  claudeZadaniTitulek: "Prompt for Claude",
  claudeZavrit: "Close",
  claudeFallback: "The server session could not be started ({chyba}).\n\nBelow is the prompt — select it, copy it and paste it into a new Claude conversation. It won't have access to your data, but it can still help.\n\n{zadani}",
  claudeSelhaloObecne: "Could not start the session.",
  filterStatus: "Status",
  filterKind: "Type",
  filterCountry: "Country",
  repliesEmpty: "No replies to review.",
  replyApprove: "Approve & send",
  replyReject: "Reject",
  replyDelete: "Delete",
  withLink: "With link",
  replyDeleteTitle: "Delete reply",
  replyDeleteMsg: "Really delete this reply?",
  replyRejectTitle: "Reject reply",
  cycleApprove: "Approve batch",
  cycleReject: "Reject batch",
  cycleApproveTitle: "Approve batch",
  cycleApproveMsg: "Approve all pending posts in the cycle?",
  cycleRejectTitle: "Reject batch",
  cycleRejectMsg: "Reject all pending posts in the cycle?",
  relevance: "Relevance",
  scheduledFor: "Scheduled",
  country: "Country",
  allCountries: "All countries",
  draftReply: "Draft reply",
  perfBtn: "Performance",
  perfTitle: "Published performance",
  perfEmpty: "Nothing published yet.",
  showTranslations: "Translations",
  editVisual: "Edit visual",
  saveVisual: "Save + regenerate",
  rerender: "Regenerate image",
  rerendering: "Generating image…",
  headlineLabel: "Headline",
  subheadlineLabel: "Subheadline",
  featuresLabel: "Features (one per line, max 4)",
  openLink: "Open",
  registerLinkLabel: "Register link",
  platformsLabel: "Networks",
  publishedAt: "Published",
    // inbound mail triage
    // work queues
    ukolyRow: "Work queues",
    ukolyRowHint: "Tasks split per session",
    ukolyTitle: "Work queues",
    ukolyEmpty: "The queue is empty.",
    ukolyAll: "All",
    ukolyFilterTitle: "Show queue",
    ukolyTargetTitle: "Add to queue",
    ukolyTargetLabel: "Queue",
    ukolyShowClosed: "Show closed",
    ukolyHideClosed: "Hide closed",
    ukolyPlaceholder: "What needs doing",
    ukolyAdd: "Add",
    ukolyNextStep: "Next step",
    ukolyNextStepHint: "What to do when you come back to it",
    ukolyStatusNEW: "new",
    ukolyStatusIN_PROGRESS: "in progress",
    ukolyStatusBLOCKED: "blocked",
    ukolyStatusDONE: "done",
    ukolyStatusDROPPED: "dropped",
    ukolySaveFailed: "Could not save.",
    inboxTitle: "Inbox",
    inboxRow: "Inbox",
    inboxRowHint: "Inbound mail triage proposals",
    inboxPending: "To decide",
    inboxAll: "All",
    inboxEmpty: "No proposals to decide.",
    inboxFrom: "From",
    inboxOriginal: "Original email",
    inboxSummary: "Summary",
    inboxReasons: "Reasons",
    inboxDeadline: "Deadline",
    inboxOffers: "Quotes",
    inboxFix: "Suggested fix",
    inboxFixHint: "The command never runs by itself — copy it into the server console.",
    inboxCopyCommand: "Copy command",
    inboxSuggestedReply: "Suggested reply",
    inboxReplyHint: "You can edit the text — exactly what you see here is sent.",
    inboxCopyReply: "Copy reply",
    inboxCopied: "Copied",
    inboxDecisionNote: "Decision note (optional)",
    inboxApprove: "Approve",
    inboxReject: "Reject",
    inboxMarkDone: "Done",
    inboxDecided: "Decided",
    inboxProposalOnly: "This is only a proposal. Approving sends nothing.",
    inboxApproveSends: "Approving sends the reply to the sender right away.",
    inboxAsk: "Ask about the analysis",
    inboxAskPlaceholder: "Ask anything about this email…",
    inboxAskSend: "Send question",
    inboxAskSending: "Sending…",
    inboxAskPending: "Thinking about the answer…",
    inboxReplySubject: "Reply subject",
    inboxReplySent: "Reply sent",
    inboxReplyFailed: "Reply could not be sent",

    // Veritra · Reporty
    repRow: "Reports",
    repRowHint: "Model, suppliers, price levels, competition",
    repTitle: "Reports",
    repModelRow: "Model",
    repModelRowHint: "Stored predictions and model quality",
    repSubjektyRow: "Company profile",
    repSubjektyRowHint: "Entity registry and profiles",
    repCenyRow: "Price levels",
    repCenyRowHint: "Price quartiles by country × CPV × years",
    repKonkRow: "Competition",
    repKonkRowHint: "Who competes in a segment and against whom",
    repIntro: "Veritra data (awards and bids from European registries), read-only.",
    repNotDeployed: "This report is not available on the server yet — the backend is still deploying. Try again shortly.",
    repErrorTitle: "Report failed to load",
    repRetry: "Try again",
    repEmpty: "Nothing found.",
    repSearch: "Search",
    repLoad: "Load",
    repCountry: "Country",
    repCpv: "CPV prefix",
    repCpvHint: "2–5 digits",
    repCpvInvalid: "CPV prefix must have 2–5 digits.",
    repYearFrom: "Year from",
    repYearTo: "Year to",
    repNuts: "NUTS",
    repOptional: "optional",
    repBuyerIco: "Buyer (reg. no.)",
    repFilters: "Filters",
    repSample: "Sample",
    repSegmentTooBig: "Segment is too large (over {n} awards). Narrow the filter — shorter year range, longer CPV prefix or NUTS.",
    repSegmentEmpty: "No awards in this segment.",
    repModelTitle: "Model",
    repModelIntro: "Predictions are computed outside the app (Python) and stored in the database — this only reads them.",
    repModelNoCountry: "No model for this country.",
    repModelQ: "Tender — id or text in the title",
    repModelQPh: "1334139 / pavement",
    repModelLatest: "Latest stored predictions",
    repModelFound: "Matching tenders",
    repModelQuality: "Model quality by country",
    repModelQualityHint: "Each metric shows n = number of samples it is computed from. A metric without n is not shown.",
    repModelNoPredictions: "No stored predictions.",
    repModelStored: "stored predictions",

    // Reporty — 2. kolo (země, firmy, prokliky, stránkování)
    repCountrySearch: "Search country",
    repBuckets: "Procedure type",
    repBucketsHint: "Decided by the number of bids, not the portal's label — for small contracts portals report a tender even where the buyer approached a single firm.",
    repBucketUnknown: "Unknown",
    repByIco: "{n} by reg. no.",
    repNameOnlyHint: "{n} of these are matched by name only — the entity appears under several spellings, so other firms may be included.",
    repRegistryRecalc: "Registry totals are recalculated weekly (last {d}); the profile numbers are computed now.",
    repRivalsHint: "Tap “shared tenders” to narrow bids to those where both firms took part.",
    repWinsHint: "Tenders where the entity is the winner.",
    repContractsCut: "Contract register since July 2016, contracts from {n} CZK excl. VAT, updated daily. A different source than the award results above, so figures may differ.",
    repOrigin: "origin",
    repOrigin_soutez: "competition",
    repOrigin_objednavka: "purchase order",
    repOrigin_dodatek: "amendment",
    repOrigin_ramcova: "framework",
    repOrigin_neurceno: "unknown",
    repOrigin_soutez_odvozena: "competition (derived)",
    repOrigin_jina: "other",
    repOrigin_vedlejsi: "partial performance",
    repContractsFromCompetitions: "Contracts from competitions",
    repBuyerMatched: "Filter matched: {name}",
    repCountryRows: "{n} awards",
    repNotInOurData: "not in our data yet",
    repDefunct: "defunct",
    repAresDown: "The company registry could not be reached — showing our data only.",
    repParticipationsTitle: "Bids submitted",
    repParticipationsHint: "What the entity submitted, regardless of outcome. Wins are a subset.",
    repOffered: "bid price",
    repOutcomeUnknown: "not stated",
    repWon: "won",
    repLost: "lost",
    repRank: "rank",
    repWinsByNameWarn: "Wins were matched by name only — the entity has no registration number, so other firms with the same name may be included.",
    repContracts: "Contract registry",
    repContractsHint: "Czech Republic only. Origin: competition = contract matched to an award in our data (both parties' IDs, date, value); purchase order, amendment and framework by subject; otherwise unknown.",
    repContractsPending: "The server does not send this section yet.",
    repContractsCount: "Contracts",
    repContractsVolume: "Contract volume",
    repSubject: "Subject",
    repCounterparty: "Counterparty",
    repAmount: "Amount",
    repDirectHint: "Only what the portal itself marked as a direct award is counted. Awards without a tender are usually visible only in contracts.",
    repOpenPriceLevels: "Price levels",
    repOpenCompetition: "Competition",
    repOpenProfile: "Profile",
    repOpenTender: "Tender detail",
    repAwardDetail: "Award detail",
    repPaywallTitle: "The Reports module is launching soon",
    repAccessLabel: "Reports (subscription service)",
    repAccessOn: "enabled by admin",
    repAccessOff: "no access",
    repEnable: "Enable",
    repDisable: "Disable",
    repPaywallBody: "Price levels by sector, competition in a segment, supplier and buyer profiles and the likely number of bids and price for live tenders, all built on award results from across the EU.",
    repPaywallContact: "Want to join the first private test version? Switch it on with one button. It stays yours until the official launch, and as a thank-you you get a free week after the launch.",
    repPaywallWrite: "Activate the test version",
    repActivating: "Activating…",
    repActivated: "Done, Reports are on.",
    repActivateError: "Activation failed, please try again in a moment.",
    repBetaTitle: "Early version in development",
    repBetaBody: "Reports are in test operation. The figures come from award results that we keep adding and cleaning; something may be missing or only approximate. Please tell us about any discrepancy.",
    repBiddersTitle: "Bidders",
    repBiddersIncomplete: "The source reports more bids than the bidders it names. The list is incomplete.",
    repBiddersNone: "The source did not name the bidders.",
    repAwardNotFound: "The award could not be opened.",
    repFilterYear: "Year {rok}",
    repBucketCompetitive: "Competitive",
    repBucketSingle: "Single bid",
    repBucketDirect: "Direct award",
    repClearFilter: "Clear filter",
    repFilteredLocally: "Filtering within already loaded rows — the server does not support narrowing by year yet.",
    repSharedTenders: "Shared tenders",
    repSharedPending: "The server cannot list two firms' shared tenders yet.",
    repSource: "source",
    repOpenInBrowser: "Open in browser",
    repNothingToShow: "Nothing here for this filter.",
    repCompetitor: "Competitor",
    repPredictedRival: "Predicted bidder",
    repNoRegNo: "no registration number",
    repNoRegNoHint: "The firm has no registration number — it is tracked by normalized name only, so the profile may not match exactly.",
    repModelNoEval: "Nothing to evaluate yet — no prediction has a matched real outcome.",
    repPredictionsN: "Predictions",
    repWithP1: "With P1",
    repEvaluated: "Evaluated",
    repCoverage: "80% coverage",
    repP2Mae: "Bid count MAE",
    repP1Hit: "P1 hit rate",
    repAvgQ50: "Avg q50",
    repAvgWidth: "Avg q10–q90 width",
    repVersion: "Version",
    repLastRun: "Last run",
    repDetailTitle: "Tender prediction",
    repP1Title: "P1 · likely bidders",
    repP1None: "The stored prediction has no bidder list — the P1 model was not trained for this country.",
    repP2Title: "P2 · expected number of bids",
    repP3Title: "P3 · expected price",
    repP3Hint: "q10/q50/q90 is the ratio to the buyer's estimate; the absolute price is derived from it.",
    repNoEstimate: "The tender has no estimate — the absolute price cannot be derived, only the ratio.",
    repOlderPredictions: "Older predictions",
    repReality: "Actual outcome",
    repNoLink: "The outcome is not matched yet — the model cannot be evaluated against it.",
    repBidders: "Bidders",
    repNoBidders: "No bidder list for this outcome.",
    repNoPrediction: "No prediction is stored for this tender.",
    repProbability: "Probability",
    repEstimate: "Estimate",
    repDeadline: "Deadline",
    repPublished: "Published",
    repProcedure: "Procedure",
    repPortal: "Portal",
    repActive: "Open",
    repClosed: "Closed",
    repPredictedAt: "Predicted at",
    repOpenSource: "Open source in browser",
    repHasPrediction: "has prediction",
    repSubjektyTitle: "Company profile",
    repSubjQ: "Name or reg. no.",
    repSubjQPh: "Strabag / 60838744",
    repSubjResults: "Matching entities",
    repSubjHint: "Pick a profile — supplier (what they won, where they bid) or buyer (what they award and to whom).",
    repSupplier: "Supplier",
    repBuyer: "Buyer",
    repProfileSupplier: "Supplier profile",
    repProfileBuyer: "Buyer profile",
    repWins: "Wins",
    repWinsAwards: "Wins in tenders",
    repObdobi: "Period (from – to)",
    repObdobiLetos: "this year",
    repObdobi12m: "12 months",
    repObdobi3y: "3 years",
    repObdobiVse: "all",
    repObdobiLoni: "last year",
    repObdobiDnes: "today",
    repFirmaVybrat: "Company and period",
    repPouzit: "Apply",
    repZavrit: "Close",
    repRoleVyber: "Company role",
    repContractsInRegistry: "Contracts in register",
    repParticipations: "Bids",
    repWinRate: "Win rate",
    repVolumeWon: "Volume won",
    repTopBuyers: "Top buyers",
    repTopWinners: "Top winners",
    repCpvMix: "CPV mix (3 digits)",
    repWinsByYear: "Wins by year",
    repBidsByYear: "Bids by year",
    repVolumeByYear: "Volume by year",
    repTendersByYear: "Awards by year",
    repLastAwards: "Latest awards",
    repRivals: "Most frequent rivals",
    repLiveTenders: "Tenders from portals",
    repRegistryNote: "The registry also counts name variants of the entity, the rows below only what can be matched by reg. no. or exact name — the numbers may differ.",
    repAvgBids: "Avg bids",
    repOneBidShare: "Single-bid share",
    repPriceVsEstimate: "Avg price/estimate",
    repCriteria: "Award criteria",
    repAwards: "Awards",
    repCompetitive: "Competitive",
    repDirect: "Direct award",
    repCancelled: "Cancelled",
    repPeriod: "Period",
    repAliases: "Names",
    repRole: "Role",
    repRegNo: "Reg. no.",
    repNotInRegistry: "The entity is not in the registry for this country.",
    repCenyTitle: "Price levels",
    repCenyPrices: "Final price",
    repCenyEstimates: "Buyer estimate",
    repCenyRatio: "Price/estimate ratio",
    repCenyEurNote: "Prices are converted to EUR. Currencies in the segment: {meny}",
    repBidDistribution: "Bid count distribution",
    repBidsTenPlus: "10+",
    repTrendByYear: "Trend by year",
    repMedianPrice: "Median price",
    repMedianRatio: "Median ratio",
    repQuartiles: "Quartiles",
    repMin: "Min",
    repQ1: "Q1",
    repMedian: "Median",
    repQ3: "Q3",
    repMax: "Max",
    repPriceEqualsEstimate: "Price = estimate",
    repNoPriceData: "The segment has no prices to compute quartiles from.",
    repKonkTitle: "Competition",
    repKonkFirms: "Firms by participation",
    repKonkWinners: "Winners in the segment",
    repKonkPairs: "Who meets whom",
    repKonkPairsHint: "Number of tenders where both firms submitted a bid.",
    repKonkTrend: "Participation by year",
    repKonkCap: "The bid sample hit the {n} cap — the numbers are truncated, narrow the filter.",
    repKonkNoBids: "No bids in the segment — only winners from awards.",
    repTendersWithBids: "Tenders with bids",
    repBidSample: "Bid sample",
};

const cs: Dict = {
  admin: ADMIN_CS,
  brand: { tagline: "Evropské zakázky na jednom místě" },
  guide: {
    title: "Průvodce Veritra",
    settingsRow: "Průvodce aplikací",
    settingsRowHint: "Krátká prohlídka hlavních funkcí",
    next: "Další",
    back: "Zpět",
    done: "Hotovo",
    skip: "Přeskočit",
    videoSoon: "Video návod připravujeme",
    welcomeTitle: "Vítejte ve Veritře 👋",
    welcomeBody:
      "Jsme rádi, že jste tu. Krátký průvodce vám ukáže to nejdůležitější — jak sledovat veřejné zakázky přesně podle sebe.",
    trialTitle: "Prvních 14 dní zdarma",
    trialBody:
      "Vyzkoušejte si vše bez omezení. Poté pokračujete s předplatným dle platného ceníku.",
    agendaTitle: "Co vám průvodce ukáže",
    orientationTitle: "Zakázky a filtry",
    orientationBody:
      "Na záložce Zakázky procházíte aktuální zakázky podle svých filtrů — podle země, oboru, klíčových slov nebo hodnoty. Zajímavé zakázky si označte hvězdičkou, nevhodné skryjte. Veritra se z vašich reakcí učí a výběr zpřesňuje.",
    emailDigestTitle: "E-mailový přehled",
    emailDigestBody:
      "Zapněte si u filtru e-mailový přehled a nové odpovídající zakázky vám přijdou rovnou do schránky.",
    aiAnalysisTitle: "AI analýza zakázky",
    aiAnalysisBody:
      "Na detailu zakázky spusťte AI analýzu — shrne zadání, upozorní na rizika a posoudí vhodnost pro vaši firmu. První analýza je zdarma.",
    subscriptionTitle: "Profil firmy a předplatné",
    subscriptionBody:
      "Doplňte profil firmy (IČO, obor, reference), aby byly AI analýzy přesnější. Předplatné a sledované země spravujete v Nastavení.",
  },
  authLanding: {
    subtitle: "Přihlaste se ke svému účtu.",
    loginBtn: "Přihlásit se",
    errorGeneric: "Přihlášení se nezdařilo. Zkuste to prosím znovu.",
    errorNetwork: "Nepodařilo se připojit k serveru.",
  },
  login: {
    title: "Přihlášení",
    emailLabel: "Email",
    emailPlaceholder: "jan@example.com",
    passwordLabel: "Heslo",
    passwordPlaceholder: "Vaše heslo",
    submit: "Přihlásit",
    submitting: "Přihlašuji…",
    or: "nebo",
    noAccount: "Nemáte účet?",
    register: "Zaregistrovat se",
    forgotPassword: "Zapomenuté heslo?",
    errorInvalid: "Neplatný email nebo heslo.",
    errorAccount: "Účet není aktivní.",
    errorGeneric: "Přihlášení selhalo.",
    errorNetwork: "Chyba sítě. Zkuste to znovu.",
  },
  forgotPassword: {
    title: "Zapomenuté heslo",
    subtitle: "Zadejte email vašeho účtu. Pošleme vám odkaz pro nastavení nového hesla.",
    emailLabel: "Email",
    emailPlaceholder: "jan@example.com",
    submit: "Poslat odkaz",
    submitting: "Posílám…",
    successTitle: "Hotovo",
    successBody: "Pokud k tomuto emailu existuje účet, právě jsme poslali odkaz pro reset hesla. Zkontrolujte schránku.",
    backToLogin: "Zpět na přihlášení",
    errorEmailInvalid: "Neplatný formát emailu.",
    errorGeneric: "Něco se pokazilo. Zkuste to znovu.",
  },
  register: {
    title: "Vytvořit účet",
    nameLabel: "Jméno",
    namePlaceholder: "Jan Novák",
    emailLabel: "Email",
    emailPlaceholder: "jan@example.com",
    passwordLabel: "Heslo (min. 8 znaků)",
    passwordPlaceholder: "Vaše heslo",
    consentVopPre: "Souhlasím s",
    consentVopLink: "obchodními podmínkami.",
    consentGdprPre: "Souhlasím se",
    consentGdprLink: "zpracováním osobních údajů",
    consentGdprTail: "dle GDPR.",
    submit: "Vytvořit účet",
    submitting: "Registruji…",
    haveAccount: "Máte účet?",
    loginLink: "Přihlásit se",
    successTitle: "Zkontrolujte email",
    successBody:
      "Odeslali jsme ověřovací odkaz na {email}. Klikněte na něj a vraťte se zpět do appky.",
    successCta: "Zpět na přihlášení",
    successCheckBtn: "Mám potvrzeno – přihlásit",
    successCheckBtnLoading: "Přihlašuji…",
    successNotVerified: "Email ještě není potvrzený. Zkontrolujte schránku.",
    errorDefault: "Registrace selhala.",
    errorNetwork: "Chyba sítě. Zkuste to znovu.",
  },
  profileComplete: {
    title: "Dokončete profil",
    subtitle: "Pro plnou funkčnost potřebujeme telefon a IČO firmy. Trvá to chvilku.",
    phoneLabel: "Telefon",
    phonePlaceholder: "777 123 456",
    countryLabel: "Země firmy",
    countryPlaceholder: "Vyberte zemi",
    icoLabel: "IČO / Tax ID firmy",
    icoPlaceholder: "12345678",
    lookupSearching: "Hledám firmu v rejstříku…",
    lookupNotFound: "Firma s tímto IČO/Tax ID nebyla nalezena.",
    lookupError: "Chyba načtení rejstříku: {message}",
    submit: "Pokračovat",
    submitting: "Ukládám…",
    signOut: "Odhlásit a vrátit se na přihlášení",
    error: "Uložení selhalo. Zkuste to znovu.",
  },
  nakupniSystem: {
    tabZakazky: "Zakázky",
    tabSystemy: "Nákupní systémy (DNS)",
    badgeDns: "Nákupní systém",
    badgeKvalifikace: "Systém kvalifikace",
    badgeVyzva: "Výzva v nákupním systému",
    prihlasitDo: "přihlásit se lze do {date}",
    prihlasitPrubezne: "přihlásit se lze průběžně",
    prvniLhuta: "první lhůta {date}",
    infoDns: "Dynamický nákupní systém: přihlásit se lze po celou dobu jeho trvání.",
    infoKvalifikace: "Systém kvalifikace: o zařazení lze žádat po celou dobu jeho trvání.",
    infoPrvniMinula: "První lhůta pro žádosti byla {date}.",
    infoPrvniBude: "První lhůta pro žádosti je {date}, přihlásit se lze i po ní.",
    vyzvaInfo: "Výzva v dynamickém nákupním systému. Nabídku mohou podat jen dodavatelé, kteří jsou do systému zařazení.",
    vyzvaSystem: "Zobrazit nákupní systém",
    vyzvyNadpis: "Otevřené výzvy v tomto systému",
    vyzvyPozn: "Nabídku mohou podat jen zařazení dodavatelé.",
    platiDo: "Přihlásit se lze do",
  },
  matches: {
    title: "Zakázky",
    starredTab: "Sledované",
    starredCounter: "Sledované · {count}",
    starredEmptyTitle: "Žádné sledované zakázky",
    starredEmptyBody: "Klikni na hvězdičku u zakázky v listu Zakázek.",
    excludedTab: "Odstraněné",
    excludedCounter: "Odstraněné · {count}",
    excludedEmptyTitle: "Žádné odstraněné",
    excludedEmptyBody: "Zakázky, které odstraníš palcem dolů, se sem uloží. Můžeš je vrátit zpět.",
    noCountriesTitle: "Zatím žádné země",
    noCountriesBody: "V nastavení vyberte země, ze kterých chcete sledovat zakázky.",
    viewSwitchStarred: "☆ Sledované",
    viewSwitchExcluded: "👎 Odstraněné",
    viewSwitchChanges: "🔔 Změny",
    changesTab: "Změny",
    changesEmptyTitle: "Zatím žádné změny",
    changesEmptyBody: "Tady uvidíš, co se změnilo u sledovaných zakázek – posun lhůty, nové dokumenty, zrušení nebo výsledek.",
    changesToday: "Dnes",
    changesYesterday: "Včera",
    changesUnavailable: "Zakázka už není v nabídce.",
    counterAll: "Všechny matche · {count}",
    counterFilter: "{filter} · {count}",
    filterAll: "Všechny zakázky",
    filterPickerTitle: "Filtry",
    filterPickerEmpty: "Zatím žádné filtry. Vytvořte si první.",
    filterAdd: "Nový filtr",
    matchesSearchPlaceholder: "Hledat v zakázkách…",
    adHocTitle: "Jednorázový filtr",
    adHocClear: "Vyčistit",
    adHocApply: "Použít",
    filterFormEditTitle: "Upravit filtr",
    filterFormName: "Název",
    filterFormNamePlaceholder: "Můj filtr",
    filterFormStep1: "Pojmenuj filtr",
    filterFormStep2: "Co hledáme?",
    filterFormStep3: "Hodnota zakázky",
    filterFormStep4: "Regiony",
    filterFormStep5: "Zadavatel (volitelné)",
    filterFormZadavatelAll: "Všichni zadavatelé",
    filterFormZadavatelSearch: "Hledat název nebo IČO…",
    filterFormZadavatelEmpty: "Začněte psát název nebo IČO (min. 2 znaky)",
    filterFormZadavatelNoResults: "Žádný zadavatel nenalezen",
    filterFormModeKeywords: "Slova",
    filterFormModeIndustry: "Kategorie",
    filterFormModeCpv: "CPV",
    filterFormPickEmpty: "Žádné — klepni pro výběr",
    filterFormPickCount: "{count} vybráno — klepni pro úpravu",
    filterFormKeywords: "Klíčová slova",
    filterFormKeywordsHelp: "Hledá v názvu i popisu zakázky. Více slov — match na alespoň jedno.",
    filterFormKeywordsPlaceholder: "Přidat klíčové slovo…",
    filterFormRegions: "Regiony",
    filterFormAllRegions: "Všechny regiony",
    filterRegionsWholeCountry: "Celá země",
    filterRegionsWholeCountryOnly: "Tento zdroj neposkytuje regiony — sledujete celou zemi.",
    filterFormValueRange: "Předpokládaná hodnota (Kč)",
    filterFormValueAny: "Bez omezení",
    filterFormMinPlaceholder: "Od",
    filterFormMaxPlaceholder: "Do",
    filterFormEmailDigest: "Denní email s novými",
    filterFormEmailDigestHelp: "Jednou denně dostanete email se zakázkami z tohoto filtru.",
    filterFormStrict: "Přísný režim",
    filterFormStrictHelp: "Méně šumu: obor se bere jen z kódů zveřejněných zadavatelem a klíčová slova obor upřesňují. Zakázek bude méně.",
    filterFormSave: "Uložit",
    filterFormSaving: "Ukládám…",
    filterFormDelete: "Smazat filtr",
    filterFormDeleting: "Mažu…",
    filterFormConfirmDeleteTitle: "Smazat filtr?",
    filterFormConfirmDeleteBody: "Filtr „{name}\" bude smazán včetně historie matchů.",
    filterFormErrName: "Vyplňte název filtru.",
    filterFormErrSave: "Uložení selhalo.",
    filterFormNotFound: "Filtr nenalezen.",
    deadline: "Lhůta {date}",
    emptyTitle: "Žádné nové zakázky",
    newBatchBanner: "Jen nové zakázky ({count})",
    newBatchShowAll: "Zobrazit vše",
    noFilterTitle: "Zatím nemáte filtr",
    noFilterBody: "Bez filtru vám nebudou chodit upozornění na nové zakázky. Vyberte obory a regiony, které vás zajímají.",
    noFilterCta: "Nastavit filtr",
    relayTitle: "Na jakou adresu vám máme psát?",
    relayBody: "Přihlásili jste se přes Apple se skrytou adresou. Ta poštu jen přeposílá a často se po cestě ztratí — včetně ověření účtu a denního souhrnu zakázek.",
    relayPlaceholder: "jmeno@firma.cz",
    relayHint: "Stane se hlavní adresou účtu a pošleme na ni ověřovací odkaz. Přihlašovat se dál můžete přes Apple.",
    relaySave: "Uložit adresu",
    relaySaveFailed: "Adresu se nepodařilo uložit. Zkuste to prosím znovu.",
    relaySkip: "Přeskočit",
    relayTaken: "Tahle adresa už patří k jinému účtu. Zadejte prosím jinou.",
    relaySent: "Hotovo. Na {email} jsme poslali ověřovací odkaz.",
    emptyBody:
      "Jakmile se objeví nová zakázka odpovídající vašim filtrům, uvidíte ji tady.",
    loadingTitle: "Prohledávám zakázky…",
    loadingBody: "Vybírám pro vás ty nejlepší kousky podle vašich kritérií.",
    errorTitle: "Nepodařilo se načíst",
    errorBody: "Zkuste pull-to-refresh.",
  },
  matchDetail: {
    headerLabel: "Zakázka",
    deadlineLabel: "Lhůta podání",
    valueLabel: "Předpokládaná hodnota",
    valueFromDocs: "z dokumentace",
    valueFromDocsHint: "Zadavatel hodnotu v oznámení neuvedl, vyčetli jsme ji z dokumentace.",
    publishedLabel: "Publikováno",
    regionLabel: "Region",
    cpvLabel: "CPV",
    typeLabel: "Druh řízení",
    filterLabel: "Filtr",
    cta: "Otevřít na portálu →",
    notFoundTitle: "Zakázka nenalezena",
    notFoundBody: "Otevřete seznam a zkuste to znovu — možná je třeba pull-to-refresh.",
    back: "Zpět",
    title: "Zakázka",
    descLabel: "Popis",
    documentsLabel: "Dokumenty ({count})",
    docsOnPortal: "Přílohy jsou ke stažení na portálu zadavatele.",
    docsOnPortalLogin: "Přílohy jsou ke stažení po přihlášení na portálu zadavatele.",
    btnEmail: "Odeslat emailem",
    btnOpenPortal: "Otevřít portál",
    icoLine: "IČO {ico}",
    emailSentTitle: "Odesláno",
    emailSentBody: "Shrnutí jsme poslali na {email}.",
    errorTitle: "Chyba",
    emailFailed: "Odeslání emailu selhalo.",
    reportInvalidBtn: "Nahlásit neplatnou zakázku",
    reportInvalidConfirmTitle: "Nahlásit neplatnou zakázku?",
    reportInvalidConfirmBody: "Pošleme hlášení týmu k prověření.",
    reportInvalidDetailPlaceholder: "Popiš, co je špatně (nepovinné)…",
    reportInvalidConfirmYes: "Nahlásit",
    reportInvalidConfirmNo: "Zrušit",
    reportInvalidSent: "Hlášení odesláno. Díky!",
    reportInvalidFailed: "Hlášení selhalo. Zkus to později.",
    btnAiAnalysis: "AI analýza",
    btnAiDocPrep: "AI dokumentace",
    aiSectionLabel: "AI nástroje",
    translateBtn: "🌐 Přeložit",
    translateOriginal: "Originál",
    translateTranslated: "Překlad",
    translateNote: "Strojový překlad. Zdroj: {portal}. Závazné je původní znění u zadavatele.",
    translateFreeLeft: "Tento měsíc zbývá {count} překladů zdarma",
    translatePriceHint: "Překlad za {price} z AI konta",
    translateFailed: "Překlad se nepodařil, zkuste to znovu.",
    translatePending: "Překlad se připravuje, obvykle je hotový do několika minut.",
    translateInsufficientTitle: "Nedostatečný kredit",
    translateInsufficientBody: "Na překlad není dostatečný AI kredit. Dobijte si ho na veritra.io v Nastavení.",
  },
  aiAnalysis: {
    profileLabel: "Firma",
    profilePicked: "AI vybrala profil {label}: {reason}",
    switchPaidTitle: "Přepnout firmu?",
    switchPaidBody: "Analýza už běží — přepnutí založí novou analýzu (platí se z kreditu, pokud už nemáte nárok na analýzu zdarma).",
    switchBtn: "Přepnout",
    title: "AI analýza zakázky",
    errorTitle: "Chyba",
    balance: "Kredit: {amount} {currency}",
    firstFree: "První analýza zdarma",
    profileRequiredTitle: "Chcete analýzu s profilem firmy?",
    profileRequiredBody: "Analýzu můžete spustit rovnou. S profilem firmy bude přesnější — AI pozná, co umíte a co vám u zakázky chybí.",
    profileRequiredCta: "Nastavit firemní profil",
    profileRequiredWithout: "Spustit bez profilu",
    emptyHint: "Zeptejte se AI na vhodnost zakázky, rizika nebo požadavky. Po konverzaci vygenerujete PDF zhodnocení.",
    analyzing: "Analyzuji zakázku…",
    progressDownloading: "Stahuji dokumenty zakázky…",
    progressFetch: "Stahuji {name}…",
    progressRead: "Čtu {name}…",
    progressUnzip: "Rozbaluji přílohy…",
    jumpToLatest: "Skočit na konec",
    inputPlaceholder: "Napište zprávu…",
    send: "Odeslat",
    reportBtn: "Vygenerovat PDF zhodnocení",
    insufficientTitle: "Nedostatek kreditu",
    insufficientBody: "Dobijte si AI kredit na veritra.io a zkuste to znovu.",
    streamFailedBody: "Analýza se přerušila. Zkuste to prosím znovu.",
    aiUnavailableBody: "Služba AI je dočasně nedostupná. Zkuste to prosím později.",
    retry: "Zkusit znovu",
    errorReported: "Chyba byla automaticky nahlášena, na nápravě pracujeme.",
    pdfBtn: "PDF",
    pdfMenuTitle: "PDF analýzy",
    pdfEmailOption: "Vygenerovat a poslat e-mailem",
    pdfDownloadOption: "Vygenerovat a stáhnout",
    pdfEmailSentTitle: "Odesláno",
    pdfEmailSentBody: "PDF jsme poslali na {email}.",
    topUpWeb: "Dobít kredit na veritra.io",
  },
  errorScreen: {
    title: "Něco se pokazilo",
    body: "Data se nepodařilo načíst. Zkontrolujte připojení a zkuste to znovu.",
    retry: "Zkusit znovu",
  },
  docPrep: {
    profileLabel: "Firma",
    title: "AI příprava dokumentace",
    errorTitle: "Chyba",
    identityRequiredTitle: "Nejdřív identita firmy",
    identityRequiredBody: "Pro přípravu dokumentace je potřeba vyplnit identitu firmy (IČO, ARES, banka, kontakt, podpisující). Nastavíte ji v Nastavení.",
    identityRequiredCta: "Nastavit identitu firmy",
    noDocs: "Tato zakázka nemá dokumenty ke zpracování.",
    analyzeBtn: "Analyzovat dokumentaci",
    analyzeHint: "AI projde zadávací dokumentaci a navrhne, které dokumenty je potřeba doložit a které umí vygenerovat.",
    analyzing: "Analyzuji…",
    balance: "Kredit: {amount} {currency}",
    firstFree: "První příprava zdarma",
    deadline: "Lhůta",
    submission: "Podání",
    signature: "Podpis",
    vat: "DPH",
    docsLabel: "Požadované dokumenty",
    classGenerate: "Vygenerujeme",
    classFill: "Vyplníme šablonu",
    classUpload: "Doložíte vy",
    classExtra: "Vyžadováno navíc",
    warnings: "Upozornění",
    qualificationLabel: "Kvalifikace",
    qualGcp: "Vygenerovat GČP",
    qualOwn: "Doložím vlastní",
    priceLabel: "Nabídková cena (bez DPH)",
    priceAmount: "Zadat částku",
    pricePlaceholder: "Nechat místo",
    priceInputPlaceholder: "Cena bez DPH",
    generateBtn: "Vygenerovat dokumenty",
    generating: "Generuji…",
    filesLabel: "Vygenerované soubory",
    pending: "Připravuje se",
    download: "Stáhnout",
    uploadOnWeb: "Tento dokument doložíte na veritra.io.",
    insufficientTitle: "Nedostatek kreditu",
    insufficientBody: "Dobijte si AI kredit na veritra.io a zkuste to znovu.",
    topUpWeb: "Dobít kredit na veritra.io",
  },
  aiShare: {
    btnOpen: "Otevřít v AI asistentovi",
    sheetTitle: "Otevřít zakázku v AI",
    sheetHint: "Vybraný asistent dostane odkaz na podklady zakázky (údaje, dokumenty, profil firmy) a rovnou ji zanalyzuje.",
    includeProfile: "Přibalit profil firmy",
    preparing: "Připravuji podklady…",
    preparingDocs: "Stahuji přílohy {cached}/{total}…",
    opening: "Otevírám {name}…",
    copiedHint: "Zadání je i ve schránce — kdyby se v asistentovi nepředvyplnilo, vložte ho.",
    copyPrompt: "Jen zkopírovat zadání",
    copied: "Zkopírováno do schránky",
    noPrefill: "{name} neumí převzít zadání z odkazu. Zadání je ve schránce — vložte ho do chatu.",
    errorTitle: "Podklady se nepodařilo připravit",
    cancel: "Zrušit",
    settingsRow: "AI asistenti",
    settingsRowHint: "ChatGPT, Claude, Gemini… a konektor MCP",
    screenTitle: "AI asistenti",
    defaultProvider: "Výchozí asistent",
    defaultProviderHint: "Použije se rovnou po ťuknutí na „Otevřít v AI asistentovi“. Bez výchozího se vždy zobrazí výběr.",
    askEveryTime: "Vždy se zeptat",
    includeProfileHint: "Do podkladů se přidá profil vaší firmy, aby AI posoudila vhodnost zakázky. Odkaz je chráněn náhodným kódem a platí 7 dní.",
    promptTitle: "Vlastní zadání",
    promptHint: "Text první zprávy pro asistenta. {url} se nahradí odkazem na podklady. Prázdné = výchozí analýza (soutěž, produkt, vhodnost).",
    promptPlaceholder: "Nechat výchozí zadání",
    save: "Uložit",
    saved: "Uloženo",
    mcpTitle: "Konektor pro Claude a ChatGPT (MCP)",
    mcpHint: "Přidejte Veritru jako konektor: v Claude Nastavení → Konektory → Přidat vlastní, v ChatGPT Nastavení → Konektory → Vytvořit. Vložte adresu níže a přihlaste se svým účtem Veritra. Asistent pak umí hledat vaše shody a číst dokumenty zakázek.",
    mcpCopy: "Zkopírovat adresu",
    linksTitle: "Vydané odkazy",
    linksHint: "Každý odkaz vede na podklady jedné zakázky. Zneplatněte ho, když ho už nechcete nechat přístupný.",
    linksEmpty: "Zatím žádné odkazy.",
    linkActive: "platí do {date}",
    linkRevoked: "zneplatněn",
    linkExpired: "vypršel",
    linkOpens: "otevřeno {count}×",
    revoke: "Zneplatnit",
    revokeConfirm: "Zneplatnit odkaz? Asistent už podklady neotevře.",
    loadFailed: "Nastavení se nepodařilo načíst.",
  },
  companyProfiles: {
    menuLabel: "Firemní profily",
    menuHint: "Více firem na jednom účtu",
    screenTitle: "Firemní profily",
    addBtn: "Přidat firmu",
    addNote: "Každý profil je samostatná firma s vlastním AI profilem a identitou pro dokumentaci. AI sestavení dalšího profilu se účtuje z kreditu.",
    labelPlaceholder: "Název firmy",
    icoPlaceholder: "IČO",
    createBtn: "Vytvořit",
    defaultBadge: "výchozí",
    setDefault: "Nastavit jako výchozí",
    rename: "Přejmenovat",
    renameTitle: "Nový název profilu",
    deleteBtn: "Smazat",
    deleteConfirmTitle: "Smazat profil?",
    deleteConfirmBody: "Historie analýz zůstane zachována.",
    cancelBtn: "Zrušit",
    lastProfileError: "Poslední profil nelze smazat.",
    limitError: "Dosažen maximální počet profilů.",
    profileRow: "Profil firmy (AI)",
    identityRow: "Identita pro dokumentaci",
    identityMissing: "chybí identita",
  },
  companyProfile: {
    menuLabel: "Firemní profil (AI)",
    menuHint: "Podklad pro AI analýzu zakázek",
    screenTitle: "Firemní profil",
    errorTitle: "Chyba",
    noIcoTitle: "Nejdřív IČO",
    noIcoBody: "Pro firemní profil nejdřív vyplňte IČO firmy ve fakturačních údajích.",
    noIcoCta: "Vyplnit IČO",
    intro: "Firemní profil (popis firmy, reference, zaměření) slouží AI při hodnocení vhodnosti zakázek. Vygenerujte ho automaticky a upravte podle potřeby.",
    generateBtn: "Vygenerovat profil",
    regenerate: "Přegenerovat profil",
    generating: "Generuji…",
    scanProgress: "Prohledávám registr smluv — {months} měsíců · nalezeno {found} smluv",
    analyzing: "Analyzuji smlouvy a veřejné zdroje, sestavuji profil…",
    generateHint: "AI sestaví profil z IČO a veřejných zdrojů. Můžete ho pak upravit.",
    mdLabel: "Profil firmy",
    mdPlaceholder: "Popis firmy, obory, reference…",
    saveBtn: "Uložit profil",
    savedTitle: "Uloženo",
    savedBody: "Firemní profil byl uložen.",
    advancedWeb: "Pokročilé (chat, research) na veritra.io",
  },
  bidIdentity: {
    menuLabel: "Identita pro nabídky",
    menuHint: "Údaje do krycího listu a dokumentace",
    screenTitle: "Identita firmy",
    errorTitle: "Chyba",
    savedTitle: "Uloženo",
    savedBody: "Identita firmy byla uložena.",
    noIcoTitle: "Nejdřív IČO",
    noIcoBody: "Pro identitu firmy nejdřív vyplňte IČO ve fakturačních údajích.",
    noIcoCta: "Vyplnit IČO",
    complete: "Kompletní",
    incomplete: "Nekompletní",
    aresBtn: "Načíst z ARES",
    aresHint: "Doplní název, adresu, DIČ, jednatele, způsob jednání, a pokud jsou veřejně dostupné i bankovní účet (registr DPH) a datovou schránku.",
    bankLabel: "Bankovní účet",
    dataBoxLabel: "Datová schránka",
    contactLabel: "Kontaktní osoba",
    contactName: "Jméno",
    contactEmail: "E-mail",
    contactPhone: "Telefon",
    signatoryLabel: "Podepisující osoba",
    signatoryName: "Jméno",
    signatoryFunction: "Funkce",
    signatoryEmpty: "Načtěte z ARES nebo přidejte osoby ručně.",
    signatoryPerson: "Osoba",
    addSignatory: "Přidat osobu",
    remove: "Smazat",
    modeSole: "Samostatně",
    modeJoint: "Společně",
    saveBtn: "Uložit identitu",
  },
  settings: {
    title: "Nastavení",
    signedInAs: "Přihlášen jako",
    tenderTitles: "Názvy zakázek",
    tenderTitlesTranslated: "Zobrazuje se překlad (klepnutím přepnete na originál)",
    tenderTitlesOriginal: "Zobrazuje se originál (klepnutím přepnete na překlad)",
    sectionAccount: "Účet",
    sectionAccountHint: "Odhlášení, export dat, smazání účtu",
    accountEmail: "Email",
    accountName: "Jméno",
    profileBillingEmailLabel: "Fakturační email",
    profileBillingEmailHint: "Pokud se liší od přihlašovacího emailu, doklady posíláme na oba.",
    signOut: "Odhlásit se",
    back: "Zpět",
    searchPlaceholder: "Hledat…",
    signOutConfirmTitle: "Odhlásit se",
    signOutConfirmBody: "Opravdu se chcete odhlásit?",
    cancel: "Zrušit",
    confirm: "Odhlásit",
    profileTitle: "Profil",
    accountTitle: "Účet",
    appearancePillSystem: "AUTO",
    appearancePillLight: "SVĚTLÝ",
    appearancePillDark: "TMAVÝ",
    appearanceTitle: "Vzhled",
    appearanceSystem: "Podle systému",
    appearanceLight: "Světlý",
    appearanceDark: "Tmavý",
    sectionNotifications: "Notifikace",
    sectionNotificationsHint: "Push, email digest, marketing",
    sectionSecurity: "Bezpečnost",
    sectionSecurityHint: "Změna hesla",
    sectionBilling: "Předplatné",
    sectionBillingHint: "Plán, fakturace, předplatné",
    sectionCountries: "Předplatné",
    sectionCountriesHint: "Správa předplatného a zemí",
    countriesTitle: "Předplatné",
    sectionFeedback: "Zpětná vazba",
    sectionFeedbackHint: "Nahlásit chybu, návrh vylepšení, chybějící zakázka",
    sectionWhatsapp: "WhatsApp",
    sectionWhatsappHint: "Napište nám přímo na WhatsApp",
    exportTitle: "Poslat moje data emailem",
    exportSubtitle: "Pošleme JSON snapshot vašeho účtu (GDPR čl. 15/20) jako přílohu na váš email.",
    exportButton: "Odeslat email s daty",
    exporting: "Odesílám…",
    exportError: "Odeslání exportu se nezdařilo.",
    exportSentMessage: "Email s exportem byl odeslán na {email}.",
    deactivateTitle: "Deaktivovat účet",
    deactivateSubtitle: "Přihlášení bude zablokováno, ale data zůstávají. Reaktivovat můžete přes odkaz v emailu.",
    deactivateButton: "Deaktivovat účet",
    deleteTitle: "Smazat účet",
    deleteSubtitle: "Trvale odstraní osobní údaje. Účetní záznamy (faktury) jsou ze zákona ponechány.",
    deleteButton: "Smazat účet",
    cancelTitleDeactivate: "Potvrzení deaktivace",
    cancelTitleDelete: "Potvrzení smazání",
    cancelWarnAccessLost: "Ztratíte přístup k aplikaci i webu.",
    cancelWarnSubRunsToEnd: "Aktivní předplatné doběhne do konce zaplaceného období.",
    cancelWarnNoRefund: "Refund se nevrací.",
    cancelWarnDataDeleted: "Osobní údaje budou anonymizovány a smazány.",
    cancelWarnAccountingKept: "Účetní záznamy (faktury) jsou ze zákona ponechány.",
    cancelWarnDataKept: "Vaše data zůstanou uložená pro případnou reaktivaci.",
    cancelIntentDeactivate: "Rozumím a chci účet deaktivovat.",
    cancelIntentDelete: "Rozumím a chci účet trvale smazat.",
    cancelSendCode: "Poslat ověřovací kód",
    cancelSending: "Posílám…",
    cancelEmailSent: "Email odeslán",
    cancelEmailSentBody: "Poslali jsme 8-znakový kód na {email}. Platnost 30 minut.",
    cancelCodeLabel: "Ověřovací kód",
    cancelCodePlaceholder: "XXXX-XXXX",
    cancelConfirm: "Potvrdit",
    cancelConfirming: "Potvrzuji…",
    cancelResend: "Poslat znovu",
    cancelDoneDeactivate: "Účet deaktivován. Odhlašujeme vás…",
    cancelDoneDelete: "Účet smazán. Odhlašujeme vás…",
    cancelErrorGeneric: "Něco se pokazilo. Zkuste to znovu.",
    billingTitle: "Předplatné",
    billingPlanLabel: "Plán",
    billingStateLabel: "Stav",
    billingCycleLabel: "Cyklus",
    billingTrialEndsLabel: "Trial končí",
    billingPaidUntilLabel: "Předplaceno do",
    billingPlanFree: "Free",
    billingPlanPaid: "Placený plán",
    billingStateTrial: "Zkušební období",
    billingStateActive: "Aktivní",
    billingStatePastDue: "Po splatnosti",
    billingStateSuspended: "Pozastaveno",
    billingStateCanceled: "Zrušeno",
    billingCycleMonthly: "Měsíčně",
    billingCycleYearly: "Ročně",
    billingCancelNotice: "Předplatné bude ukončeno ke konci aktuálního období.",
    billingManageOnWeb: "Spravovat na webu",
    billingManageOnWebHint: "Upgrade plánu, změna platby a faktury jsou nyní jen v dashboardu na webu.",
    billingUpgradeCta: "Upgradovat plán",
    billingNotSet: "Nenastaveno",
    billingProfileSection: "Fakturační údaje",
    billingProfileCompany: "Firma",
    billingProfileManualToggle: "Vyplnit ručně",
    billingProfileName: "Název firmy",
    billingProfileIco: "IČO",
    billingProfileDic: "DIČ",
    billingProfileAddress: "Adresa",
    billingProfileEmail: "Email pro faktury",
    billingModeSection: "Způsob platby",
    billingModeCard: "Karta",
    billingModeInvoice: "Faktura",
    billingCycleSection: "Cyklus fakturace",
    billingCardSection: "Platební karta",
    billingCardConnect: "Připojit kartu",
    billingCardConnecting: "Otevírám platbu…",
    billingCardDisconnect: "Odpojit kartu",
    billingCardExp: "Platnost {month}/{year}",
    billingProformaSection: "Zálohová faktura",
    billingProformaGenerate: "Vystavit zál. fakturu",
    billingProformaGenerating: "Vystavuji…",
    billingProformaRegenerate: "Přegenerovat zál. fakturu",
    billingProformaDelete: "Stornovat",
    billingProformaActive: "Aktivní zálohová faktura: {number} ({amount})",
    billingProformaConfirmDelete: "Opravdu stornovat aktuální zálohovou fakturu?",
    billingProformaConfirmRegenerate: "Stávající zálohovou fakturu stornujeme a vystavíme novou. Pokračovat?",
    billingInvoicesSection: "Faktury a doklady",
    billingInvoicesEmpty: "Zatím žádné faktury.",
    billingInvoicesOpenPdf: "Otevřít PDF",
    billingInvoicesOpening: "Otevírám…",
    billingInvoicesKindProforma: "Záloha",
    billingInvoicesKindTax: "Daňový doklad",
    billingInvoicesConfirmDelete: "Stornovat zálohovou fakturu {number}?",
    billingInvoicesDeleting: "Stornuji…",
    billingServicesSection: "Aktivní služby",
    billingAddCountry: "Přidat další zemi",
    billingServicesEmpty: "Žádné aktivní služby.",
    billingServiceCancel: "Ukončit automatickou obnovu",
    billingServiceReactivate: "Aktivovat",
    billingServiceCanceled: "Auto-obnova vypnuta",
    billingServicePriceMonthly: "{price} / měsíc bez DPH",
    billingServicePriceYearly: "{price} / rok bez DPH",
    billingServiceDeactivate: "Deaktivovat",
    billingServiceDeactivateConfirmTitle: "Deaktivovat službu?",
    billingServiceDeactivateConfirmBody: "Okamžitě ztratíš přístup k zakázkám a notifikacím. Pokud trial nebo období ještě běží, můžeš ji kdykoli reaktivovat.",
    billingServiceDeactivateCancel: "Zrušit",
    billingServiceDeactivateConfirm: "Deaktivovat",
    billingServiceTrialEnds: "Trial do {date}",
    billingServicePaidUntil: "Předplaceno do {date}",
    billingCheckoutOpening: "Otevírám zabezpečenou platbu Stripe…",
    billingCheckoutFailed: "Otevření platby selhalo.",
    billingDeepLinkSuccess: "Platba dokončena. Aktualizuji stav…",
    billingDeepLinkCancel: "Platba zrušena.",
    billingSavingProfile: "Ukládám…",
    billingProfileSavedToast: "Fakturační údaje uloženy.",
    billingSaveFailed: "Uložení selhalo.",
    serviceLeads: "Veřejné zakázky",
    servicePricing: "Pricing API",
    serviceProcurement: "Procurement",
    serviceManagement: "Management API",
    securityTitle: "Bezpečnost",
    passwordTitleChange: "Změnit heslo",
    passwordTitleSet: "Nastavit heslo",
    passwordSubtitleSet: "Tento účet zatím nemá heslo (přihlašujete se přes OAuth). Po nastavení hesla se budete moci přihlásit i emailem.",
    currentPasswordLabel: "Současné heslo",
    newPasswordLabel: "Nové heslo (min. 8 znaků)",
    newPasswordAgainLabel: "Nové heslo znovu",
    passwordMinLengthError: "Heslo musí mít alespoň 8 znaků.",
    passwordMismatchError: "Hesla se neshodují.",
    passwordSubmit: "Uložit",
    passwordSubmitting: "Ukládám…",
    passwordSavedToast: "Heslo bylo uloženo.",
    revokeAllTitle: "Odhlásit ze všech zařízení",
    revokeAllSubtitle: "Ihned ukončí všechna aktivní přihlášení (web i mobilní aplikace, včetně tohoto zařízení). Budete se muset přihlásit znovu.",
    revokeAllBtn: "Odhlásit ze všech zařízení",
    revokeAllConfirmTitle: "Odhlásit ze všech zařízení?",
    revokeAllConfirmBody: "Toto zařízení i všechna ostatní přihlášení budou ukončena. Pokračovat?",
    revokeAllSuccess: "Všechny session ukončeny.",
    notificationsTitle: "Notifikace",
    pushTitle: "Push notifikace",
    pushLabel: "Push notifikace v aplikaci",
    pushDesc: "Hlavní vypínač notifikací na tomto zařízení.",
    pushLeadsLabel: "Nové zakázky",
    pushLeadsDesc: "Zakázky z vašich filtrů a z AI výběru.",
    pushPublishLabel: "Poptávky",
    pushPublishDesc: "Přišla nabídka, odpověď na dotaz, výsledek soutěže.",
    pushPermissionDenied: "Push notifikace jsou zakázané v nastavení iOS. Povolte je v Nastavení → Veritra.",
    pushNotSupported: "Push notifikace nejsou na simulátoru dostupné.",
    pushNeedBuild: "Push notifikace fungují až v plné verzi aplikace (App Store). V Expo Go nejsou dostupné.",
    pushFailed: "Zapnutí push notifikací se nezdařilo: {reason}. Zkuste to prosím znovu.",
    pushChannelName: "Nové zakázky",
    pushChannelDesc: "Upozornění na zakázky odpovídající vašim filtrům.",
    emailTitle: "Email",
    digestLabel: "Denní souhrn zakázek",
    digestDesc: "Každý den vám pošleme všechny nové zakázky, které odpovídají vašim filtrům.",
    educationalLabel: "Tipy a návody",
    educationalDesc: "Tipy jak efektivně využívat Veritra a novinky v aplikaci.",
    marketingLabel: "Novinky a nabídky",
    marketingDesc: "Občasné novinky o produktech a speciální nabídky.",
    marketingPayingNote: "U platících účtů jsou marketingové emaily automaticky vypnuté.",
    loadFailed: "Nepodařilo se načíst nastavení.",
    saveFailed: "Uložení selhalo.",
    saved: "Uloženo",
  },
  feedback: {
    title: "Zpětná vazba",
    subtitle: "Napište nám, co vás trápí nebo co chybí.",
    typeLabel: "Typ",
    kindBug: "Nahlásit chybu",
    kindImprovement: "Návrh vylepšení",
    kindOther: "Jiné",
    kindMissingTender: "Chybí zakázka",
    missingTenderReward: "Nahlaste nám zakázku, kterou v aplikaci nemáme. Pokud ji ověříme, připíšeme vám měsíc předplatného zdarma.",
    descriptionLabel: "Popis",
    placeholderBug: "Popište prosím chybu, kterou jste našli. Co jste dělali, co se stalo a co jste očekávali?",
    placeholderImprovement: "Co byste v aplikaci chtěli vylepšit? Co vám chybí nebo co by se mohlo dělat jinak?",
    placeholderMissingTender: "Vložte URL zakázky nebo název zadavatele a kde jste ji našli. Po ověření vám připíšeme měsíc zdarma.",
    placeholderOther: "Vaše zpráva…",
    counter: "{current}/5000",
    submit: "Odeslat",
    submitting: "Odesílám…",
    minLengthError: "Zpráva je příliš krátká.",
    monthlyCapError: "V tomto měsíci jste už 1 chybějící zakázku nahlásili. Zkuste to znovu od 1. dne dalšího měsíce.",
    networkError: "Chyba sítě. Zkuste to znovu.",
    defaultError: "Odeslání selhalo. Zkuste to znovu.",
    thanksTitle: "Děkujeme!",
    thanksBody: "Vaše zpráva dorazila. Brzy se na ni podíváme.",
    thanksAgain: "Poslat další",
    attachmentsAdd: "+ Přidat screenshot ({current}/{max})",
    attachmentsTooBig: "Příloha přesahuje 5 MB.",
    docPreviewTitle: "Příloha",
    docPreviewImageFailed: "Obrázek se nepodařilo načíst.",
    docPreviewMissingUrl: "Chybí URL dokumentu.",
    docPreviewErrorTitle: "Nepodařilo se zobrazit",
    docPreviewOpenOriginal: "Otevřít původní soubor",
    docPreviewPreparing: "Stahování dokumentu… U větších příloh to může chvíli trvat.",
    docPreviewTimeout: "Dokument se nepodařilo připravit. Zkuste to prosím za chvíli.",
    docZipLoading: "Rozbaluji archiv…",
    docZipEmpty: "Archiv neobsahuje žádné soubory.",
  },
  filters: {
    chipRegion: "Region",
    chipRegionsN: "Regiony ({count})",
    chipPrice: "Cena",
    chipPriceFrom: "od {value} Kč",
    chipPriceTo: "do {value} Kč",
    currencyFilter: "Kč",
    includeUnknownValue: "Zahrnout i zakázky bez uvedené hodnoty",
    chipDeadline: "Lhůta",
    chipDeadlineFrom: "od {date}",
    chipDeadlineTo: "do {date}",
    chipCategory: "Kategorie",
    chipCategoryN: "Kategorie ({count})",
    chipCpv: "CPV",
    chipCpvN: "CPV ({count})",
    chipZadavatel: "Zadavatel",
    chipZadavatelN: "Zadavatel ({count})",
    chipSave: "＋ Uložit",
    sortTitle: "Řazení",
    sortNewest: "Nejnovější",
    sortDeadline: "Nejbližší lhůta",
    sortValue: "Nejvyšší cena",
    deadlineTitle: "Lhůta podání",
    deadlineFromLabel: "Od",
    deadlineToLabel: "Do",
    deadlineSelectRange: "Vyberte rozsah dnů",
    deadlineSelectEnd: "Od {date} (zvolte konec)",
    deadlineSelectStart: "Do {date}",
    deadlineSelected: "{from} – {to}",
    categoryTitle: "Kategorie",
    zadavatelTitle: "Vyberte zadavatele",
    cpvTitle: "CPV kódy",
    cpvSearchPlaceholder: "Hledat (kód nebo název)…",
    cpvAll: "Vše",
    cpvLevelOddil: "Oddíl",
    cpvLevelSkupina: "Skupina",
    cpvLevelTrida: "Třída",
    cpvLevelKategorie: "Kategorie",
    cpvLevelPodkategorie: "Podkategorie",
    cpvNoResults: "Nic nenalezeno",
    cpvEmpty: "Žádné podkategorie",
    saveTitle: "Uložit jako filtr",
    saveNamePlaceholder: "Název filtru (např. Stavby Praha)",
    saveSummaryRegions: "Regiony",
    saveSummaryValue: "Hodnota",
    saveSummaryCategory: "Kategorie",
    saveSummaryCpv: "CPV",
    saveWarnDeadlineLost: "⚠ Lhůta podání se neuloží — je jen pro dočasný filtr.",
    saveErrName: "Zadejte název filtru (alespoň 2 znaky).",
    saveErrFailed: "Uložení selhalo.",
    saveCancel: "Zrušit",
    saveSubmit: "Uložit",
    paywallTitle: "Aktivuj službu Veřejné zakázky",
    paywallInactiveTitle: "Předplatné",
    paywallReactivateBody: "Trial máš ještě platný do {date}. Obnov přístup jedním klepnutím.",
    paywallReactivateBtn: "Reaktivovat službu",
    paywallExpiredTrial: "Tvoje zkušební období skončilo. Pokyny, jak pokračovat, jsme ti poslali e-mailem — zkontroluj prosím svou schránku.",
    paywallSuspended: "Přístup ke službě je pozastaven. Pokyny jsme ti poslali e-mailem — zkontroluj prosím svou schránku.",
    paywallCanceled: "Pokyny k obnovení přístupu jsme ti poslali e-mailem — zkontroluj prosím svou schránku.",
    paywallNoSubscription: "Pro přístup je potřeba aktivní předplatné. Pokyny jsme ti poslali e-mailem.",
    paywallGoToBillingBtn: "Aktivovat předplatné",
    paywallRecheckBtn: "Zkontrolovat znovu",
    paywallActivateFailed: "Aktivace selhala.",
    paywallReactivateFailed: "Reaktivace selhala.",
    paywallFineprint: "Kdykoli můžeš spravovat předplatné v Nastavení → Předplatné.",
    paywallStatusError: "Nepodařilo se načíst stav služby.",
  },
  oauth: {
    divider: "nebo",
    apple: "Pokračovat přes Apple",
    google: "Pokračovat přes Google",
    github: "Pokračovat přes GitHub",
    consentPre: "Pokračováním souhlasíte s",
    consentVopLink: "obchodními podmínkami",
    consentAnd: "a",
    consentGdprLink: "zásadami zpracování osobních údajů",
  },
  purchase: {
    partnerManagedTitle: "Předplatné spravuje váš dodavatel",
    partnerManagedBody: "Země tohoto účtu nastavuje firma, přes kterou jste účet dostali. O rozšíření o další země ji prosím požádejte — tady je aktivovat ani kupovat nemusíte.",
    title: "Předplatit {country}",
    subtitle: "Vyberte období. Platba přes App Store.",
    monthlyOpt: "Měsíčně — {price}",
    yearlyOpt: "Ročně — {price}",
    cancel: "Zrušit",
    success: "{country} aktivováno ✓",
    failed: "Nákup se nezdařil, zkuste to znovu.",
    unavailable: "Produkt teď není dostupný.",
    restore: "Obnovit nákupy",
    restoreDone: "Nákupy obnoveny",
    manage: "Spravovat předplatné",
    valueLine: "Sledování veřejných zakázek pro {country} — upozornění ihned po vypsání.",
    monthly: "Měsíčně",
    yearly: "Ročně",
    autoRenew: "Předplatné se automaticky obnovuje, dokud ho nezrušíte. Spravovat nebo zrušit můžete v Nastavení App Store.",
    webAlsoPossible: "Platit můžete i na webu veritra.io v Nastavení → Platby, kde dostanete množstevní slevu za další země.",
    terms: "Obchodní podmínky (EULA)",
    privacy: "Ochrana osobních údajů",
  },
  onboardingFilter: {
    step_firma: "Firma",
    step_obory: "Obory",
    step_uzemi: "Území",
    step_velikost: "Velikost",
    step_shrnuti: "Shrnutí",
    title_firma: "Vaše firma",
    title_obory: "Na jaké zakázky dodáváte?",
    title_uzemi: "Kde chcete zakázky?",
    title_velikost: "Jak velké zakázky?",
    title_shrnuti: "Váš hlídač zakázek",
    intro_firma: "Z IČO jsme dohledali, co o vaší firmě víme. Podle toho předvyplníme filtr – vy ho jen potvrdíte.",
    intro_obory: "Předvybrali jsme obory podle vašich dřívějších zakázek a činnosti. Odškrtněte, co nechcete, nebo přidejte další.",
    intro_uzemi: "Klikněte na kraje, kde chcete zakázky dostávat. Bez výběru hlídáme celou zemi.",
    intro_velikost: "Vyberte pásma hodnot zakázek, které vás zajímají. Zakázky bez uvedené hodnoty uvidíte vždy.",
    intro_shrnuti: "Takhle bude hlídač vypadat. Cokoli můžete později změnit v aplikaci.",
    stepsLabel: "Kroky průvodce",
    lookupFailed: "Dohledání se nepovedlo. Pokračujte – filtr nastavíte ručně.",
    saveFailed: "Filtr se nepodařilo uložit. Zkuste to prosím znovu.",
    profileIncomplete: "Pro spuštění zkušební verze doplňte údaje o firmě.",
    trialFailed: "Zkušební verzi se nepodařilo spustit. Zkuste to prosím znovu.",
    bandUpTo: "do {value}",
    bandFrom: "nad {value}",
    reasonTenders: "podle vašich zakázek ({n})",
    reasonTendersNoCount: "podle vašich zakázek",
    reasonContracts: "podle vašich smluv v registru smluv",
    reasonRegister: "podle předmětu činnosti v rejstříku",
    reasonWeb: "podle vašeho webu",
    reasonDescription: "podle vašeho popisu",
    reasonEntryTender: "podle zakázky, ze které jste přišli",
    industryRequired: "Vyberte aspoň jeden obor, jinak vám nebude co hlídat.",
    noIndustries: "Zatím žádný",
    wholeCountry: "Celá země",
    anySize: "Bez omezení velikosti",
    allIndustries: "Všechny obory",
    lookingUp: "Dohledáváme vaši firmu v rejstřících a v datech o zakázkách…",
    lookingUpShort: "Hledám…",
    companyId: "IČO {ico}",
    foundHistory: "Našli jsme zakázky ({tenders}) a smlouvy ({contracts}) vaší firmy.",
    foundWeb: "Obory jsme odhadli podle webu {domain}.",
    foundNoHistory: "Zakázky vaší firmy jsme zatím nenašli – pomůže krátký popis činnosti.",
    noCompany: "Bez IČO nevíme, čím se zabýváte. Napište to prosím pár slovy.",
    editCompany: "Upravit údaje o firmě",
    describe: "Čím se vaše firma zabývá?",
    describeOptional: "Chcete něco upřesnit? (nepovinné)",
    describePlaceholder: "Např. stavíme a opravujeme střechy, klempířské práce, Jihomoravský kraj",
    suggest: "Navrhnout obory",
    suggestedIndustries: "Navržené obory",
    noSuggestedIndustries: "Obory jsme zatím neodhadli – vyberte je ze seznamu.",
    showAllIndustries: "Vybrat další obory",
    hideAllIndustries: "Skrýt seznam oborů",
    mapHint: "Barevně jsou kraje, kde už máte zakázky; tečka označuje sídlo.",
    regionsLabel: "Regiony",
    regionsHint: "Bez výběru hlídáme celou zemi.",
    band_s: "Malé",
    band_m: "Střední",
    band_l: "Velké",
    band_xl: "Největší",
    sizeSelected: "Vybráno: {sizes}.",
    sizeAny: "Hlídáme zakázky všech velikostí.",
    sizeFromHistory: "Předvybrali jsme podle hodnot vašich dřívějších zakázek.",
    summaryIndustries: "Obory",
    summaryRegion: "Území",
    summarySize: "Velikost",
    edit: "Upravit",
    previewLoading: "Počítáme zakázky…",
    previewFailed: "Náhled se nepodařilo načíst, filtr ale funguje.",
    perWeek: "≈ {n} nových zakázek týdně",
    perWeekMore: "Více než {n} nových zakázek týdně",
    examples: "Příklady aktuálních zakázek:",
    deadline: "lhůta {date}",
    noExamples: "Za poslední 4 týdny jsme podle tohoto filtru nic nenašli. Zkuste přidat obory nebo kraje.",
    startTrial: "Spustit 14denní zkušební verzi",
    saveFilter: "Uložit filtr",
    saveAndPay: "Uložit a pokračovat k platbě",
    starting: "Spouštím…",
    continue: "Pokračovat",
    back: "Zpět",
    skip: "Přeskočit",
    noCompanyMobile: "Napište pár slovy, čím se zabýváte – podle toho navrhneme obory.",
    selectedCount: "Vybráno: {n}",
  },
  onboardingCountries: {
    title: "Vyberte země",
    subtitle: "Hlídač zakázek funguje pro 31 zemí. Vyberte ty, ze kterých chcete sledovat veřejné zakázky.",
    trialNote: "Vyberte země, ze kterých chcete sledovat zakázky. Výběr můžete kdykoli upravit v nastavení.",
    icoLabel: "IČO (volitelné)",
    icoPlaceholder: "12345678",
    icoLoading: "Ověřuji v ARES…",
    icoNotFound: "IČO nenalezeno v ARES.",
    icoHelp: "Vyplňte pro zálohovou fakturu (jen ČR).",
    currencyLabel: "Měna",
    cycleLabel: "Cyklus",
    cycleMonthly: "Měsíčně",
    cycleYearly: "Ročně −10 %",
    selectAll: "Vybrat vše",
    deselectAll: "Zrušit výběr",
    alreadyActive: "Aktivní",
    notAvailable: "Brzy",
    partialCoverage: "Částečné pokrytí",
    activeTendersCount: "{count} aktivních zakázek",
    requestCountry: "Požádat o přidání",
    requestSubmitted: "✓ Žádost odeslána, ozveme se",
    subscribe: "Předplatit",
    requestToggle: "Nevidíte svou zemi? Požádejte o její přidání →",
    requestHelper: "Napište nám zemi (případně i poznámku) a my zvážíme rozšíření.",
    requestPlaceholder: "např. Moldavsko, Albánie, Srbsko…",
    requestSubmit: "Odeslat",
    requestCancel: "Zrušit",
    requestSending: "Odesílám…",
    discountTier: "Sleva za více zemí: {pct} %",
    summaryTitle: "Souhrn",
    summarySubtotal: "Mezisoučet",
    summaryDiscount: "Sleva {pct} %",
    summaryTotal: "Celkem",
    summaryAfterTrial: "Po trialu",
    countriesCount: "{count} zemí",
    pricePerMonth: "{price}/měsíc",
    pricePerYear: "{price}/rok",
    cta: "Pokračovat",
    ctaAddToTrial: "Pokračovat",
    ctaSkip: "Přeskočit",
    activating: "Pokračuji…",
    activateFailed: "Uložení selhalo. Zkuste to znovu.",
    addedNotice: "✓ Země přidány. Zakázky z nich uvidíte během chvíle.",
    payCard: "Zaplatit kartou",
    payCardShort: "Kartou",
    payInvoice: "Zálohovou fakturou",
    pay: "Zaplatit",
    payChoiceTitle: "Jak chcete zaplatit?",
    payConfirmTitle: "Přidání zemí",
    payConfirmBody: "Země {countries}: z uložené karty bude strženo {amount}.",
    payCancel: "Zrušit",
    paidNotice: "✓ Země byly zaplaceny a zapnuty.",
    invoiceNotice: "Zálohová faktura byla vystavena. Najdete ji v Nastavení v sekci Platby.",
    payFailed: "Platbu se nepodařilo zahájit. Zkuste to znovu.",
    addSelected: "Přidat",
    remove: "Odebrat",
    reactivate: "Obnovit",
    removeTitle: "Odebrat zemi",
    removeBody: "Země {country} zůstane sledovaná do {date}, poté se ukončí. V dalším období se už nebude účtovat.",
    removeBodyNoDate: "Země {country} bude odebrána ze sledování. V dalším období se už nebude účtovat.",
    removeConfirm: "Odebrat",
    removeUntil: "Sledováno do {date}, poté se ukončí",
    removeScheduled: "Ukončení naplánováno",
    removedNotice: "✓ {country} bude ukončena na konci období, dál se neúčtuje.",
    perMonth: "/měsíc",
    perYear: "/rok",
    footerNote: "Výběr můžete kdykoli upravit v nastavení.",
    backToSettings: "Zpět do nastavení",
    back: "Zpět",
    unsavedTitle: "Neuložené změny",
    unsavedBody: "Máte vybrané nové země, které ještě nebyly uloženy. Opravdu chcete jít zpět?",
    unsavedStay: "Zůstat",
    unsavedDiscard: "Zahodit a jít zpět",
  },
  companyLookup: {
    label: "Fakturační údaje (firma)",
    countryLabel: "Vyberte zemi",
    other: "Jiná země",
    manualToggle: "Zadat ručně",
    useLookup: "Vyhledat",
    searchPlaceholder: "Název firmy nebo IČO",
    vatPlaceholder: "DIČ (VAT) k ověření",
    viesVerified: "DIČ ověřeno — doplňte název a adresu.",
    viesHint: "Ověřte DIČ ve VIES, nebo přepněte na ruční zadání.",
    idPlaceholder: "IČO / DIČ",
    taxIdPlaceholder: "IČO / daňové číslo",
    verify: "Ověřit",
    notFound: "Firma nenalezena — vyplňte ručně níže.",
    namePlaceholder: "Název firmy",
    addressPlaceholder: "Adresa sídla",
  },
  onboardingProfile: {
    title: "Dokončete profil",
    subtitle: "Doplňte základní kontaktní údaje. Můžete je kdykoli upravit v nastavení.",
    nameLabel: "Jméno a příjmení",
    namePlaceholder: "Jan Novák",
    emailLabel: "Email",
    phoneLabel: "Telefon",
    phonePlaceholder: "+420 …",
    phoneOptional: "nepovinné",
    icoLabel: "IČO (volitelné)",
    icoPlaceholder: "12345678",
    icoLoading: "Ověřuji v ARES…",
    icoNotFound: "IČO nenalezeno v ARES.",
    icoHelp: "Vyplňte pro zálohovou fakturu (jen ČR).",
    cta: "Pokračovat",
    saving: "Ukládám…",
    saveFailed: "Uložení selhalo. Zkuste to znovu.",
    nameRequired: "Vyplňte jméno.",
    phoneRequiredOauth: "U přihlášení přes Google/Apple je telefonní číslo povinné.",
    emailInvalid: "Neplatný formát emailu.",
    consentIntro: "Pro pokračování potřebujeme váš souhlas:",
    consentVopLabel: "Souhlasím s Všeobecnými obchodními podmínkami.",
    consentGdprLabel: "Souhlasím se zpracováním osobních údajů (GDPR).",
    consentRequiredError: "Pro pokračování zaškrtněte oba souhlasy.",
  },
  mfa: {
    titulek: "Potvrzení přihlášení",
    kde: "Přihlášení: {prohlizec}",
    vyberte: "Vyberte číslo, které vidíte na obrazovce.",
    nebylJsem: "Nebyl jsem to",
    schvaleno: "Přihlášení potvrzeno.",
    zamitnuto: "Přihlášení zamítnuto.",
    spatne: "To není správné číslo. Zkuste to znovu.",
    neplatna: "Výzva už neplatí.",
    zadna: "Žádné přihlášení nečeká na potvrzení.",
    noveTitulek: "Potvrďte nové zařízení",
    novePopis: "Na jiném telefonu s aplikací Veritra potvrďte přihlášení a vyberte toto číslo.",
    cekam: "Čekám na potvrzení…",
    kodOdkaz: "Použít záložní kód",
    kodPopis: "Zadejte jeden ze záložních kódů. Nové vytvoříte na veritra.io v nastavení účtu, v části Zabezpečení.",
    kodPole: "Záložní kód",
    kodPotvrdit: "Přihlásit",
    kodSpatne: "Kód nesedí nebo už byl použit.",
    vyprselo: "Platnost vypršela. Přihlaste se znovu.",
    zpet: "Zpět na přihlášení",
  },
  auth: {
    registerTitle: "Vytvořit účet",
    registerSubtitle: "Začněte sledovat veřejné zakázky",
    loginBtn: "Přihlásit se",
    loginSubtitle: "Vítejte zpět",
    showPassword: "Zobrazit heslo",
    hidePassword: "Skrýt heslo",
    passwordHint: "Alespoň 8 znaků.",
    openEmailApp: "Otevřít e-mail",
    registerBtn: "Vytvořit účet",
    name: "Jméno",
    namePh: "Jan Novák",
    email: "E-mail",
    emailPh: "vas@email.cz",
    password: "Heslo",
    passwordPh: "Min. 8 znaků",
    consentVop: "Souhlasím s",
    termsLink: "obchodními podmínkami",
    consentGdpr: "Souhlasím se",
    privacyLink: "zpracováním osobních údajů",
    toLogin: "Už máte účet? Přihlásit se",
    toRegister: "Nemáte účet? Vytvořit",
    verifyTitle: "Ověřte svůj e-mail",
    verifyBody: "Poslali jsme ověřovací odkaz na {email}. Klikněte na něj a pak se přihlaste.",
    verifyGotIt: "Přejít na přihlášení",
    webBtn: "Přihlásit přes web (Google/Apple)",
    webLoading: "Otevírám…",
    errEmailInvalid: "Neplatný e-mail.",
    errPasswordShort: "Heslo musí mít aspoň 8 znaků.",
    errConsent: "Musíte souhlasit s podmínkami.",
    errExists: "Účet s tímto e-mailem už existuje.",
    errInvalid: "Neplatný e-mail nebo heslo.",
    errNotVerified: "Nejdřív ověřte e-mail (zkontrolujte schránku).",
    errNetwork: "Chyba sítě. Zkuste to znovu.",
    errGeneric: "Něco se pokazilo. Zkuste to znovu.",
    orContinue: "nebo pokračujte přes",
    googleBtn: "Pokračovat s Google",
    clickwrapPrefix: "Pokračováním souhlasíte s",
    clickwrapAnd: "a",
  },
  locale: { cs: "Čeština", en: "English", de: "Deutsch", sk: "Slovenčina", fr: "Français", it: "Italiano" },
};

const en: Dict = {
  admin: ADMIN_EN,
  brand: { tagline: "Europe's tenders unified" },
  guide: {
    title: "Veritra guide",
    settingsRow: "App guide",
    settingsRowHint: "A short tour of the main features",
    next: "Next",
    back: "Back",
    done: "Done",
    skip: "Skip",
    videoSoon: "Video guide coming soon",
    welcomeTitle: "Welcome to Veritra 👋",
    welcomeBody:
      "We're glad you're here. This short guide shows you the essentials — how to monitor public tenders tailored to you.",
    trialTitle: "Your first 14 days are free",
    trialBody:
      "Try everything without limits. Then continue with a subscription at the current price list.",
    agendaTitle: "What the guide covers",
    orientationTitle: "Tenders & filters",
    orientationBody:
      "On the Tenders tab you browse current tenders matching your filters — by country, industry, keywords or value. Star the interesting ones, hide the rest. Veritra learns from your reactions and sharpens the selection.",
    emailDigestTitle: "Email digest",
    emailDigestBody:
      "Turn on the email digest for a filter and new matching tenders will land straight in your inbox.",
    aiAnalysisTitle: "AI tender analysis",
    aiAnalysisBody:
      "Run an AI analysis from any tender detail — it summarizes the brief, flags risks and assesses the fit for your company. The first analysis is free.",
    subscriptionTitle: "Company profile & subscription",
    subscriptionBody:
      "Complete your company profile (business ID, industry, references) to make AI analyses more accurate. You manage your subscription and monitored countries in Settings.",
  },
  authLanding: {
    subtitle: "Sign in to your account.",
    loginBtn: "Sign in",
    errorGeneric: "Sign-in failed. Please try again.",
    errorNetwork: "Could not connect to the server.",
  },
  login: {
    title: "Sign in",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    passwordLabel: "Password",
    passwordPlaceholder: "Your password",
    submit: "Sign in",
    submitting: "Signing in…",
    or: "or",
    noAccount: "No account?",
    register: "Sign up",
    forgotPassword: "Forgot password?",
    errorInvalid: "Invalid email or password.",
    errorAccount: "Account is not active.",
    errorGeneric: "Sign-in failed.",
    errorNetwork: "Network error. Please try again.",
  },
  forgotPassword: {
    title: "Forgot password",
    subtitle: "Enter your account email. We'll send you a link to set a new password.",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    submit: "Send link",
    submitting: "Sending…",
    successTitle: "Done",
    successBody: "If an account exists for this email, we just sent a password reset link. Check your inbox.",
    backToLogin: "Back to sign-in",
    errorEmailInvalid: "Invalid email format.",
    errorGeneric: "Something went wrong. Please try again.",
  },
  register: {
    title: "Create account",
    nameLabel: "Name",
    namePlaceholder: "John Doe",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    passwordLabel: "Password (min. 8 chars)",
    passwordPlaceholder: "Your password",
    consentVopPre: "I agree to the",
    consentVopLink: "Terms of Service.",
    consentGdprPre: "I agree to the",
    consentGdprLink: "processing of personal data",
    consentGdprTail: "under GDPR.",
    submit: "Create account",
    submitting: "Signing up…",
    haveAccount: "Have an account?",
    loginLink: "Sign in",
    successTitle: "Check your email",
    successBody:
      "We sent a verification link to {email}. Click it, then come back to the app.",
    successCta: "Back to sign in",
    successCheckBtn: "I have confirmed – sign in",
    successCheckBtnLoading: "Signing in…",
    successNotVerified: "Email not verified yet. Check your inbox.",
    errorDefault: "Registration failed.",
    errorNetwork: "Network error. Please try again.",
  },
  profileComplete: {
    title: "Complete your profile",
    subtitle: "We need your phone and company tax ID for full functionality. It only takes a minute.",
    phoneLabel: "Phone",
    phonePlaceholder: "777 123 456",
    countryLabel: "Company country",
    countryPlaceholder: "Select country",
    icoLabel: "Tax ID / Company number",
    icoPlaceholder: "12345678",
    lookupSearching: "Looking up company in registry…",
    lookupNotFound: "No company found with this tax ID.",
    lookupError: "Registry lookup failed: {message}",
    submit: "Continue",
    submitting: "Saving…",
    signOut: "Sign out and return to login",
    error: "Save failed. Please try again.",
  },
  nakupniSystem: {
    tabZakazky: "Tenders",
    tabSystemy: "Purchasing systems (DPS)",
    badgeDns: "Purchasing system",
    badgeKvalifikace: "Qualification system",
    badgeVyzva: "Call within a purchasing system",
    prihlasitDo: "open to join until {date}",
    prihlasitPrubezne: "open to join at any time",
    prvniLhuta: "first deadline {date}",
    infoDns: "Dynamic purchasing system: you can apply to join throughout its entire duration.",
    infoKvalifikace: "Qualification system: you can apply for admission throughout its entire duration.",
    infoPrvniMinula: "The first deadline for requests was {date}.",
    infoPrvniBude: "The first deadline for requests is {date}; you can still apply after it.",
    vyzvaInfo: "Call within a dynamic purchasing system. Only suppliers admitted to the system can submit a bid.",
    vyzvaSystem: "View the purchasing system",
    vyzvyNadpis: "Open calls in this system",
    vyzvyPozn: "Only admitted suppliers can submit a bid.",
    platiDo: "Open to join until",
  },
  matches: {
    title: "Tenders",
    starredTab: "Starred",
    starredCounter: "Starred · {count}",
    starredEmptyTitle: "No starred tenders",
    starredEmptyBody: "Tap the star icon on a tender in the Tenders list.",
    excludedTab: "Excluded",
    excludedCounter: "Excluded · {count}",
    excludedEmptyTitle: "No excluded tenders",
    excludedEmptyBody: "Tenders you swipe down on are saved here. You can restore them anytime.",
    noCountriesTitle: "No countries selected yet",
    noCountriesBody: "Choose the countries to track in settings.",
    viewSwitchStarred: "☆ Starred",
    viewSwitchExcluded: "👎 Excluded",
    viewSwitchChanges: "🔔 Changes",
    changesTab: "Changes",
    changesEmptyTitle: "No changes yet",
    changesEmptyBody: "This is where you'll see what changed in your watched tenders – deadline moves, new documents, cancellations or results.",
    changesToday: "Today",
    changesYesterday: "Yesterday",
    changesUnavailable: "This tender is no longer listed.",
    counterAll: "All matches · {count}",
    counterFilter: "{filter} · {count}",
    filterAll: "All tenders",
    filterPickerTitle: "Filters",
    filterPickerEmpty: "No filters yet. Create your first one.",
    filterAdd: "New filter",
    matchesSearchPlaceholder: "Search tenders…",
    adHocTitle: "One-time filter",
    adHocClear: "Clear",
    adHocApply: "Apply",
    filterFormEditTitle: "Edit filter",
    filterFormName: "Name",
    filterFormNamePlaceholder: "My filter",
    filterFormStep1: "Name your filter",
    filterFormStep2: "What to match?",
    filterFormStep3: "Tender value",
    filterFormStep4: "Regions",
    filterFormStep5: "Contracting authority (optional)",
    filterFormZadavatelAll: "All authorities",
    filterFormZadavatelSearch: "Search by name or company ID…",
    filterFormZadavatelEmpty: "Start typing a name or company ID (min. 2 chars)",
    filterFormZadavatelNoResults: "No authority found",
    filterFormModeKeywords: "Words",
    filterFormModeIndustry: "Categories",
    filterFormModeCpv: "CPV",
    filterFormPickEmpty: "None — tap to pick",
    filterFormPickCount: "{count} selected — tap to edit",
    filterFormKeywords: "Keywords",
    filterFormKeywordsHelp: "Searches title and description. Multiple words — matches if any present.",
    filterFormKeywordsPlaceholder: "Add a keyword…",
    filterFormRegions: "Regions",
    filterFormAllRegions: "All regions",
    filterRegionsWholeCountry: "Whole country",
    filterRegionsWholeCountryOnly: "This source provides no regions — you're monitoring the whole country.",
    filterFormValueRange: "Estimated value (EUR)",
    filterFormValueAny: "Any",
    filterFormMinPlaceholder: "From",
    filterFormMaxPlaceholder: "To",
    filterFormEmailDigest: "Daily email of new matches",
    filterFormEmailDigestHelp: "Once a day you'll receive an email with tenders from this filter.",
    filterFormStrict: "Strict mode",
    filterFormStrictHelp: "Less noise: industry is taken only from codes published by the authority and keywords narrow it down. Fewer tenders.",
    filterFormSave: "Save",
    filterFormSaving: "Saving…",
    filterFormDelete: "Delete filter",
    filterFormDeleting: "Deleting…",
    filterFormConfirmDeleteTitle: "Delete filter?",
    filterFormConfirmDeleteBody: "Filter \"{name}\" will be deleted including match history.",
    filterFormErrName: "Enter a filter name.",
    filterFormErrSave: "Save failed.",
    filterFormNotFound: "Filter not found.",
    deadline: "Due {date}",
    emptyTitle: "No new tenders",
    newBatchBanner: "New tenders only ({count})",
    newBatchShowAll: "Show all",
    noFilterTitle: "You don't have a filter yet",
    noFilterBody: "Without a filter you won't get alerts about new tenders. Choose the fields and regions you're interested in.",
    noFilterCta: "Set up a filter",
    relayTitle: "Which address should we write to?",
    relayBody: "You signed in with Apple using a hidden address. It only forwards mail and often loses it on the way — including account verification and the daily tender digest.",
    relayPlaceholder: "name@company.com",
    relayHint: "It becomes your main account address and we send a verification link to it. You can keep signing in with Apple.",
    relaySave: "Save address",
    relaySaveFailed: "The address could not be saved. Please try again.",
    relaySkip: "Skip",
    relayTaken: "This address already belongs to another account. Please enter a different one.",
    relaySent: "Done. We sent a verification link to {email}.",
    emptyBody: "When a new tender matches your filters, you'll see it here.",
    loadingTitle: "Searching tenders…",
    loadingBody: "Picking the best matches for your criteria.",
    errorTitle: "Could not load",
    errorBody: "Try pull-to-refresh.",
  },
  matchDetail: {
    headerLabel: "Tender",
    deadlineLabel: "Submission deadline",
    valueLabel: "Estimated value",
    valueFromDocs: "from documents",
    valueFromDocsHint: "The contracting authority did not state the value in the notice; we read it from the tender documents.",
    publishedLabel: "Published",
    regionLabel: "Region",
    cpvLabel: "CPV",
    typeLabel: "Procedure type",
    filterLabel: "Filter",
    cta: "Open on portal →",
    notFoundTitle: "Tender not found",
    notFoundBody: "Open the list and try again — pull-to-refresh may help.",
    back: "Back",
    title: "Tender",
    descLabel: "Description",
    documentsLabel: "Documents ({count})",
    docsOnPortal: "Attachments are available for download on the contracting authority's portal.",
    docsOnPortalLogin: "Attachments are available for download after signing in on the contracting authority's portal.",
    btnEmail: "Send by email",
    btnOpenPortal: "Open portal",
    icoLine: "Reg. no. {ico}",
    emailSentTitle: "Sent",
    emailSentBody: "Summary sent to {email}.",
    errorTitle: "Error",
    emailFailed: "Failed to send email.",
    reportInvalidBtn: "Report invalid tender",
    reportInvalidConfirmTitle: "Report this tender as invalid?",
    reportInvalidConfirmBody: "We'll send the feedback to our team to review. If you have more info, you can add it on the Feedback tab.",
    reportInvalidDetailPlaceholder: "Describe what is wrong (optional)…",
    reportInvalidConfirmYes: "Report",
    reportInvalidConfirmNo: "Cancel",
    reportInvalidSent: "Report sent. Thanks!",
    reportInvalidFailed: "Report failed. Try again later.",
    btnAiAnalysis: "AI analysis",
    btnAiDocPrep: "AI documents",
    aiSectionLabel: "AI tools",
    translateBtn: "🌐 Translate",
    translateOriginal: "Original",
    translateTranslated: "Translation",
    translateNote: "Machine translation. Source: {portal}. Only the original wording published by the contracting authority is binding.",
    translateFreeLeft: "{count} free translations left this month",
    translatePriceHint: "Translate for {price} from your AI credit",
    translateFailed: "Translation failed, please try again.",
    translatePending: "The translation is being prepared and is usually ready within a few minutes.",
    translateInsufficientTitle: "Insufficient credit",
    translateInsufficientBody: "Not enough AI credit for translation. Top up at veritra.io in Settings.",
  },
  aiAnalysis: {
    profileLabel: "Company",
    profilePicked: "AI picked profile {label}: {reason}",
    switchPaidTitle: "Switch company?",
    switchPaidBody: "The analysis is already running — switching starts a new analysis (charged from credit unless a free one remains).",
    switchBtn: "Switch",
    title: "AI tender analysis",
    errorTitle: "Error",
    balance: "Credit: {amount} {currency}",
    firstFree: "First analysis free",
    profileRequiredTitle: "Run the analysis with a company profile?",
    profileRequiredBody: "You can run the analysis right away. With a company profile it will be more precise — the AI can tell what you do and what you are missing for the tender.",
    profileRequiredCta: "Set up company profile",
    profileRequiredWithout: "Run without a profile",
    emptyHint: "Ask the AI about fit, risks or requirements. After the chat you can generate a PDF assessment.",
    analyzing: "Analyzing the tender…",
    progressDownloading: "Downloading tender documents…",
    progressFetch: "Downloading {name}…",
    progressRead: "Reading {name}…",
    progressUnzip: "Unpacking attachments…",
    jumpToLatest: "Jump to latest",
    inputPlaceholder: "Type a message…",
    send: "Send",
    reportBtn: "Generate PDF assessment",
    insufficientTitle: "Insufficient credit",
    insufficientBody: "Top up your AI credit on veritra.io and try again.",
    streamFailedBody: "The analysis was interrupted. Please try again.",
    aiUnavailableBody: "The AI service is temporarily unavailable. Please try again later.",
    retry: "Try again",
    errorReported: "The issue has been reported automatically and we're working on a fix.",
    pdfBtn: "PDF",
    pdfMenuTitle: "Analysis PDF",
    pdfEmailOption: "Generate and send by email",
    pdfDownloadOption: "Generate and download",
    pdfEmailSentTitle: "Sent",
    pdfEmailSentBody: "We've sent the PDF to {email}.",
    topUpWeb: "Top up credit on veritra.io",
  },
  errorScreen: {
    title: "Something went wrong",
    body: "We couldn't load your data. Check your connection and try again.",
    retry: "Try again",
  },
  docPrep: {
    profileLabel: "Company",
    title: "AI document preparation",
    errorTitle: "Error",
    identityRequiredTitle: "Company identity needed",
    identityRequiredBody: "Document preparation requires your company identity (ID, ARES, bank, contact, signatory). Set it up in Settings.",
    identityRequiredCta: "Set up company identity",
    noDocs: "This tender has no documents to process.",
    analyzeBtn: "Analyze documents",
    analyzeHint: "The AI reads the tender documentation and proposes which documents are required and which it can generate.",
    analyzing: "Analyzing…",
    balance: "Credit: {amount} {currency}",
    firstFree: "First preparation free",
    deadline: "Deadline",
    submission: "Submission",
    signature: "Signature",
    vat: "VAT",
    docsLabel: "Required documents",
    classGenerate: "We generate",
    classFill: "We fill the template",
    classUpload: "You provide",
    classExtra: "Extra required",
    warnings: "Warnings",
    qualificationLabel: "Qualification",
    qualGcp: "Generate declaration",
    qualOwn: "I provide my own",
    priceLabel: "Bid price (excl. VAT)",
    priceAmount: "Enter amount",
    pricePlaceholder: "Leave blank",
    priceInputPlaceholder: "Price excl. VAT",
    generateBtn: "Generate documents",
    generating: "Generating…",
    filesLabel: "Generated files",
    pending: "Preparing",
    download: "Download",
    uploadOnWeb: "You provide this document on veritra.io.",
    insufficientTitle: "Insufficient credit",
    insufficientBody: "Top up your AI credit on veritra.io and try again.",
    topUpWeb: "Top up credit on veritra.io",
  },
  aiShare: {
    btnOpen: "Open in an AI assistant",
    sheetTitle: "Open tender in AI",
    sheetHint: "The chosen assistant gets a link to the tender briefing (facts, documents, company profile) and analyses it right away.",
    includeProfile: "Attach company profile",
    preparing: "Preparing the briefing…",
    preparingDocs: "Fetching attachments {cached}/{total}…",
    opening: "Opening {name}…",
    copiedHint: "The prompt is also on your clipboard — paste it if the assistant does not prefill it.",
    copyPrompt: "Just copy the prompt",
    copied: "Copied to clipboard",
    noPrefill: "{name} cannot take the prompt from a link. The prompt is on your clipboard — paste it into the chat.",
    errorTitle: "Could not prepare the briefing",
    cancel: "Cancel",
    settingsRow: "AI assistants",
    settingsRowHint: "ChatGPT, Claude, Gemini… and the MCP connector",
    screenTitle: "AI assistants",
    defaultProvider: "Default assistant",
    defaultProviderHint: "Used immediately when you tap “Open in an AI assistant”. Without a default you always get the picker.",
    askEveryTime: "Always ask",
    includeProfileHint: "Your company profile is added to the briefing so the AI can assess suitability. The link is protected by a random code and valid for 7 days.",
    promptTitle: "Custom prompt",
    promptHint: "Text of the first message to the assistant. {url} is replaced with the briefing link. Empty = default analysis (competition, product, suitability).",
    promptPlaceholder: "Keep the default prompt",
    save: "Save",
    saved: "Saved",
    mcpTitle: "Connector for Claude and ChatGPT (MCP)",
    mcpHint: "Add Veritra as a connector: in Claude Settings → Connectors → Add custom, in ChatGPT Settings → Connectors → Create. Paste the address below and sign in with your Veritra account. The assistant can then search your matches and read tender documents.",
    mcpCopy: "Copy address",
    linksTitle: "Issued links",
    linksHint: "Each link leads to one tender's briefing. Revoke it when you no longer want it accessible.",
    linksEmpty: "No links yet.",
    linkActive: "valid until {date}",
    linkRevoked: "revoked",
    linkExpired: "expired",
    linkOpens: "opened {count}×",
    revoke: "Revoke",
    revokeConfirm: "Revoke this link? The assistant will no longer be able to open the briefing.",
    loadFailed: "Could not load settings.",
  },
  companyProfiles: {
    menuLabel: "Company profiles",
    menuHint: "Multiple companies on one account",
    screenTitle: "Company profiles",
    addBtn: "Add company",
    addNote: "Each profile is a separate company with its own AI profile and bid identity. Building another profile with AI is charged from credit.",
    labelPlaceholder: "Company name",
    icoPlaceholder: "Company ID",
    createBtn: "Create",
    defaultBadge: "default",
    setDefault: "Set as default",
    rename: "Rename",
    renameTitle: "New profile name",
    deleteBtn: "Delete",
    deleteConfirmTitle: "Delete profile?",
    deleteConfirmBody: "Analysis history will be kept.",
    cancelBtn: "Cancel",
    lastProfileError: "The last profile cannot be deleted.",
    limitError: "Maximum number of profiles reached.",
    profileRow: "Company profile (AI)",
    identityRow: "Bid identity",
    identityMissing: "identity missing",
  },
  companyProfile: {
    menuLabel: "Company profile (AI)",
    menuHint: "Basis for AI tender analysis",
    screenTitle: "Company profile",
    errorTitle: "Error",
    noIcoTitle: "Company ID needed first",
    noIcoBody: "To build a company profile, first fill in your company ID in billing details.",
    noIcoCta: "Fill in company ID",
    intro: "The company profile (description, references, focus) helps the AI assess tender fit. Generate it automatically and edit as needed.",
    generateBtn: "Generate profile",
    regenerate: "Regenerate profile",
    generating: "Generating…",
    scanProgress: "Searching the contracts registry — {months} months · {found} contracts found",
    analyzing: "Analyzing contracts and public sources, building the profile…",
    generateHint: "The AI builds the profile from your company ID and public sources. You can edit it afterwards.",
    mdLabel: "Company profile",
    mdPlaceholder: "Company description, fields, references…",
    saveBtn: "Save profile",
    savedTitle: "Saved",
    savedBody: "Company profile saved.",
    advancedWeb: "Advanced (chat, research) on veritra.io",
  },
  bidIdentity: {
    menuLabel: "Bid identity",
    menuHint: "Details for cover sheet & documents",
    screenTitle: "Company identity",
    errorTitle: "Error",
    savedTitle: "Saved",
    savedBody: "Company identity saved.",
    noIcoTitle: "Company ID needed first",
    noIcoBody: "To set up company identity, first fill in your company ID in billing details.",
    noIcoCta: "Fill in company ID",
    complete: "Complete",
    incomplete: "Incomplete",
    aresBtn: "Load from ARES",
    aresHint: "Fills name, address, VAT ID, directors, signing rules, and — when publicly available — the bank account (VAT registry) and data box ID.",
    bankLabel: "Bank account",
    dataBoxLabel: "Data box",
    contactLabel: "Contact person",
    contactName: "Name",
    contactEmail: "Email",
    contactPhone: "Phone",
    signatoryLabel: "Signatory",
    signatoryName: "Name",
    signatoryFunction: "Role",
    signatoryEmpty: "Load from ARES or add people manually.",
    signatoryPerson: "Person",
    addSignatory: "Add person",
    remove: "Remove",
    modeSole: "Sole",
    modeJoint: "Joint",
    saveBtn: "Save identity",
  },
  settings: {
    title: "Settings",
    signedInAs: "Signed in as",
    tenderTitles: "Tender titles",
    tenderTitlesTranslated: "Showing translations (tap to switch to original)",
    tenderTitlesOriginal: "Showing originals (tap to switch to translations)",
    sectionAccount: "Account",
    sectionAccountHint: "Sign out, data export, delete account",
    accountEmail: "Email",
    accountName: "Name",
    profileBillingEmailLabel: "Billing email",
    profileBillingEmailHint: "If different from the sign-in email, invoices go to both.",
    signOut: "Sign out",
    back: "Back",
    searchPlaceholder: "Search…",
    signOutConfirmTitle: "Sign out",
    signOutConfirmBody: "Do you really want to sign out?",
    cancel: "Cancel",
    confirm: "Sign out",
    profileTitle: "Profile",
    accountTitle: "Account",
    appearancePillSystem: "AUTO",
    appearancePillLight: "LIGHT",
    appearancePillDark: "DARK",
    appearanceTitle: "Appearance",
    appearanceSystem: "System",
    appearanceLight: "Light",
    appearanceDark: "Dark",
    sectionNotifications: "Notifications",
    sectionNotificationsHint: "Push, email digest, marketing",
    sectionSecurity: "Security",
    sectionSecurityHint: "Change password",
    sectionBilling: "Subscription",
    sectionBillingHint: "Plan, billing, subscription",
    sectionCountries: "Subscription",
    sectionCountriesHint: "Manage subscription and countries",
    countriesTitle: "Subscription",
    sectionFeedback: "Feedback",
    sectionFeedbackHint: "Report a bug, suggest improvement, missing tender",
    sectionWhatsapp: "WhatsApp",
    sectionWhatsappHint: "Message us directly on WhatsApp",
    exportTitle: "Email my data",
    exportSubtitle: "We'll send a JSON snapshot of your account (GDPR art. 15/20) as an attachment to your email.",
    exportButton: "Send data email",
    exporting: "Sending…",
    exportError: "Failed to send export.",
    exportSentMessage: "Export email sent to {email}.",
    deactivateTitle: "Deactivate account",
    deactivateSubtitle: "Sign-in will be blocked, but your data is kept. You can reactivate via a link in email.",
    deactivateButton: "Deactivate account",
    deleteTitle: "Delete account",
    deleteSubtitle: "Permanently removes personal data. Accounting records (invoices) are kept by law.",
    deleteButton: "Delete account",
    cancelTitleDeactivate: "Confirm deactivation",
    cancelTitleDelete: "Confirm deletion",
    cancelWarnAccessLost: "You will lose access to the app and the web.",
    cancelWarnSubRunsToEnd: "Active subscription will run until the end of the paid period.",
    cancelWarnNoRefund: "No refund.",
    cancelWarnDataDeleted: "Personal data will be anonymized and deleted.",
    cancelWarnAccountingKept: "Accounting records (invoices) are kept by law.",
    cancelWarnDataKept: "Your data is kept in case you reactivate.",
    cancelIntentDeactivate: "I understand and want to deactivate my account.",
    cancelIntentDelete: "I understand and want to permanently delete my account.",
    cancelSendCode: "Send verification code",
    cancelSending: "Sending…",
    cancelEmailSent: "Email sent",
    cancelEmailSentBody: "We sent an 8-character code to {email}. Valid for 30 minutes.",
    cancelCodeLabel: "Verification code",
    cancelCodePlaceholder: "XXXX-XXXX",
    cancelConfirm: "Confirm",
    cancelConfirming: "Confirming…",
    cancelResend: "Resend",
    cancelDoneDeactivate: "Account deactivated. Signing you out…",
    cancelDoneDelete: "Account deleted. Signing you out…",
    cancelErrorGeneric: "Something went wrong. Please try again.",
    billingTitle: "Subscription",
    billingPlanLabel: "Plan",
    billingStateLabel: "Status",
    billingCycleLabel: "Cycle",
    billingTrialEndsLabel: "Trial ends",
    billingPaidUntilLabel: "Paid until",
    billingPlanFree: "Free",
    billingPlanPaid: "Paid plan",
    billingStateTrial: "Trial",
    billingStateActive: "Active",
    billingStatePastDue: "Past due",
    billingStateSuspended: "Suspended",
    billingStateCanceled: "Canceled",
    billingCycleMonthly: "Monthly",
    billingCycleYearly: "Yearly",
    billingCancelNotice: "Subscription will end at the end of the current period.",
    billingManageOnWeb: "Manage on the web",
    billingManageOnWebHint: "Plan upgrades, payment changes and invoices are currently only in the web dashboard.",
    billingUpgradeCta: "Upgrade plan",
    billingNotSet: "Not set",
    billingProfileSection: "Billing details",
    billingProfileCompany: "Company",
    billingProfileManualToggle: "Enter manually",
    billingProfileName: "Company name",
    billingProfileIco: "Tax ID",
    billingProfileDic: "VAT ID",
    billingProfileAddress: "Address",
    billingProfileEmail: "Email for invoices",
    billingModeSection: "Payment method",
    billingModeCard: "Card",
    billingModeInvoice: "Invoice",
    billingCycleSection: "Billing cycle",
    billingCardSection: "Payment card",
    billingCardConnect: "Connect card",
    billingCardConnecting: "Opening checkout…",
    billingCardDisconnect: "Disconnect card",
    billingCardExp: "Expires {month}/{year}",
    billingProformaSection: "Proforma invoice",
    billingProformaGenerate: "Issue proforma",
    billingProformaGenerating: "Issuing…",
    billingProformaRegenerate: "Regenerate proforma",
    billingProformaDelete: "Cancel invoice",
    billingProformaActive: "Active proforma: {number} ({amount})",
    billingProformaConfirmDelete: "Really cancel the current proforma?",
    billingProformaConfirmRegenerate: "We'll cancel the current proforma and issue a new one. Continue?",
    billingInvoicesSection: "Invoices",
    billingInvoicesEmpty: "No invoices yet.",
    billingInvoicesOpenPdf: "Open PDF",
    billingInvoicesOpening: "Opening…",
    billingInvoicesKindProforma: "Proforma",
    billingInvoicesKindTax: "Tax document",
    billingInvoicesConfirmDelete: "Cancel proforma invoice {number}?",
    billingInvoicesDeleting: "Cancelling…",
    billingServicesSection: "Active services",
    billingAddCountry: "Add another country",
    billingServicesEmpty: "No active services.",
    billingServiceCancel: "Cancel auto-renewal",
    billingServiceReactivate: "Activate",
    billingServiceCanceled: "Auto-renewal off",
    billingServicePriceMonthly: "{price} / month excl. VAT",
    billingServicePriceYearly: "{price} / year excl. VAT",
    billingServiceDeactivate: "Deactivate",
    billingServiceDeactivateConfirmTitle: "Deactivate service?",
    billingServiceDeactivateConfirmBody: "You will immediately lose access to tenders and notifications. If your trial or paid period is still running, you can reactivate any time.",
    billingServiceDeactivateCancel: "Cancel",
    billingServiceDeactivateConfirm: "Deactivate",
    billingServiceTrialEnds: "Trial until {date}",
    billingServicePaidUntil: "Paid until {date}",
    billingCheckoutOpening: "Opening Stripe secure checkout…",
    billingCheckoutFailed: "Failed to open checkout.",
    billingDeepLinkSuccess: "Payment completed. Refreshing…",
    billingDeepLinkCancel: "Payment canceled.",
    billingSavingProfile: "Saving…",
    billingProfileSavedToast: "Billing details saved.",
    billingSaveFailed: "Save failed.",
    serviceLeads: "Public tenders",
    servicePricing: "Pricing API",
    serviceProcurement: "Procurement",
    serviceManagement: "Management API",
    securityTitle: "Security",
    passwordTitleChange: "Change password",
    passwordTitleSet: "Set password",
    passwordSubtitleSet: "This account has no password yet (you sign in via OAuth). Setting a password lets you also sign in with email.",
    currentPasswordLabel: "Current password",
    newPasswordLabel: "New password (min. 8 chars)",
    newPasswordAgainLabel: "New password again",
    passwordMinLengthError: "Password must be at least 8 characters.",
    passwordMismatchError: "Passwords do not match.",
    passwordSubmit: "Save",
    passwordSubmitting: "Saving…",
    passwordSavedToast: "Password saved.",
    revokeAllTitle: "Sign out everywhere",
    revokeAllSubtitle: "Immediately end all active sessions (web and mobile app, including this device). You'll need to sign in again.",
    revokeAllBtn: "Sign out from all devices",
    revokeAllConfirmTitle: "Sign out everywhere?",
    revokeAllConfirmBody: "This device and all other sessions will be signed out. Continue?",
    revokeAllSuccess: "All sessions ended.",
    notificationsTitle: "Notifications",
    pushTitle: "Push notifications",
    pushLabel: "In-app push notifications",
    pushDesc: "Master switch for notifications on this device.",
    pushLeadsLabel: "New tenders",
    pushLeadsDesc: "Tenders from your filters and from the AI selection.",
    pushPublishLabel: "Requests for quotation",
    pushPublishDesc: "An offer arrived, a question was answered, the outcome of a competition.",
    pushPermissionDenied: "Push notifications are disabled in iOS settings. Enable them in Settings → Veritra.",
    pushNotSupported: "Push notifications are not available on the simulator.",
    pushNeedBuild: "Push notifications only work in the full app version (App Store). Not available in Expo Go.",
    pushFailed: "Enabling push notifications failed: {reason}. Please try again.",
    pushChannelName: "New tenders",
    pushChannelDesc: "Alerts for tenders matching your filters.",
    emailTitle: "Email",
    digestLabel: "Daily tender digest",
    digestDesc: "Each day we'll email you all new tenders matching your filters.",
    educationalLabel: "Tips and tutorials",
    educationalDesc: "Tips on how to use Veritra effectively and product updates.",
    marketingLabel: "News and offers",
    marketingDesc: "Occasional product news and special offers.",
    marketingPayingNote: "Marketing emails are automatically off for paying accounts.",
    loadFailed: "Failed to load settings.",
    saveFailed: "Save failed.",
    saved: "Saved",
  },
  feedback: {
    title: "Feedback",
    subtitle: "Tell us what's broken or what you're missing.",
    typeLabel: "Type",
    kindBug: "Report a bug",
    kindImprovement: "Suggest improvement",
    kindOther: "Other",
    kindMissingTender: "Missing tender",
    missingTenderReward: "Report a tender we don't yet have. If verified, we'll credit you one month of subscription for free.",
    descriptionLabel: "Description",
    placeholderBug: "Please describe the bug. What were you doing, what happened, and what did you expect?",
    placeholderImprovement: "What would you like to see improved? What's missing or could work differently?",
    placeholderMissingTender: "Paste the tender URL or contracting authority name and where you found it. We'll credit a free month after verification.",
    placeholderOther: "Your message…",
    counter: "{current}/5000",
    submit: "Send",
    submitting: "Sending…",
    minLengthError: "Message is too short.",
    monthlyCapError: "You've already reported 1 missing tender this month. Try again from the 1st of next month.",
    networkError: "Network error. Please try again.",
    defaultError: "Sending failed. Please try again.",
    thanksTitle: "Thank you!",
    thanksBody: "Your message has arrived. We'll review it soon.",
    thanksAgain: "Send another",
    attachmentsAdd: "+ Add screenshot ({current}/{max})",
    attachmentsTooBig: "Attachment exceeds 5 MB.",
    docPreviewTitle: "Attachment",
    docPreviewImageFailed: "Failed to load image.",
    docPreviewMissingUrl: "Missing document URL.",
    docPreviewErrorTitle: "Failed to display",
    docPreviewOpenOriginal: "Open original file",
    docPreviewPreparing: "Downloading document… Larger attachments may take a moment.",
    docPreviewTimeout: "The document could not be prepared. Please try again shortly.",
    docZipLoading: "Unpacking archive…",
    docZipEmpty: "The archive contains no files.",
  },
  filters: {
    chipRegion: "Region",
    chipRegionsN: "Regions ({count})",
    chipPrice: "Price",
    chipPriceFrom: "from {value} EUR",
    chipPriceTo: "up to {value} EUR",
    currencyFilter: "EUR",
    includeUnknownValue: "Include tenders without a stated value",
    chipDeadline: "Deadline",
    chipDeadlineFrom: "from {date}",
    chipDeadlineTo: "until {date}",
    chipCategory: "Category",
    chipCategoryN: "Categories ({count})",
    chipCpv: "CPV",
    chipCpvN: "CPV ({count})",
    chipZadavatel: "Authority",
    chipZadavatelN: "Authority ({count})",
    chipSave: "＋ Save",
    sortTitle: "Sort by",
    sortNewest: "Newest",
    sortDeadline: "Earliest deadline",
    sortValue: "Highest value",
    deadlineTitle: "Submission deadline",
    deadlineFromLabel: "From",
    deadlineToLabel: "To",
    deadlineSelectRange: "Select a date range",
    deadlineSelectEnd: "From {date} (pick end)",
    deadlineSelectStart: "Until {date}",
    deadlineSelected: "{from} – {to}",
    categoryTitle: "Categories",
    zadavatelTitle: "Select authority",
    cpvTitle: "CPV codes",
    cpvSearchPlaceholder: "Search (code or name)…",
    cpvAll: "All",
    cpvLevelOddil: "Division",
    cpvLevelSkupina: "Group",
    cpvLevelTrida: "Class",
    cpvLevelKategorie: "Category",
    cpvLevelPodkategorie: "Subcategory",
    cpvNoResults: "Nothing found",
    cpvEmpty: "No subcategories",
    saveTitle: "Save as filter",
    saveNamePlaceholder: "Filter name (e.g. Construction Prague)",
    saveSummaryRegions: "Regions",
    saveSummaryValue: "Value",
    saveSummaryCategory: "Categories",
    saveSummaryCpv: "CPV",
    saveWarnDeadlineLost: "⚠ Deadline range won't be saved — it's only for temporary filters.",
    saveErrName: "Enter a filter name (at least 2 characters).",
    saveErrFailed: "Save failed.",
    saveCancel: "Cancel",
    saveSubmit: "Save",
    paywallTitle: "Activate the Public Tenders service",
    paywallInactiveTitle: "Subscription",
    paywallReactivateBody: "Your trial is valid until {date}. Restore access with one tap.",
    paywallReactivateBtn: "Reactivate service",
    paywallExpiredTrial: "Your trial has ended. We've emailed you instructions on how to continue — please check your inbox.",
    paywallSuspended: "Your access is paused. We've emailed you instructions — please check your inbox.",
    paywallCanceled: "We've emailed you instructions on how to restore access — please check your inbox.",
    paywallNoSubscription: "An active subscription is required. We've emailed you instructions.",
    paywallGoToBillingBtn: "Activate subscription",
    paywallRecheckBtn: "Check again",
    paywallActivateFailed: "Activation failed.",
    paywallReactivateFailed: "Reactivation failed.",
    paywallFineprint: "You can always manage your subscription in Settings → Subscription.",
    paywallStatusError: "Failed to load service status.",
  },
  oauth: {
    divider: "or",
    apple: "Continue with Apple",
    google: "Continue with Google",
    github: "Continue with GitHub",
    consentPre: "By continuing you agree to the",
    consentVopLink: "Terms of Service",
    consentAnd: "and the",
    consentGdprLink: "Privacy Policy",
  },
  purchase: {
    partnerManagedTitle: "Your subscription is managed by your provider",
    partnerManagedBody: "The countries on this account are set by the company that gave you access. Please ask them to add more countries — you don't need to activate or buy anything here.",
    title: "Subscribe to {country}",
    subtitle: "Choose a period. Payment via App Store.",
    monthlyOpt: "Monthly — {price}",
    yearlyOpt: "Yearly — {price}",
    cancel: "Cancel",
    success: "{country} activated ✓",
    failed: "Purchase failed, please try again.",
    unavailable: "Product not available right now.",
    restore: "Restore purchases",
    restoreDone: "Purchases restored",
    manage: "Manage subscription",
    valueLine: "Public tender alerts for {country} — the moment they're published.",
    monthly: "Monthly",
    yearly: "Yearly",
    autoRenew: "Subscription auto-renews until canceled. Manage or cancel anytime in App Store settings.",
    webAlsoPossible: "You can also pay on the web at veritra.io under Settings → Billing, where you get a volume discount for additional countries.",
    terms: "Terms of Use (EULA)",
    privacy: "Privacy Policy",
  },
  onboardingFilter: {
    step_firma: "Company",
    step_obory: "Industries",
    step_uzemi: "Region",
    step_velikost: "Size",
    step_shrnuti: "Summary",
    title_firma: "Your company",
    title_obory: "What do you supply?",
    title_uzemi: "Where do you want tenders?",
    title_velikost: "How large are the contracts?",
    title_shrnuti: "Your tender alert",
    intro_firma: "We looked up what we know about your company from its registration number. We'll pre-fill your filter – you just confirm it.",
    intro_obory: "We pre-selected industries based on your past contracts and business activity. Untick what you don't want or add more.",
    intro_uzemi: "Click the regions where you want tenders. With nothing selected we cover the whole country.",
    intro_velikost: "Choose the contract value ranges you're interested in. Tenders without a stated value are always shown.",
    intro_shrnuti: "This is what your alert will look like. You can change anything later in the app.",
    stepsLabel: "Wizard steps",
    lookupFailed: "The lookup didn't work. Continue – you can set the filter manually.",
    saveFailed: "The filter couldn't be saved. Please try again.",
    profileIncomplete: "Please complete your company details to start the trial.",
    trialFailed: "The trial couldn't be started. Please try again.",
    bandUpTo: "up to {value}",
    bandFrom: "over {value}",
    reasonTenders: "based on {n} of your contracts",
    reasonTendersNoCount: "based on your contracts",
    reasonContracts: "based on your contracts in the public register",
    reasonRegister: "based on your registered business activity",
    reasonWeb: "based on your website",
    reasonDescription: "based on your description",
    reasonEntryTender: "based on the tender you came from",
    industryRequired: "Select at least one industry, otherwise there is nothing for us to watch.",
    noIndustries: "None yet",
    wholeCountry: "Whole country",
    anySize: "Any size",
    allIndustries: "All industries",
    lookingUp: "Looking up your company in registers and contract data…",
    lookingUpShort: "Searching…",
    companyId: "Company ID {ico}",
    foundHistory: "We found {tenders} tenders and {contracts} contracts of your company.",
    foundWeb: "We estimated your industries from the website {domain}.",
    foundNoHistory: "We haven't found any contracts of your company yet – a short description of what you do will help.",
    noCompany: "Without a company ID we don't know what you do. Please describe it in a few words.",
    editCompany: "Edit company details",
    describe: "What does your company do?",
    describeOptional: "Anything to add? (optional)",
    describePlaceholder: "E.g. we build and repair roofs, sheet-metal work, South Moravia",
    suggest: "Suggest industries",
    suggestedIndustries: "Suggested industries",
    noSuggestedIndustries: "We couldn't estimate your industries yet – pick them from the list.",
    showAllIndustries: "Choose more industries",
    hideAllIndustries: "Hide industry list",
    mapHint: "Shaded regions are where you already have contracts; the dot marks your head office.",
    regionsLabel: "Regions",
    regionsHint: "With nothing selected we cover the whole country.",
    band_s: "Small",
    band_m: "Medium",
    band_l: "Large",
    band_xl: "Largest",
    sizeSelected: "Selected: {sizes}.",
    sizeAny: "We'll watch tenders of every size.",
    sizeFromHistory: "Pre-selected from the values of your past contracts.",
    summaryIndustries: "Industries",
    summaryRegion: "Region",
    summarySize: "Size",
    edit: "Edit",
    previewLoading: "Counting tenders…",
    previewFailed: "The preview couldn't load, but the filter works.",
    perWeek: "≈ {n} new tenders a week",
    perWeekMore: "More than {n} new tenders a week",
    examples: "Examples of current tenders:",
    deadline: "deadline {date}",
    noExamples: "Nothing matched this filter in the last 4 weeks. Try adding industries or regions.",
    startTrial: "Start 14-day free trial",
    saveFilter: "Save filter",
    saveAndPay: "Save and continue to payment",
    starting: "Starting…",
    continue: "Continue",
    back: "Back",
    skip: "Skip",
    noCompanyMobile: "Describe in a few words what you do – we'll suggest industries from it.",
    selectedCount: "Selected: {n}",
  },
  onboardingCountries: {
    title: "Select countries",
    subtitle: "Tender monitor works for 31 countries. Pick the ones to track public tenders from.",
    trialNote: "Pick the countries you want to monitor. You can change this any time in settings.",
    icoLabel: "Company ID (optional)",
    icoPlaceholder: "12345678",
    icoLoading: "Checking ARES…",
    icoNotFound: "Company ID not found in ARES.",
    icoHelp: "Fill in for a proforma invoice (CZ only).",
    currencyLabel: "Currency",
    cycleLabel: "Cycle",
    cycleMonthly: "Monthly",
    cycleYearly: "Yearly −10%",
    selectAll: "Select all",
    deselectAll: "Clear selection",
    alreadyActive: "Active",
    notAvailable: "Coming soon",
    partialCoverage: "Partial coverage",
    activeTendersCount: "{count} active tenders",
    requestCountry: "Request country",
    requestSubmitted: "✓ Request sent, we'll get back to you",
    subscribe: "Subscribe",
    requestToggle: "Don't see your country? Request to add it →",
    requestHelper: "Tell us which country (and a note if you wish) — we'll consider it.",
    requestPlaceholder: "e.g. Moldova, Albania, Serbia…",
    requestSubmit: "Submit",
    requestCancel: "Cancel",
    requestSending: "Sending…",
    discountTier: "Multi-country discount: {pct}%",
    summaryTitle: "Summary",
    summarySubtotal: "Subtotal",
    summaryDiscount: "Discount {pct}%",
    summaryTotal: "Total",
    summaryAfterTrial: "After trial",
    countriesCount: "{count} countries",
    pricePerMonth: "{price}/month",
    pricePerYear: "{price}/year",
    cta: "Continue",
    ctaAddToTrial: "Continue",
    ctaSkip: "Skip",
    activating: "Saving…",
    activateFailed: "Save failed. Please try again.",
    addedNotice: "✓ Countries added. Their tenders will appear shortly.",
    payCard: "Pay by card",
    payCardShort: "By card",
    payInvoice: "By proforma invoice",
    pay: "Pay",
    payChoiceTitle: "How would you like to pay?",
    payConfirmTitle: "Adding countries",
    payConfirmBody: "Countries {countries}: {amount} will be charged to your saved card.",
    payCancel: "Cancel",
    paidNotice: "✓ Countries paid for and activated.",
    invoiceNotice: "The proforma invoice has been issued. You can find it in Settings under Payments.",
    payFailed: "Could not start the payment. Please try again.",
    addSelected: "Add",
    remove: "Remove",
    reactivate: "Restore",
    removeTitle: "Remove country",
    removeBody: "{country} stays monitored until {date}, then ends. It won't be billed in the next period.",
    removeBodyNoDate: "{country} will be removed from monitoring. It won't be billed in the next period.",
    removeConfirm: "Remove",
    removeUntil: "Monitored until {date}, then ends",
    removeScheduled: "Cancellation scheduled",
    removedNotice: "✓ {country} will end at the period's end and won't be billed further.",
    perMonth: "/month",
    perYear: "/year",
    footerNote: "You can change this any time in settings.",
    backToSettings: "Back to settings",
    back: "Back",
    unsavedTitle: "Unsaved selection",
    unsavedBody: "You have selected new countries that haven't been saved. Go back anyway?",
    unsavedStay: "Stay",
    unsavedDiscard: "Discard and go back",
  },
  companyLookup: {
    label: "Billing details (company)",
    countryLabel: "Select country",
    other: "Other country",
    manualToggle: "Enter manually",
    useLookup: "Look up",
    searchPlaceholder: "Company name or ID",
    vatPlaceholder: "VAT number to verify",
    viesVerified: "VAT verified — fill in name and address.",
    viesHint: "Verify the VAT via VIES, or switch to manual entry.",
    idPlaceholder: "Company ID / VAT",
    taxIdPlaceholder: "Company ID / tax number",
    verify: "Verify",
    notFound: "Company not found — fill in manually below.",
    namePlaceholder: "Company name",
    addressPlaceholder: "Registered address",
  },
  onboardingProfile: {
    title: "Complete your profile",
    subtitle: "Add basic contact details. You can edit them anytime in settings.",
    nameLabel: "Full name",
    namePlaceholder: "Jane Doe",
    emailLabel: "Email",
    phoneLabel: "Phone",
    phonePlaceholder: "+1 …",
    phoneOptional: "optional",
    icoLabel: "Company ID (optional)",
    icoPlaceholder: "12345678",
    icoLoading: "Checking ARES…",
    icoNotFound: "Company ID not found in ARES.",
    icoHelp: "Fill in for a proforma invoice (CZ only).",
    cta: "Continue",
    saving: "Saving…",
    saveFailed: "Save failed. Please try again.",
    nameRequired: "Please enter your name.",
    phoneRequiredOauth: "A phone number is required for Google/Apple sign-in.",
    emailInvalid: "Invalid email format.",
    consentIntro: "To continue we need your consent:",
    consentVopLabel: "I agree to the Terms of Service.",
    consentGdprLabel: "I agree to the processing of personal data (GDPR).",
    consentRequiredError: "Please tick both consents to continue.",
  },
  mfa: {
    titulek: "Confirm sign-in",
    kde: "Sign-in: {prohlizec}",
    vyberte: "Select the number shown on the screen.",
    nebylJsem: "It wasn't me",
    schvaleno: "Sign-in confirmed.",
    zamitnuto: "Sign-in rejected.",
    spatne: "That's not the right number. Try again.",
    neplatna: "This request is no longer valid.",
    zadna: "No sign-in is waiting for confirmation.",
    noveTitulek: "Confirm the new device",
    novePopis: "On another phone with the Veritra app, confirm the sign-in and select this number.",
    cekam: "Waiting for confirmation…",
    kodOdkaz: "Use a backup code",
    kodPopis: "Enter one of your backup codes. You can create new ones on veritra.io in your account settings, under Security.",
    kodPole: "Backup code",
    kodPotvrdit: "Sign in",
    kodSpatne: "The code is wrong or has already been used.",
    vyprselo: "The request expired. Sign in again.",
    zpet: "Back to sign-in",
  },
  auth: {
    registerTitle: "Create account",
    registerSubtitle: "Start monitoring public tenders",
    loginBtn: "Sign in",
    loginSubtitle: "Welcome back",
    showPassword: "Show password",
    hidePassword: "Hide password",
    passwordHint: "At least 8 characters.",
    openEmailApp: "Open Mail",
    registerBtn: "Create account",
    name: "Name",
    namePh: "John Smith",
    email: "Email",
    emailPh: "you@email.com",
    password: "Password",
    passwordPh: "At least 8 characters",
    consentVop: "I agree to the",
    termsLink: "Terms of Service",
    consentGdpr: "I agree to the",
    privacyLink: "Privacy Policy",
    toLogin: "Already have an account? Sign in",
    toRegister: "No account? Create one",
    verifyTitle: "Verify your email",
    verifyBody: "We sent a verification link to {email}. Click it, then sign in.",
    verifyGotIt: "Go to sign in",
    webBtn: "Sign in via web (Google/Apple)",
    webLoading: "Opening…",
    errEmailInvalid: "Invalid email.",
    errPasswordShort: "Password must be at least 8 characters.",
    errConsent: "You must accept the terms.",
    errExists: "An account with this email already exists.",
    errInvalid: "Invalid email or password.",
    errNotVerified: "Verify your email first (check your inbox).",
    errNetwork: "Network error. Try again.",
    errGeneric: "Something went wrong. Try again.",
    orContinue: "or continue with",
    googleBtn: "Continue with Google",
    clickwrapPrefix: "By continuing you agree to the",
    clickwrapAnd: "and",
  },
  locale: { cs: "Čeština", en: "English", de: "Deutsch", sk: "Slovenčina", fr: "Français", it: "Italiano" },
};

const de: Dict = {
  admin: ADMIN_EN,
  brand: { tagline: "Europas Ausschreibungen vereint" },
  guide: {
    title: "Veritra-Leitfaden",
    settingsRow: "App-Leitfaden",
    settingsRowHint: "Kurze Tour durch die wichtigsten Funktionen",
    next: "Weiter",
    back: "Zurück",
    done: "Fertig",
    skip: "Überspringen",
    videoSoon: "Videoanleitung folgt in Kürze",
    welcomeTitle: "Willkommen bei Veritra 👋",
    welcomeBody:
      "Schön, dass Sie da sind. Dieser kurze Leitfaden zeigt Ihnen das Wichtigste — Ausschreibungen genau nach Ihren Wünschen überwachen.",
    trialTitle: "Die ersten 14 Tage kostenlos",
    trialBody:
      "Testen Sie alles ohne Einschränkungen — danach Abo gemäß aktueller Preisliste.",
    agendaTitle: "Was Ihnen der Leitfaden zeigt",
    orientationTitle: "Ausschreibungen & Filter",
    orientationBody:
      "Im Tab Ausschreibungen durchsuchen Sie aktuelle Ausschreibungen nach Ihren Filtern — nach Land, Branche, Stichwörtern oder Auftragswert. Markieren Sie interessante mit einem Stern, blenden Sie unpassende aus. Veritra lernt aus Ihren Reaktionen und verfeinert die Auswahl.",
    emailDigestTitle: "E-Mail-Übersicht",
    emailDigestBody:
      "Aktivieren Sie die E-Mail-Übersicht für einen Filter und neue passende Ausschreibungen landen direkt in Ihrem Postfach.",
    aiAnalysisTitle: "KI-Analyse der Ausschreibung",
    aiAnalysisBody:
      "Starten Sie in der Detailansicht einer Ausschreibung eine KI-Analyse — sie fasst die Unterlagen zusammen, weist auf Risiken hin und bewertet die Eignung für Ihr Unternehmen. Die erste Analyse ist kostenlos.",
    subscriptionTitle: "Firmenprofil & Abonnement",
    subscriptionBody:
      "Vervollständigen Sie Ihr Firmenprofil (Firmen-ID, Branche, Referenzen), damit die KI-Analysen präziser werden. Abonnement und überwachte Länder verwalten Sie in den Einstellungen.",
  },
  authLanding: {
    subtitle: "Melden Sie sich bei Ihrem Konto an.",
    loginBtn: "Anmelden",
    errorGeneric: "Anmeldung fehlgeschlagen. Bitte versuchen Sie es erneut.",
    errorNetwork: "Verbindung zum Server fehlgeschlagen.",
  },
  login: {
    title: "Anmelden",
    emailLabel: "E-Mail",
    emailPlaceholder: "max@example.com",
    passwordLabel: "Passwort",
    passwordPlaceholder: "Ihr Passwort",
    submit: "Anmelden",
    submitting: "Anmelden…",
    or: "oder",
    noAccount: "Kein Konto?",
    register: "Registrieren",
    forgotPassword: "Passwort vergessen?",
    errorInvalid: "Ungültige E-Mail oder Passwort.",
    errorAccount: "Konto ist nicht aktiv.",
    errorGeneric: "Anmeldung fehlgeschlagen.",
    errorNetwork: "Netzwerkfehler. Bitte erneut versuchen.",
  },
  forgotPassword: {
    title: "Passwort vergessen",
    subtitle: "Geben Sie Ihre Konto-E-Mail ein. Wir senden Ihnen einen Link zum Setzen eines neuen Passworts.",
    emailLabel: "E-Mail",
    emailPlaceholder: "max@example.com",
    submit: "Link senden",
    submitting: "Senden…",
    successTitle: "Erledigt",
    successBody: "Wenn ein Konto mit dieser E-Mail existiert, haben wir gerade einen Reset-Link gesendet. Prüfen Sie Ihr Postfach.",
    backToLogin: "Zurück zur Anmeldung",
    errorEmailInvalid: "Ungültiges E-Mail-Format.",
    errorGeneric: "Etwas ist schiefgelaufen. Bitte erneut versuchen.",
  },
  register: {
    title: "Konto erstellen",
    nameLabel: "Name",
    namePlaceholder: "Max Mustermann",
    emailLabel: "E-Mail",
    emailPlaceholder: "max@example.com",
    passwordLabel: "Passwort (min. 8 Zeichen)",
    passwordPlaceholder: "Ihr Passwort",
    consentVopPre: "Ich stimme den",
    consentVopLink: "Geschäftsbedingungen zu.",
    consentGdprPre: "Ich stimme der",
    consentGdprLink: "Verarbeitung personenbezogener Daten",
    consentGdprTail: "gemäß DSGVO zu.",
    submit: "Konto erstellen",
    submitting: "Registriere…",
    haveAccount: "Bereits ein Konto?",
    loginLink: "Anmelden",
    successTitle: "E-Mail prüfen",
    successBody:
      "Wir haben einen Bestätigungslink an {email} gesendet. Klicken Sie ihn an und kehren Sie zur App zurück.",
    successCta: "Zurück zur Anmeldung",
    successCheckBtn: "Bestätigt – Anmelden",
    successCheckBtnLoading: "Anmelden…",
    successNotVerified: "E-Mail noch nicht bestätigt. Prüfen Sie Ihr Postfach.",
    errorDefault: "Registrierung fehlgeschlagen.",
    errorNetwork: "Netzwerkfehler. Bitte erneut versuchen.",
  },
  profileComplete: {
    title: "Profil vervollständigen",
    subtitle: "Wir benötigen Telefon und Firmen-USt-IdNr. Dauert nur eine Minute.",
    phoneLabel: "Telefon",
    phonePlaceholder: "777 123 456",
    countryLabel: "Firmensitz",
    countryPlaceholder: "Land wählen",
    icoLabel: "USt-IdNr. / Firmennummer",
    icoPlaceholder: "12345678",
    lookupSearching: "Suche Firma im Register…",
    lookupNotFound: "Keine Firma mit dieser USt-IdNr. gefunden.",
    lookupError: "Registerabfrage fehlgeschlagen: {message}",
    submit: "Weiter",
    submitting: "Speichere…",
    signOut: "Abmelden und zurück zur Anmeldung",
    error: "Speichern fehlgeschlagen. Bitte erneut versuchen.",
  },
  nakupniSystem: {
    tabZakazky: "Ausschreibungen",
    tabSystemy: "Beschaffungssysteme (DBS)",
    badgeDns: "Beschaffungssystem",
    badgeKvalifikace: "Qualifizierungssystem",
    badgeVyzva: "Aufruf im Beschaffungssystem",
    prihlasitDo: "Aufnahme möglich bis {date}",
    prihlasitPrubezne: "Aufnahme laufend möglich",
    prvniLhuta: "erste Frist {date}",
    infoDns: "Dynamisches Beschaffungssystem: Die Aufnahme kann während der gesamten Laufzeit beantragt werden.",
    infoKvalifikace: "Qualifizierungssystem: Die Aufnahme kann während der gesamten Laufzeit beantragt werden.",
    infoPrvniMinula: "Die erste Frist für Teilnahmeanträge war der {date}.",
    infoPrvniBude: "Die erste Frist für Teilnahmeanträge ist der {date}; die Aufnahme ist auch danach möglich.",
    vyzvaInfo: "Aufruf in einem dynamischen Beschaffungssystem. Nur zum System zugelassene Unternehmen können ein Angebot abgeben.",
    vyzvaSystem: "Beschaffungssystem anzeigen",
    vyzvyNadpis: "Offene Aufrufe in diesem System",
    vyzvyPozn: "Nur zugelassene Unternehmen können ein Angebot abgeben.",
    platiDo: "Aufnahme möglich bis",
  },
  matches: {
    title: "Ausschreibungen",
    starredTab: "Favoriten",
    starredCounter: "Favoriten · {count}",
    starredEmptyTitle: "Keine Favoriten",
    starredEmptyBody: "Tippen Sie auf den Stern bei einer Ausschreibung in der Liste.",
    excludedTab: "Ausgeblendet",
    excludedCounter: "Ausgeblendet · {count}",
    excludedEmptyTitle: "Nichts ausgeblendet",
    excludedEmptyBody: "Ausschreibungen, die Sie ausblenden, landen hier. Sie können sie jederzeit wiederherstellen.",
    noCountriesTitle: "Noch keine Länder ausgewählt",
    noCountriesBody: "Wählen Sie in den Einstellungen die Länder, die Sie verfolgen möchten.",
    viewSwitchStarred: "☆ Favoriten",
    viewSwitchExcluded: "👎 Ausgeblendet",
    viewSwitchChanges: "🔔 Änderungen",
    changesTab: "Änderungen",
    changesEmptyTitle: "Noch keine Änderungen",
    changesEmptyBody: "Hier siehst du, was sich bei deinen Favoriten geändert hat – Fristverschiebungen, neue Unterlagen, Aufhebungen oder Ergebnisse.",
    changesToday: "Heute",
    changesYesterday: "Gestern",
    changesUnavailable: "Die Ausschreibung ist nicht mehr gelistet.",
    counterAll: "Alle Treffer · {count}",
    counterFilter: "{filter} · {count}",
    filterAll: "Alle Ausschreibungen",
    filterPickerTitle: "Filter",
    filterPickerEmpty: "Noch keine Filter. Erstellen Sie den ersten.",
    filterAdd: "Neuer Filter",
    matchesSearchPlaceholder: "Ausschreibungen suchen…",
    adHocTitle: "Einmal-Filter",
    adHocClear: "Löschen",
    adHocApply: "Anwenden",
    filterFormEditTitle: "Filter bearbeiten",
    filterFormName: "Name",
    filterFormNamePlaceholder: "Mein Filter",
    filterFormStep1: "Filter benennen",
    filterFormStep2: "Wonach suchen wir?",
    filterFormStep3: "Auftragswert",
    filterFormStep4: "Regionen",
    filterFormStep5: "Auftraggeber (optional)",
    filterFormZadavatelAll: "Alle Auftraggeber",
    filterFormZadavatelSearch: "Nach Name oder IČO suchen…",
    filterFormZadavatelEmpty: "Name oder IČO eingeben (min. 2 Zeichen)",
    filterFormZadavatelNoResults: "Kein Auftraggeber gefunden",
    filterFormModeKeywords: "Wörter",
    filterFormModeIndustry: "Kategorien",
    filterFormModeCpv: "CPV",
    filterFormPickEmpty: "Keine — tippen zum Auswählen",
    filterFormPickCount: "{count} ausgewählt — tippen zum Bearbeiten",
    filterFormKeywords: "Schlüsselwörter",
    filterFormKeywordsHelp: "Sucht in Titel und Beschreibung. Mehrere Wörter — Treffer wenn eines vorkommt.",
    filterFormKeywordsPlaceholder: "Schlüsselwort hinzufügen…",
    filterFormRegions: "Regionen",
    filterFormAllRegions: "Alle Regionen",
    filterRegionsWholeCountry: "Ganzes Land",
    filterRegionsWholeCountryOnly: "Diese Quelle liefert keine Regionen — Sie überwachen das ganze Land.",
    filterFormValueRange: "Geschätzter Wert (EUR)",
    filterFormValueAny: "Beliebig",
    filterFormMinPlaceholder: "Von",
    filterFormMaxPlaceholder: "Bis",
    filterFormEmailDigest: "Tägliche E-Mail mit neuen Treffern",
    filterFormEmailDigestHelp: "Einmal täglich erhalten Sie eine E-Mail mit Ausschreibungen aus diesem Filter.",
    filterFormStrict: "Strenger Modus",
    filterFormStrictHelp: "Weniger Rauschen: Branche nur aus vom Auftraggeber veröffentlichten Codes, Stichwörter grenzen ein. Weniger Ausschreibungen.",
    filterFormSave: "Speichern",
    filterFormSaving: "Speichere…",
    filterFormDelete: "Filter löschen",
    filterFormDeleting: "Lösche…",
    filterFormConfirmDeleteTitle: "Filter löschen?",
    filterFormConfirmDeleteBody: "Filter „{name}\" wird einschließlich Treffer-Historie gelöscht.",
    filterFormErrName: "Filtername eingeben.",
    filterFormErrSave: "Speichern fehlgeschlagen.",
    filterFormNotFound: "Filter nicht gefunden.",
    deadline: "Frist {date}",
    emptyTitle: "Keine neuen Ausschreibungen",
    newBatchBanner: "Nur neue Ausschreibungen ({count})",
    newBatchShowAll: "Alle anzeigen",
    noFilterTitle: "Sie haben noch keinen Filter",
    noFilterBody: "Ohne Filter erhalten Sie keine Benachrichtigungen über neue Ausschreibungen. Wählen Sie die Branchen und Regionen, die Sie interessieren.",
    noFilterCta: "Filter einrichten",
    relayTitle: "An welche Adresse sollen wir schreiben?",
    relayBody: "Sie haben sich über Apple mit einer verborgenen Adresse angemeldet. Diese leitet Nachrichten nur weiter und verliert sie häufig — auch die Kontobestätigung und die tägliche Ausschreibungsübersicht.",
    relayPlaceholder: "name@firma.de",
    relayHint: "Sie wird zur Hauptadresse des Kontos und erhält einen Bestätigungslink. Anmelden können Sie sich weiterhin über Apple.",
    relaySave: "Adresse speichern",
    relaySaveFailed: "Die Adresse konnte nicht gespeichert werden. Bitte versuchen Sie es erneut.",
    relaySkip: "Überspringen",
    relayTaken: "Diese Adresse gehört bereits zu einem anderen Konto. Bitte geben Sie eine andere ein.",
    relaySent: "Fertig. Wir haben einen Bestätigungslink an {email} gesendet.",
    emptyBody:
      "Sobald eine neue Ausschreibung Ihren Filtern entspricht, erscheint sie hier.",
    loadingTitle: "Suche Ausschreibungen…",
    loadingBody: "Wir finden die besten Treffer nach Ihren Kriterien.",
    errorTitle: "Laden fehlgeschlagen",
    errorBody: "Versuchen Sie Pull-to-Refresh.",
  },
  matchDetail: {
    headerLabel: "Ausschreibung",
    deadlineLabel: "Abgabefrist",
    valueLabel: "Geschätzter Wert",
    valueFromDocs: "aus Unterlagen",
    valueFromDocsHint: "Der Auftraggeber hat den Wert in der Bekanntmachung nicht angegeben; wir haben ihn aus den Vergabeunterlagen gelesen.",
    publishedLabel: "Veröffentlicht",
    regionLabel: "Region",
    cpvLabel: "CPV",
    typeLabel: "Verfahrensart",
    filterLabel: "Filter",
    cta: "Im Portal öffnen →",
    notFoundTitle: "Ausschreibung nicht gefunden",
    notFoundBody:
      "Öffnen Sie die Liste und versuchen Sie es erneut — Pull-to-Refresh kann helfen.",
    back: "Zurück",
    title: "Ausschreibung",
    descLabel: "Beschreibung",
    documentsLabel: "Dokumente ({count})",
    docsOnPortal: "Die Anlagen stehen auf dem Portal des Auftraggebers zum Download bereit.",
    docsOnPortalLogin: "Die Anlagen stehen nach Anmeldung auf dem Portal des Auftraggebers zum Download bereit.",
    btnEmail: "Per E-Mail senden",
    btnOpenPortal: "Portal öffnen",
    icoLine: "USt-IdNr. {ico}",
    emailSentTitle: "Gesendet",
    emailSentBody: "Zusammenfassung an {email} gesendet.",
    errorTitle: "Fehler",
    emailFailed: "E-Mail konnte nicht gesendet werden.",
    reportInvalidBtn: "Ungültige Ausschreibung melden",
    reportInvalidConfirmTitle: "Diese Ausschreibung als ungültig melden?",
    reportInvalidConfirmBody: "Wir senden Feedback an das Team zur Überprüfung. Weitere Infos können Sie im Feedback-Tab hinzufügen.",
    reportInvalidDetailPlaceholder: "Beschreibe, was falsch ist (optional)…",
    reportInvalidConfirmYes: "Melden",
    reportInvalidConfirmNo: "Abbrechen",
    reportInvalidSent: "Meldung gesendet. Danke!",
    reportInvalidFailed: "Meldung fehlgeschlagen. Bitte später erneut versuchen.",
    btnAiAnalysis: "KI-Analyse",
    btnAiDocPrep: "KI-Unterlagen",
    aiSectionLabel: "KI-Werkzeuge",
    translateBtn: "🌐 Übersetzen",
    translateOriginal: "Original",
    translateTranslated: "Übersetzung",
    translateNote: "Maschinelle Übersetzung. Quelle: {portal}. Verbindlich ist allein der Originaltext des Auftraggebers.",
    translateFreeLeft: "Diesen Monat noch {count} kostenlose Übersetzungen",
    translatePriceHint: "Übersetzung für {price} vom KI-Guthaben",
    translateFailed: "Übersetzung fehlgeschlagen, bitte erneut versuchen.",
    translatePending: "Die Übersetzung wird vorbereitet und ist meist in wenigen Minuten fertig.",
    translateInsufficientTitle: "Guthaben nicht ausreichend",
    translateInsufficientBody: "Nicht genug KI-Guthaben für die Übersetzung. Laden Sie es auf veritra.io in den Einstellungen auf.",
  },
  aiAnalysis: {
    profileLabel: "Firma",
    profilePicked: "KI wählte Profil {label}: {reason}",
    switchPaidTitle: "Firma wechseln?",
    switchPaidBody: "Die Analyse läuft bereits — der Wechsel startet eine neue Analyse (vom Guthaben abgebucht, sofern keine kostenlose verfügbar ist).",
    switchBtn: "Wechseln",
    title: "KI-Analyse der Ausschreibung",
    errorTitle: "Fehler",
    balance: "Guthaben: {amount} {currency}",
    firstFree: "Erste Analyse kostenlos",
    profileRequiredTitle: "Analyse mit Firmenprofil?",
    profileRequiredBody: "Sie können die Analyse sofort starten. Mit einem Firmenprofil wird sie genauer — die KI erkennt, was Sie können und was Ihnen für die Ausschreibung fehlt.",
    profileRequiredCta: "Firmenprofil einrichten",
    profileRequiredWithout: "Ohne Profil starten",
    emptyHint: "Fragen Sie die KI nach Eignung, Risiken oder Anforderungen. Nach dem Chat erzeugen Sie eine PDF-Bewertung.",
    analyzing: "Analysiere die Ausschreibung…",
    progressDownloading: "Lade Ausschreibungsunterlagen herunter…",
    progressFetch: "Lade {name} herunter…",
    progressRead: "Lese {name}…",
    progressUnzip: "Entpacke Anhänge…",
    jumpToLatest: "Zum Ende springen",
    inputPlaceholder: "Nachricht schreiben…",
    send: "Senden",
    reportBtn: "PDF-Bewertung erstellen",
    insufficientTitle: "Nicht genug Guthaben",
    insufficientBody: "Laden Sie Ihr KI-Guthaben auf veritra.io auf und versuchen Sie es erneut.",
    streamFailedBody: "Die Analyse wurde unterbrochen. Bitte versuchen Sie es erneut.",
    aiUnavailableBody: "Der KI-Dienst ist vorübergehend nicht verfügbar. Bitte versuchen Sie es später erneut.",
    retry: "Erneut versuchen",
    errorReported: "Das Problem wurde automatisch gemeldet, wir arbeiten an einer Lösung.",
    pdfBtn: "PDF",
    pdfMenuTitle: "Analyse-PDF",
    pdfEmailOption: "Erstellen und per E-Mail senden",
    pdfDownloadOption: "Erstellen und herunterladen",
    pdfEmailSentTitle: "Gesendet",
    pdfEmailSentBody: "Wir haben das PDF an {email} gesendet.",
    topUpWeb: "Guthaben auf veritra.io aufladen",
  },
  errorScreen: {
    title: "Etwas ist schiefgelaufen",
    body: "Daten konnten nicht geladen werden. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
    retry: "Erneut versuchen",
  },
  docPrep: {
    profileLabel: "Firma",
    title: "KI-Unterlagenerstellung",
    errorTitle: "Fehler",
    identityRequiredTitle: "Firmenidentität nötig",
    identityRequiredBody: "Die Unterlagenerstellung erfordert Ihre Firmenidentität (IČO, ARES, Bank, Kontakt, Unterzeichner). Richten Sie sie in den Einstellungen ein.",
    identityRequiredCta: "Firmenidentität einrichten",
    noDocs: "Diese Ausschreibung hat keine Dokumente zur Verarbeitung.",
    analyzeBtn: "Unterlagen analysieren",
    analyzeHint: "Die KI liest die Vergabeunterlagen und schlägt vor, welche Dokumente erforderlich sind und welche sie erzeugen kann.",
    analyzing: "Analysiere…",
    balance: "Guthaben: {amount} {currency}",
    firstFree: "Erste Erstellung kostenlos",
    deadline: "Frist",
    submission: "Einreichung",
    signature: "Unterschrift",
    vat: "USt.",
    docsLabel: "Erforderliche Dokumente",
    classGenerate: "Wir erstellen",
    classFill: "Wir füllen Vorlage",
    classUpload: "Sie liefern",
    classExtra: "Zusätzlich nötig",
    warnings: "Hinweise",
    qualificationLabel: "Eignung",
    qualGcp: "Erklärung erzeugen",
    qualOwn: "Eigene liefern",
    priceLabel: "Angebotspreis (netto)",
    priceAmount: "Betrag eingeben",
    pricePlaceholder: "Frei lassen",
    priceInputPlaceholder: "Preis netto",
    generateBtn: "Dokumente erzeugen",
    generating: "Erzeuge…",
    filesLabel: "Erzeugte Dateien",
    pending: "Wird vorbereitet",
    download: "Herunterladen",
    uploadOnWeb: "Dieses Dokument liefern Sie auf veritra.io.",
    insufficientTitle: "Nicht genug Guthaben",
    insufficientBody: "Laden Sie Ihr KI-Guthaben auf veritra.io auf und versuchen Sie es erneut.",
    topUpWeb: "Guthaben auf veritra.io aufladen",
  },
  aiShare: {
    btnOpen: "In KI-Assistent öffnen",
    sheetTitle: "Ausschreibung in KI öffnen",
    sheetHint: "Der gewählte Assistent erhält einen Link zu den Unterlagen (Daten, Dokumente, Firmenprofil) und analysiert sie sofort.",
    includeProfile: "Firmenprofil beilegen",
    preparing: "Unterlagen werden vorbereitet…",
    preparingDocs: "Anhänge werden geladen {cached}/{total}…",
    opening: "{name} wird geöffnet…",
    copiedHint: "Der Prompt liegt auch in der Zwischenablage — fügen Sie ihn ein, falls er nicht vorausgefüllt wird.",
    copyPrompt: "Nur Prompt kopieren",
    copied: "In die Zwischenablage kopiert",
    noPrefill: "{name} kann den Prompt nicht aus dem Link übernehmen. Er liegt in der Zwischenablage — fügen Sie ihn in den Chat ein.",
    errorTitle: "Unterlagen konnten nicht vorbereitet werden",
    cancel: "Abbrechen",
    settingsRow: "KI-Assistenten",
    settingsRowHint: "ChatGPT, Claude, Gemini… und MCP-Konnektor",
    screenTitle: "KI-Assistenten",
    defaultProvider: "Standard-Assistent",
    defaultProviderHint: "Wird direkt beim Tippen auf „In KI-Assistent öffnen“ verwendet. Ohne Standard erscheint immer die Auswahl.",
    askEveryTime: "Immer fragen",
    includeProfileHint: "Ihr Firmenprofil wird den Unterlagen beigelegt, damit die KI die Eignung beurteilen kann. Der Link ist durch einen Zufallscode geschützt und 7 Tage gültig.",
    promptTitle: "Eigener Prompt",
    promptHint: "Text der ersten Nachricht an den Assistenten. {url} wird durch den Link ersetzt. Leer = Standardanalyse (Wettbewerb, Produkt, Eignung).",
    promptPlaceholder: "Standard-Prompt behalten",
    save: "Speichern",
    saved: "Gespeichert",
    mcpTitle: "Konnektor für Claude und ChatGPT (MCP)",
    mcpHint: "Fügen Sie Veritra als Konnektor hinzu: in Claude Einstellungen → Konnektoren → Eigenen hinzufügen, in ChatGPT Einstellungen → Konnektoren → Erstellen. Adresse unten einfügen und mit Ihrem Veritra-Konto anmelden. Der Assistent kann dann Ihre Treffer durchsuchen und Dokumente lesen.",
    mcpCopy: "Adresse kopieren",
    linksTitle: "Ausgestellte Links",
    linksHint: "Jeder Link führt zu den Unterlagen einer Ausschreibung. Widerrufen Sie ihn, wenn er nicht mehr zugänglich sein soll.",
    linksEmpty: "Noch keine Links.",
    linkActive: "gültig bis {date}",
    linkRevoked: "widerrufen",
    linkExpired: "abgelaufen",
    linkOpens: "{count}× geöffnet",
    revoke: "Widerrufen",
    revokeConfirm: "Link widerrufen? Der Assistent kann die Unterlagen dann nicht mehr öffnen.",
    loadFailed: "Einstellungen konnten nicht geladen werden.",
  },
  companyProfiles: {
    menuLabel: "Firmenprofile",
    menuHint: "Mehrere Firmen in einem Konto",
    screenTitle: "Firmenprofile",
    addBtn: "Firma hinzufügen",
    addNote: "Jedes Profil ist eine eigene Firma mit eigenem KI-Profil und Angebotsidentität. KI-Erstellung eines weiteren Profils wird vom Guthaben abgebucht.",
    labelPlaceholder: "Firmenname",
    icoPlaceholder: "Firmen-ID",
    createBtn: "Erstellen",
    defaultBadge: "Standard",
    setDefault: "Als Standard festlegen",
    rename: "Umbenennen",
    renameTitle: "Neuer Profilname",
    deleteBtn: "Löschen",
    deleteConfirmTitle: "Profil löschen?",
    deleteConfirmBody: "Der Analyseverlauf bleibt erhalten.",
    cancelBtn: "Abbrechen",
    lastProfileError: "Das letzte Profil kann nicht gelöscht werden.",
    limitError: "Maximale Anzahl von Profilen erreicht.",
    profileRow: "Firmenprofil (KI)",
    identityRow: "Angebotsidentität",
    identityMissing: "Identität fehlt",
  },
  companyProfile: {
    menuLabel: "Firmenprofil (KI)",
    menuHint: "Grundlage für KI-Ausschreibungsanalyse",
    screenTitle: "Firmenprofil",
    errorTitle: "Fehler",
    noIcoTitle: "Zuerst IČO",
    noIcoBody: "Für das Firmenprofil zuerst die IČO in den Rechnungsdaten ausfüllen.",
    noIcoCta: "IČO ausfüllen",
    intro: "Das Firmenprofil (Beschreibung, Referenzen, Fokus) hilft der KI bei der Eignungsbewertung. Automatisch erzeugen und bei Bedarf bearbeiten.",
    generateBtn: "Profil erzeugen",
    regenerate: "Profil neu erzeugen",
    generating: "Erzeuge…",
    scanProgress: "Durchsuche das Vertragsregister — {months} Monate · {found} Verträge gefunden",
    analyzing: "Analysiere Verträge und öffentliche Quellen, erstelle das Profil…",
    generateHint: "Die KI erstellt das Profil aus IČO und öffentlichen Quellen. Sie können es danach bearbeiten.",
    mdLabel: "Firmenprofil",
    mdPlaceholder: "Firmenbeschreibung, Bereiche, Referenzen…",
    saveBtn: "Profil speichern",
    savedTitle: "Gespeichert",
    savedBody: "Firmenprofil gespeichert.",
    advancedWeb: "Erweitert (Chat, Recherche) auf veritra.io",
  },
  bidIdentity: {
    menuLabel: "Angebotsidentität",
    menuHint: "Daten für Deckblatt & Unterlagen",
    screenTitle: "Firmenidentität",
    errorTitle: "Fehler",
    savedTitle: "Gespeichert",
    savedBody: "Firmenidentität gespeichert.",
    noIcoTitle: "Zuerst IČO",
    noIcoBody: "Für die Firmenidentität zuerst die IČO in den Rechnungsdaten ausfüllen.",
    noIcoCta: "IČO ausfüllen",
    complete: "Vollständig",
    incomplete: "Unvollständig",
    aresBtn: "Aus ARES laden",
    aresHint: "Füllt Name, Adresse, USt-ID, Geschäftsführer, Vertretungsregel und — sofern öffentlich verfügbar — Bankkonto (USt-Register) und Datenbox-ID aus.",
    bankLabel: "Bankkonto",
    dataBoxLabel: "Datenbox",
    contactLabel: "Kontaktperson",
    contactName: "Name",
    contactEmail: "E-Mail",
    contactPhone: "Telefon",
    signatoryLabel: "Unterzeichner",
    signatoryName: "Name",
    signatoryFunction: "Funktion",
    signatoryEmpty: "Aus ARES laden oder Personen manuell hinzufügen.",
    signatoryPerson: "Person",
    addSignatory: "Person hinzufügen",
    remove: "Entfernen",
    modeSole: "Allein",
    modeJoint: "Gemeinsam",
    saveBtn: "Identität speichern",
  },
  settings: {
    title: "Einstellungen",
    signedInAs: "Angemeldet als",
    tenderTitles: "Titel der Ausschreibungen",
    tenderTitlesTranslated: "Übersetzung wird angezeigt (tippen für Original)",
    tenderTitlesOriginal: "Original wird angezeigt (tippen für Übersetzung)",
    sectionAccount: "Konto",
    sectionAccountHint: "Abmelden, Datenexport, Konto löschen",
    accountEmail: "E-Mail",
    accountName: "Name",
    profileBillingEmailLabel: "Rechnungs-E-Mail",
    profileBillingEmailHint: "Wenn sie sich von der Anmelde-E-Mail unterscheidet, senden wir Belege an beide.",
    signOut: "Abmelden",
    back: "Zurück",
    searchPlaceholder: "Suchen…",
    signOutConfirmTitle: "Abmelden",
    signOutConfirmBody: "Möchten Sie sich wirklich abmelden?",
    cancel: "Abbrechen",
    confirm: "Abmelden",
    profileTitle: "Profil",
    accountTitle: "Konto",
    appearancePillSystem: "AUTO",
    appearancePillLight: "HELL",
    appearancePillDark: "DUNKEL",
    appearanceTitle: "Aussehen",
    appearanceSystem: "System",
    appearanceLight: "Hell",
    appearanceDark: "Dunkel",
    sectionNotifications: "Benachrichtigungen",
    sectionNotificationsHint: "Push, E-Mail-Übersicht, Marketing",
    sectionSecurity: "Sicherheit",
    sectionSecurityHint: "Passwort ändern",
    sectionBilling: "Abonnement",
    sectionBillingHint: "Tarif, Abrechnung, Abonnement",
    sectionCountries: "Abonnement",
    sectionCountriesHint: "Abonnement und Länder verwalten",
    countriesTitle: "Abonnement",
    sectionFeedback: "Feedback",
    sectionFeedbackHint: "Fehler melden, Verbesserungsvorschlag, fehlende Ausschreibung",
    sectionWhatsapp: "WhatsApp",
    sectionWhatsappHint: "Schreiben Sie uns direkt auf WhatsApp",
    exportTitle: "Meine Daten per E-Mail senden",
    exportSubtitle: "Wir senden einen JSON-Snapshot Ihres Kontos (DSGVO Art. 15/20) als Anhang an Ihre E-Mail.",
    exportButton: "Daten-E-Mail senden",
    exporting: "Sende…",
    exportError: "Senden des Exports fehlgeschlagen.",
    exportSentMessage: "Export-E-Mail wurde an {email} gesendet.",
    deactivateTitle: "Konto deaktivieren",
    deactivateSubtitle: "Anmeldung wird blockiert, Daten bleiben erhalten. Reaktivierung über Link in der E-Mail möglich.",
    deactivateButton: "Konto deaktivieren",
    deleteTitle: "Konto löschen",
    deleteSubtitle: "Persönliche Daten werden dauerhaft entfernt. Buchhaltungsdaten (Rechnungen) bleiben gesetzlich erhalten.",
    deleteButton: "Konto löschen",
    cancelTitleDeactivate: "Deaktivierung bestätigen",
    cancelTitleDelete: "Löschung bestätigen",
    cancelWarnAccessLost: "Sie verlieren den Zugang zur App und zum Web.",
    cancelWarnSubRunsToEnd: "Aktives Abonnement läuft bis zum Ende der bezahlten Periode.",
    cancelWarnNoRefund: "Keine Erstattung.",
    cancelWarnDataDeleted: "Persönliche Daten werden anonymisiert und gelöscht.",
    cancelWarnAccountingKept: "Buchhaltungsdaten (Rechnungen) bleiben gesetzlich erhalten.",
    cancelWarnDataKept: "Ihre Daten bleiben für eine eventuelle Reaktivierung gespeichert.",
    cancelIntentDeactivate: "Ich verstehe und möchte mein Konto deaktivieren.",
    cancelIntentDelete: "Ich verstehe und möchte mein Konto dauerhaft löschen.",
    cancelSendCode: "Bestätigungscode senden",
    cancelSending: "Senden…",
    cancelEmailSent: "E-Mail gesendet",
    cancelEmailSentBody: "Wir haben einen 8-stelligen Code an {email} gesendet. 30 Minuten gültig.",
    cancelCodeLabel: "Bestätigungscode",
    cancelCodePlaceholder: "XXXX-XXXX",
    cancelConfirm: "Bestätigen",
    cancelConfirming: "Bestätige…",
    cancelResend: "Erneut senden",
    cancelDoneDeactivate: "Konto deaktiviert. Sie werden abgemeldet…",
    cancelDoneDelete: "Konto gelöscht. Sie werden abgemeldet…",
    cancelErrorGeneric: "Etwas ist schiefgelaufen. Bitte erneut versuchen.",
    billingTitle: "Abonnement",
    billingPlanLabel: "Tarif",
    billingStateLabel: "Status",
    billingCycleLabel: "Zyklus",
    billingTrialEndsLabel: "Testphase endet",
    billingPaidUntilLabel: "Bezahlt bis",
    billingPlanFree: "Free",
    billingPlanPaid: "Bezahlter Tarif",
    billingStateTrial: "Testphase",
    billingStateActive: "Aktiv",
    billingStatePastDue: "Überfällig",
    billingStateSuspended: "Ausgesetzt",
    billingStateCanceled: "Gekündigt",
    billingCycleMonthly: "Monatlich",
    billingCycleYearly: "Jährlich",
    billingCancelNotice: "Das Abonnement endet zum Ende der aktuellen Periode.",
    billingManageOnWeb: "Im Web verwalten",
    billingManageOnWebHint: "Tarif-Upgrades, Zahlungsänderungen und Rechnungen sind derzeit nur im Web-Dashboard verfügbar.",
    billingUpgradeCta: "Tarif upgraden",
    billingNotSet: "Nicht festgelegt",
    billingProfileSection: "Rechnungsdaten",
    billingProfileCompany: "Firma",
    billingProfileManualToggle: "Manuell eingeben",
    billingProfileName: "Firmenname",
    billingProfileIco: "Steuernummer",
    billingProfileDic: "USt-IdNr.",
    billingProfileAddress: "Adresse",
    billingProfileEmail: "E-Mail für Rechnungen",
    billingModeSection: "Zahlungsmethode",
    billingModeCard: "Karte",
    billingModeInvoice: "Rechnung",
    billingCycleSection: "Abrechnungszyklus",
    billingCardSection: "Zahlungskarte",
    billingCardConnect: "Karte verknüpfen",
    billingCardConnecting: "Checkout wird geöffnet…",
    billingCardDisconnect: "Karte trennen",
    billingCardExp: "Gültig bis {month}/{year}",
    billingProformaSection: "Vorausrechnung",
    billingProformaGenerate: "Vorauszahlung",
    billingProformaGenerating: "Wird ausgestellt…",
    billingProformaRegenerate: "Vorauszahlung erneuern",
    billingProformaDelete: "Stornieren",
    billingProformaActive: "Aktive Vorausrechnung: {number} ({amount})",
    billingProformaConfirmDelete: "Aktuelle Vorausrechnung wirklich stornieren?",
    billingProformaConfirmRegenerate: "Wir stornieren die aktuelle Vorausrechnung und stellen eine neue aus. Fortfahren?",
    billingInvoicesSection: "Rechnungen",
    billingInvoicesEmpty: "Noch keine Rechnungen.",
    billingInvoicesOpenPdf: "PDF öffnen",
    billingInvoicesOpening: "Wird geöffnet…",
    billingInvoicesKindProforma: "Vorausrechnung",
    billingInvoicesKindTax: "Steuerbeleg",
    billingInvoicesConfirmDelete: "Vorausrechnung {number} stornieren?",
    billingInvoicesDeleting: "Storniere…",
    billingServicesSection: "Aktive Dienste",
    billingAddCountry: "Weiteres Land hinzufügen",
    billingServicesEmpty: "Keine aktiven Dienste.",
    billingServiceCancel: "Automatische Verlängerung beenden",
    billingServiceReactivate: "Aktivieren",
    billingServiceCanceled: "Auto-Verlängerung aus",
    billingServicePriceMonthly: "{price} / Monat zzgl. MwSt.",
    billingServicePriceYearly: "{price} / Jahr zzgl. MwSt.",
    billingServiceDeactivate: "Deaktivieren",
    billingServiceDeactivateConfirmTitle: "Dienst deaktivieren?",
    billingServiceDeactivateConfirmBody: "Sie verlieren sofort den Zugriff auf Ausschreibungen und Benachrichtigungen. Wenn Ihre Testphase oder bezahlte Periode noch läuft, können Sie jederzeit reaktivieren.",
    billingServiceDeactivateCancel: "Abbrechen",
    billingServiceDeactivateConfirm: "Deaktivieren",
    billingServiceTrialEnds: "Testphase bis {date}",
    billingServicePaidUntil: "Bezahlt bis {date}",
    billingCheckoutOpening: "Sicherer Stripe-Checkout wird geöffnet…",
    billingCheckoutFailed: "Checkout konnte nicht geöffnet werden.",
    billingDeepLinkSuccess: "Zahlung abgeschlossen. Aktualisiere…",
    billingDeepLinkCancel: "Zahlung abgebrochen.",
    billingSavingProfile: "Speichere…",
    billingProfileSavedToast: "Rechnungsdaten gespeichert.",
    billingSaveFailed: "Speichern fehlgeschlagen.",
    serviceLeads: "Öffentliche Ausschreibungen",
    servicePricing: "Pricing API",
    serviceProcurement: "Procurement",
    serviceManagement: "Management API",
    securityTitle: "Sicherheit",
    passwordTitleChange: "Passwort ändern",
    passwordTitleSet: "Passwort festlegen",
    passwordSubtitleSet: "Dieses Konto hat noch kein Passwort (Sie melden sich über OAuth an). Mit einem Passwort können Sie sich auch per E-Mail anmelden.",
    currentPasswordLabel: "Aktuelles Passwort",
    newPasswordLabel: "Neues Passwort (min. 8 Zeichen)",
    newPasswordAgainLabel: "Neues Passwort erneut",
    passwordMinLengthError: "Passwort muss mindestens 8 Zeichen haben.",
    passwordMismatchError: "Passwörter stimmen nicht überein.",
    passwordSubmit: "Speichern",
    passwordSubmitting: "Speichere…",
    passwordSavedToast: "Passwort gespeichert.",
    revokeAllTitle: "Überall abmelden",
    revokeAllSubtitle: "Beendet sofort alle aktiven Sitzungen (Web und Mobile App, einschließlich dieses Geräts). Sie müssen sich neu anmelden.",
    revokeAllBtn: "Von allen Geräten abmelden",
    revokeAllConfirmTitle: "Überall abmelden?",
    revokeAllConfirmBody: "Dieses Gerät und alle anderen Sitzungen werden abgemeldet. Fortfahren?",
    revokeAllSuccess: "Alle Sitzungen beendet.",
    notificationsTitle: "Benachrichtigungen",
    pushTitle: "Push-Benachrichtigungen",
    pushLabel: "Push-Benachrichtigungen in der App",
    pushDesc: "Hauptschalter für Benachrichtigungen auf diesem Gerät.",
    pushLeadsLabel: "Neue Ausschreibungen",
    pushLeadsDesc: "Ausschreibungen aus Ihren Filtern und aus der KI-Auswahl.",
    pushPublishLabel: "Anfragen",
    pushPublishDesc: "Ein Angebot ist eingegangen, eine Frage wurde beantwortet, Ergebnis des Wettbewerbs.",
    pushPermissionDenied: "Push-Benachrichtigungen sind in den iOS-Einstellungen deaktiviert. Aktivieren Sie sie in Einstellungen → Veritra.",
    pushNotSupported: "Push-Benachrichtigungen sind im Simulator nicht verfügbar.",
    pushNeedBuild: "Push-Benachrichtigungen funktionieren nur in der vollständigen App-Version (App Store). In Expo Go nicht verfügbar.",
    pushFailed: "Push-Benachrichtigungen konnten nicht aktiviert werden: {reason}. Bitte erneut versuchen.",
    pushChannelName: "Neue Ausschreibungen",
    pushChannelDesc: "Benachrichtigungen zu Ausschreibungen, die Ihren Filtern entsprechen.",
    emailTitle: "E-Mail",
    digestLabel: "Tägliche Ausschreibungsübersicht",
    digestDesc: "Jeden Tag senden wir Ihnen alle neuen Ausschreibungen, die Ihren Filtern entsprechen.",
    educationalLabel: "Tipps und Anleitungen",
    educationalDesc: "Tipps zur effektiven Nutzung von Veritra und Produkt-Updates.",
    marketingLabel: "Neuigkeiten und Angebote",
    marketingDesc: "Gelegentliche Produktneuigkeiten und Sonderangebote.",
    marketingPayingNote: "Marketing-E-Mails sind bei zahlenden Konten automatisch deaktiviert.",
    loadFailed: "Einstellungen konnten nicht geladen werden.",
    saveFailed: "Speichern fehlgeschlagen.",
    saved: "Gespeichert",
  },
  feedback: {
    title: "Feedback",
    subtitle: "Sagen Sie uns, was nicht funktioniert oder was Ihnen fehlt.",
    typeLabel: "Typ",
    kindBug: "Fehler melden",
    kindImprovement: "Verbesserungsvorschlag",
    kindOther: "Sonstiges",
    kindMissingTender: "Fehlende Ausschreibung",
    missingTenderReward: "Melden Sie uns eine Ausschreibung, die wir noch nicht haben. Nach Überprüfung schreiben wir Ihnen einen Monat Abo gratis gut.",
    descriptionLabel: "Beschreibung",
    placeholderBug: "Beschreiben Sie bitte den Fehler. Was haben Sie getan, was ist passiert und was haben Sie erwartet?",
    placeholderImprovement: "Was möchten Sie in der App verbessert sehen? Was fehlt oder könnte anders funktionieren?",
    placeholderMissingTender: "Fügen Sie die URL der Ausschreibung oder den Namen des Auftraggebers ein und wo Sie sie gefunden haben. Nach Überprüfung schreiben wir einen Monat gratis gut.",
    placeholderOther: "Ihre Nachricht…",
    counter: "{current}/5000",
    submit: "Senden",
    submitting: "Sende…",
    minLengthError: "Nachricht ist zu kurz.",
    monthlyCapError: "Sie haben diesen Monat bereits 1 fehlende Ausschreibung gemeldet. Versuchen Sie es ab dem 1. des nächsten Monats erneut.",
    networkError: "Netzwerkfehler. Bitte erneut versuchen.",
    defaultError: "Senden fehlgeschlagen. Bitte erneut versuchen.",
    thanksTitle: "Danke!",
    thanksBody: "Ihre Nachricht ist angekommen. Wir schauen uns das bald an.",
    thanksAgain: "Weitere senden",
    attachmentsAdd: "+ Screenshot hinzufügen ({current}/{max})",
    attachmentsTooBig: "Anhang überschreitet 5 MB.",
    docPreviewTitle: "Anhang",
    docPreviewImageFailed: "Bild konnte nicht geladen werden.",
    docPreviewMissingUrl: "Dokument-URL fehlt.",
    docPreviewErrorTitle: "Anzeige fehlgeschlagen",
    docPreviewOpenOriginal: "Originaldatei öffnen",
    docPreviewPreparing: "Dokument wird heruntergeladen… Größere Anhänge können einen Moment dauern.",
    docPreviewTimeout: "Das Dokument konnte nicht vorbereitet werden. Bitte versuchen Sie es gleich erneut.",
    docZipLoading: "Archiv wird entpackt…",
    docZipEmpty: "Das Archiv enthält keine Dateien.",
  },
  filters: {
    chipRegion: "Region",
    chipRegionsN: "Regionen ({count})",
    chipPrice: "Preis",
    chipPriceFrom: "ab {value} EUR",
    chipPriceTo: "bis {value} EUR",
    currencyFilter: "EUR",
    includeUnknownValue: "Auch Ausschreibungen ohne Wert einbeziehen",
    chipDeadline: "Frist",
    chipDeadlineFrom: "ab {date}",
    chipDeadlineTo: "bis {date}",
    chipCategory: "Kategorie",
    chipCategoryN: "Kategorien ({count})",
    chipCpv: "CPV",
    chipCpvN: "CPV ({count})",
    chipZadavatel: "Auftraggeber",
    chipZadavatelN: "Auftraggeber ({count})",
    chipSave: "＋ Speichern",
    sortTitle: "Sortierung",
    sortNewest: "Neueste",
    sortDeadline: "Nächste Frist",
    sortValue: "Höchster Wert",
    deadlineTitle: "Abgabefrist",
    deadlineFromLabel: "Von",
    deadlineToLabel: "Bis",
    deadlineSelectRange: "Datumsbereich wählen",
    deadlineSelectEnd: "Von {date} (Ende wählen)",
    deadlineSelectStart: "Bis {date}",
    deadlineSelected: "{from} – {to}",
    categoryTitle: "Kategorien",
    zadavatelTitle: "Auftraggeber wählen",
    cpvTitle: "CPV-Codes",
    cpvSearchPlaceholder: "Suchen (Code oder Name)…",
    cpvAll: "Alle",
    cpvLevelOddil: "Abteilung",
    cpvLevelSkupina: "Gruppe",
    cpvLevelTrida: "Klasse",
    cpvLevelKategorie: "Kategorie",
    cpvLevelPodkategorie: "Unterkategorie",
    cpvNoResults: "Nichts gefunden",
    cpvEmpty: "Keine Unterkategorien",
    saveTitle: "Als Filter speichern",
    saveNamePlaceholder: "Filtername (z. B. Bauten Prag)",
    saveSummaryRegions: "Regionen",
    saveSummaryValue: "Wert",
    saveSummaryCategory: "Kategorien",
    saveSummaryCpv: "CPV",
    saveWarnDeadlineLost: "⚠ Abgabefrist wird nicht gespeichert — nur für temporäre Filter.",
    saveErrName: "Filtername eingeben (mindestens 2 Zeichen).",
    saveErrFailed: "Speichern fehlgeschlagen.",
    saveCancel: "Abbrechen",
    saveSubmit: "Speichern",
    paywallTitle: "Dienst Öffentliche Ausschreibungen aktivieren",
    paywallInactiveTitle: "Abonnement",
    paywallReactivateBody: "Ihre Testphase ist gültig bis {date}. Mit einem Tipp wiederherstellen.",
    paywallReactivateBtn: "Dienst reaktivieren",
    paywallExpiredTrial: "Ihre Testphase ist beendet. Wir haben Ihnen eine Anleitung per E-Mail geschickt — bitte prüfen Sie Ihren Posteingang.",
    paywallSuspended: "Ihr Zugang ist pausiert. Wir haben Ihnen eine Anleitung per E-Mail geschickt — bitte prüfen Sie Ihren Posteingang.",
    paywallCanceled: "Wir haben Ihnen eine Anleitung zur Wiederherstellung per E-Mail geschickt — bitte prüfen Sie Ihren Posteingang.",
    paywallNoSubscription: "Ein aktives Abonnement ist erforderlich. Wir haben Ihnen eine Anleitung per E-Mail geschickt.",
    paywallGoToBillingBtn: "Abonnement aktivieren",
    paywallRecheckBtn: "Erneut prüfen",
    paywallActivateFailed: "Aktivierung fehlgeschlagen.",
    paywallReactivateFailed: "Reaktivierung fehlgeschlagen.",
    paywallFineprint: "Sie können Ihr Abonnement jederzeit in Einstellungen → Abonnement verwalten.",
    paywallStatusError: "Dienststatus konnte nicht geladen werden.",
  },
  oauth: {
    divider: "oder",
    apple: "Mit Apple fortfahren",
    google: "Mit Google fortfahren",
    github: "Mit GitHub fortfahren",
    consentPre: "Mit dem Fortfahren stimmen Sie den",
    consentVopLink: "AGB",
    consentAnd: "und der",
    consentGdprLink: "Datenschutzerklärung zu",
  },
  purchase: {
    partnerManagedTitle: "Ihr Abonnement verwaltet Ihr Anbieter",
    partnerManagedBody: "Die Länder dieses Kontos legt das Unternehmen fest, über das Sie den Zugang erhalten haben. Bitte wenden Sie sich für weitere Länder an dieses Unternehmen — hier müssen Sie nichts aktivieren oder kaufen.",
    title: "{country} abonnieren",
    subtitle: "Zeitraum wählen. Zahlung über App Store.",
    monthlyOpt: "Monatlich — {price}",
    yearlyOpt: "Jährlich — {price}",
    cancel: "Abbrechen",
    success: "{country} aktiviert ✓",
    failed: "Kauf fehlgeschlagen, bitte erneut versuchen.",
    unavailable: "Produkt derzeit nicht verfügbar.",
    restore: "Käufe wiederherstellen",
    restoreDone: "Käufe wiederhergestellt",
    manage: "Abo verwalten",
    valueLine: "Ausschreibungs-Benachrichtigungen für {country} — sofort nach Veröffentlichung.",
    monthly: "Monatlich",
    yearly: "Jährlich",
    autoRenew: "Das Abo verlängert sich automatisch, bis es gekündigt wird. Verwaltung und Kündigung in den App-Store-Einstellungen.",
    webAlsoPossible: "Sie können auch im Web auf veritra.io unter Einstellungen → Zahlungen bezahlen und erhalten dort einen Mengenrabatt für weitere Länder.",
    terms: "Nutzungsbedingungen (EULA)",
    privacy: "Datenschutz",
  },
  onboardingFilter: {
    step_firma: "Firma",
    step_obory: "Branchen",
    step_uzemi: "Gebiet",
    step_velikost: "Größe",
    step_shrnuti: "Übersicht",
    title_firma: "Ihre Firma",
    title_obory: "Was liefern Sie?",
    title_uzemi: "Wo möchten Sie Aufträge?",
    title_velikost: "Wie groß sind die Aufträge?",
    title_shrnuti: "Ihr Ausschreibungsalarm",
    intro_firma: "Anhand Ihrer Firmennummer haben wir nachgeschlagen, was wir über Ihre Firma wissen. Damit füllen wir den Filter vor – Sie bestätigen nur.",
    intro_obory: "Wir haben Branchen anhand Ihrer bisherigen Aufträge und Tätigkeit vorausgewählt. Entfernen Sie, was Sie nicht möchten, oder fügen Sie weitere hinzu.",
    intro_uzemi: "Klicken Sie auf die Regionen, in denen Sie Aufträge möchten. Ohne Auswahl überwachen wir das ganze Land.",
    intro_velikost: "Wählen Sie die Auftragswerte, die Sie interessieren. Ausschreibungen ohne Wertangabe sehen Sie immer.",
    intro_shrnuti: "So wird Ihr Alarm aussehen. Alles lässt sich später in der App ändern.",
    stepsLabel: "Schritte des Assistenten",
    lookupFailed: "Die Suche hat nicht geklappt. Fahren Sie fort – den Filter stellen Sie manuell ein.",
    saveFailed: "Der Filter konnte nicht gespeichert werden. Bitte versuchen Sie es erneut.",
    profileIncomplete: "Bitte ergänzen Sie Ihre Firmendaten, um die Testphase zu starten.",
    trialFailed: "Die Testphase konnte nicht gestartet werden. Bitte versuchen Sie es erneut.",
    bandUpTo: "bis {value}",
    bandFrom: "über {value}",
    reasonTenders: "laut {n} Ihrer Aufträge",
    reasonTendersNoCount: "laut Ihren Aufträgen",
    reasonContracts: "laut Ihren Verträgen im Vertragsregister",
    reasonRegister: "laut eingetragenem Unternehmensgegenstand",
    reasonWeb: "laut Ihrer Website",
    reasonDescription: "laut Ihrer Beschreibung",
    reasonEntryTender: "laut der Ausschreibung, über die Sie gekommen sind",
    industryRequired: "Wählen Sie mindestens eine Branche, sonst können wir nichts für Sie beobachten.",
    noIndustries: "Noch keine",
    wholeCountry: "Ganzes Land",
    anySize: "Jede Größe",
    allIndustries: "Alle Branchen",
    lookingUp: "Wir suchen Ihre Firma in Registern und Auftragsdaten…",
    lookingUpShort: "Suche…",
    companyId: "Firmennummer {ico}",
    foundHistory: "Wir haben {tenders} Ausschreibungen und {contracts} Verträge Ihrer Firma gefunden.",
    foundWeb: "Branchen geschätzt anhand der Website {domain}.",
    foundNoHistory: "Aufträge Ihrer Firma haben wir noch nicht gefunden – eine kurze Beschreibung Ihrer Tätigkeit hilft.",
    noCompany: "Ohne Firmennummer wissen wir nicht, was Sie tun. Beschreiben Sie es bitte in wenigen Worten.",
    editCompany: "Firmendaten bearbeiten",
    describe: "Womit beschäftigt sich Ihre Firma?",
    describeOptional: "Möchten Sie etwas ergänzen? (optional)",
    describePlaceholder: "Z. B. wir bauen und reparieren Dächer, Spenglerarbeiten, Bayern",
    suggest: "Branchen vorschlagen",
    suggestedIndustries: "Vorgeschlagene Branchen",
    noSuggestedIndustries: "Branchen konnten wir noch nicht schätzen – wählen Sie sie aus der Liste.",
    showAllIndustries: "Weitere Branchen wählen",
    hideAllIndustries: "Branchenliste ausblenden",
    mapHint: "Farbig sind Regionen, in denen Sie bereits Aufträge haben; der Punkt markiert den Firmensitz.",
    regionsLabel: "Regionen",
    regionsHint: "Ohne Auswahl überwachen wir das ganze Land.",
    band_s: "Klein",
    band_m: "Mittel",
    band_l: "Groß",
    band_xl: "Sehr groß",
    sizeSelected: "Ausgewählt: {sizes}.",
    sizeAny: "Wir überwachen Ausschreibungen jeder Größe.",
    sizeFromHistory: "Vorausgewählt anhand der Werte Ihrer bisherigen Aufträge.",
    summaryIndustries: "Branchen",
    summaryRegion: "Gebiet",
    summarySize: "Größe",
    edit: "Bearbeiten",
    previewLoading: "Ausschreibungen werden gezählt…",
    previewFailed: "Die Vorschau konnte nicht geladen werden, der Filter funktioniert aber.",
    perWeek: "≈ {n} neue Ausschreibungen pro Woche",
    perWeekMore: "Mehr als {n} neue Ausschreibungen pro Woche",
    examples: "Beispiele aktueller Ausschreibungen:",
    deadline: "Frist {date}",
    noExamples: "In den letzten 4 Wochen passte nichts zu diesem Filter. Fügen Sie Branchen oder Regionen hinzu.",
    startTrial: "14 Tage kostenlos testen",
    saveFilter: "Filter speichern",
    saveAndPay: "Speichern und weiter zur Zahlung",
    starting: "Wird gestartet…",
    continue: "Weiter",
    back: "Zurück",
    skip: "Überspringen",
    noCompanyMobile: "Beschreiben Sie in wenigen Worten, was Sie tun – daraus schlagen wir Branchen vor.",
    selectedCount: "Ausgewählt: {n}",
  },
  onboardingCountries: {
    title: "Länder auswählen",
    subtitle: "Der Ausschreibungs-Monitor unterstützt 31 Länder. Wählen Sie, aus welchen Sie öffentliche Aufträge verfolgen möchten.",
    trialNote: "Wählen Sie die zu überwachenden Länder. Sie können die Auswahl jederzeit in den Einstellungen ändern.",
    icoLabel: "IČO / Firmen-ID (optional)",
    icoPlaceholder: "12345678",
    icoLoading: "Prüfe in ARES…",
    icoNotFound: "IČO in ARES nicht gefunden.",
    icoHelp: "Für eine Proforma-Rechnung ausfüllen (nur CZ).",
    currencyLabel: "Währung",
    cycleLabel: "Zyklus",
    cycleMonthly: "Monatlich",
    cycleYearly: "Jährlich −10 %",
    selectAll: "Alle auswählen",
    deselectAll: "Auswahl löschen",
    alreadyActive: "Aktiv",
    notAvailable: "Bald verfügbar",
    partialCoverage: "Teilweise Abdeckung",
    activeTendersCount: "{count} aktive Ausschreibungen",
    requestCountry: "Land anfragen",
    requestSubmitted: "✓ Anfrage gesendet, wir melden uns",
    subscribe: "Abonnieren",
    requestToggle: "Ihr Land fehlt? Anfragen zur Hinzufügung →",
    requestHelper: "Schreiben Sie uns das Land (gerne mit Notiz) — wir prüfen es.",
    requestPlaceholder: "z. B. Moldau, Albanien, Serbien…",
    requestSubmit: "Senden",
    requestCancel: "Abbrechen",
    requestSending: "Sende…",
    discountTier: "Mehrländer-Rabatt: {pct} %",
    summaryTitle: "Zusammenfassung",
    summarySubtotal: "Zwischensumme",
    summaryDiscount: "Rabatt {pct} %",
    summaryTotal: "Gesamt",
    summaryAfterTrial: "Nach Testphase",
    countriesCount: "{count} Länder",
    pricePerMonth: "{price}/Monat",
    pricePerYear: "{price}/Jahr",
    cta: "Weiter",
    ctaAddToTrial: "Weiter",
    ctaSkip: "Überspringen",
    activating: "Speichere…",
    activateFailed: "Speichern fehlgeschlagen. Bitte erneut versuchen.",
    addedNotice: "✓ Länder hinzugefügt. Ausschreibungen erscheinen in Kürze.",
    payCard: "Mit Karte zahlen",
    payCardShort: "Mit Karte",
    payInvoice: "Per Proforma-Rechnung",
    pay: "Bezahlen",
    payChoiceTitle: "Wie möchten Sie zahlen?",
    payConfirmTitle: "Länder hinzufügen",
    payConfirmBody: "Länder {countries}: {amount} werden von Ihrer gespeicherten Karte abgebucht.",
    payCancel: "Abbrechen",
    paidNotice: "✓ Länder bezahlt und aktiviert.",
    invoiceNotice: "Die Proforma-Rechnung wurde ausgestellt. Sie finden sie in den Einstellungen unter Zahlungen.",
    payFailed: "Die Zahlung konnte nicht gestartet werden. Bitte versuchen Sie es erneut.",
    addSelected: "Hinzufügen",
    remove: "Entfernen",
    reactivate: "Wiederherstellen",
    removeTitle: "Land entfernen",
    removeBody: "{country} bleibt bis {date} überwacht, danach endet es. Im nächsten Zeitraum wird es nicht berechnet.",
    removeBodyNoDate: "{country} wird aus der Überwachung entfernt. Im nächsten Zeitraum wird es nicht berechnet.",
    removeConfirm: "Entfernen",
    removeUntil: "Überwacht bis {date}, dann Ende",
    removeScheduled: "Kündigung geplant",
    removedNotice: "✓ {country} endet zum Periodenende und wird nicht weiter berechnet.",
    perMonth: "/Monat",
    perYear: "/Jahr",
    footerNote: "Sie können die Auswahl jederzeit in den Einstellungen ändern.",
    backToSettings: "Zurück zu Einstellungen",
    back: "Zurück",
    unsavedTitle: "Ungespeicherte Auswahl",
    unsavedBody: "Sie haben neue Länder ausgewählt, die noch nicht gespeichert wurden. Trotzdem zurück?",
    unsavedStay: "Bleiben",
    unsavedDiscard: "Verwerfen und zurück",
  },
  companyLookup: {
    label: "Rechnungsdaten (Firma)",
    countryLabel: "Land auswählen",
    other: "Anderes Land",
    manualToggle: "Manuell eingeben",
    useLookup: "Suchen",
    searchPlaceholder: "Firmenname oder ID",
    vatPlaceholder: "USt-IdNr. zum Prüfen",
    viesVerified: "USt-IdNr. geprüft — Name und Adresse ausfüllen.",
    viesHint: "USt-IdNr. über VIES prüfen oder manuell eingeben.",
    idPlaceholder: "Firmen-ID / USt-IdNr.",
    taxIdPlaceholder: "Firmen-ID / Steuernummer",
    verify: "Prüfen",
    notFound: "Firma nicht gefunden — bitte unten manuell ausfüllen.",
    namePlaceholder: "Firmenname",
    addressPlaceholder: "Sitzadresse",
  },
  onboardingProfile: {
    title: "Profil vervollständigen",
    subtitle: "Geben Sie grundlegende Kontaktdaten an. Sie können sie jederzeit in den Einstellungen ändern.",
    nameLabel: "Vor- und Nachname",
    namePlaceholder: "Max Mustermann",
    emailLabel: "E-Mail",
    phoneLabel: "Telefon",
    phonePlaceholder: "+49 …",
    phoneOptional: "optional",
    icoLabel: "IČO / Firmen-ID (optional)",
    icoPlaceholder: "12345678",
    icoLoading: "Prüfe in ARES…",
    icoNotFound: "IČO in ARES nicht gefunden.",
    icoHelp: "Für eine Proforma-Rechnung ausfüllen (nur CZ).",
    cta: "Weiter",
    saving: "Speichere…",
    saveFailed: "Speichern fehlgeschlagen. Bitte erneut versuchen.",
    nameRequired: "Bitte geben Sie Ihren Namen ein.",
    phoneRequiredOauth: "Bei der Anmeldung über Google/Apple ist eine Telefonnummer erforderlich.",
    emailInvalid: "Ungültiges E-Mail-Format.",
    consentIntro: "Zum Fortfahren benötigen wir Ihre Zustimmung:",
    consentVopLabel: "Ich stimme den AGB zu.",
    consentGdprLabel: "Ich stimme der Verarbeitung personenbezogener Daten (DSGVO) zu.",
    consentRequiredError: "Bitte aktivieren Sie beide Zustimmungen, um fortzufahren.",
  },
  mfa: {
    titulek: "Anmeldung bestätigen",
    kde: "Anmeldung: {prohlizec}",
    vyberte: "Wählen Sie die Zahl, die auf dem Bildschirm angezeigt wird.",
    nebylJsem: "Das war ich nicht",
    schvaleno: "Anmeldung bestätigt.",
    zamitnuto: "Anmeldung abgelehnt.",
    spatne: "Das ist nicht die richtige Zahl. Versuchen Sie es erneut.",
    neplatna: "Diese Anfrage ist nicht mehr gültig.",
    zadna: "Keine Anmeldung wartet auf Bestätigung.",
    noveTitulek: "Neues Gerät bestätigen",
    novePopis: "Bestätigen Sie die Anmeldung auf einem anderen Telefon mit der Veritra-App und wählen Sie diese Zahl.",
    cekam: "Warte auf Bestätigung…",
    kodOdkaz: "Backup-Code verwenden",
    kodPopis: "Geben Sie einen Ihrer Backup-Codes ein. Neue erstellen Sie auf veritra.io in den Kontoeinstellungen unter Sicherheit.",
    kodPole: "Backup-Code",
    kodPotvrdit: "Anmelden",
    kodSpatne: "Der Code ist falsch oder wurde bereits verwendet.",
    vyprselo: "Abgelaufen. Melden Sie sich erneut an.",
    zpet: "Zurück zur Anmeldung",
  },
  auth: {
    registerTitle: "Konto erstellen",
    registerSubtitle: "Beginne, öffentliche Ausschreibungen zu überwachen",
    loginBtn: "Anmelden",
    loginSubtitle: "Willkommen zurück",
    showPassword: "Passwort anzeigen",
    hidePassword: "Passwort verbergen",
    passwordHint: "Mindestens 8 Zeichen.",
    openEmailApp: "E-Mail öffnen",
    registerBtn: "Konto erstellen",
    name: "Name",
    namePh: "Max Mustermann",
    email: "E-Mail",
    emailPh: "du@email.de",
    password: "Passwort",
    passwordPh: "Mind. 8 Zeichen",
    consentVop: "Ich stimme den",
    termsLink: "Allgemeinen Geschäftsbedingungen zu",
    consentGdpr: "Ich stimme der",
    privacyLink: "Verarbeitung personenbezogener Daten zu",
    toLogin: "Schon ein Konto? Anmelden",
    toRegister: "Kein Konto? Erstellen",
    verifyTitle: "Bestätige deine E-Mail",
    verifyBody: "Wir haben einen Bestätigungslink an {email} gesendet. Klicke darauf und melde dich dann an.",
    verifyGotIt: "Zur Anmeldung",
    webBtn: "Über Web anmelden (Google/Apple)",
    webLoading: "Wird geöffnet…",
    errEmailInvalid: "Ungültige E-Mail.",
    errPasswordShort: "Das Passwort muss mindestens 8 Zeichen lang sein.",
    errConsent: "Du musst den Bedingungen zustimmen.",
    errExists: "Ein Konto mit dieser E-Mail existiert bereits.",
    errInvalid: "Ungültige E-Mail oder ungültiges Passwort.",
    errNotVerified: "Bestätige zuerst deine E-Mail (prüfe dein Postfach).",
    errNetwork: "Netzwerkfehler. Versuche es erneut.",
    errGeneric: "Etwas ist schiefgelaufen. Versuche es erneut.",
    orContinue: "oder weiter mit",
    googleBtn: "Mit Google fortfahren",
    clickwrapPrefix: "Mit der Fortsetzung stimmst du den",
    clickwrapAnd: "und",
  },
  locale: { cs: "Čeština", en: "English", de: "Deutsch", sk: "Slovenčina", fr: "Français", it: "Italiano" },
};

const sk: Dict = {
  admin: ADMIN_EN,
  brand: { tagline: "Európske zákazky na jednom mieste" },
  guide: {
    title: "Sprievodca Veritra",
    settingsRow: "Sprievodca aplikáciou",
    settingsRowHint: "Krátka prehliadka hlavných funkcií",
    next: "Ďalej",
    back: "Späť",
    done: "Hotovo",
    skip: "Preskočiť",
    videoSoon: "Video návod pripravujeme",
    welcomeTitle: "Vitajte vo Veritre 👋",
    welcomeBody:
      "Sme radi, že ste tu. Krátky sprievodca vám ukáže to najdôležitejšie — ako sledovať verejné zákazky presne podľa seba.",
    trialTitle: "Prvých 14 dní zadarmo",
    trialBody:
      "Vyskúšajte si všetko bez obmedzení. Potom pokračujete s predplatným podľa platného cenníka.",
    agendaTitle: "Čo vám sprievodca ukáže",
    orientationTitle: "Zákazky a filtre",
    orientationBody:
      "Na karte Zákazky prechádzate aktuálne zákazky podľa svojich filtrov — podľa krajiny, odboru, kľúčových slov alebo hodnoty. Zaujímavé zákazky si označte hviezdičkou, nevhodné skryte. Veritra sa z vašich reakcií učí a výber spresňuje.",
    emailDigestTitle: "E-mailový prehľad",
    emailDigestBody:
      "Zapnite si pri filtri e-mailový prehľad a nové zodpovedajúce zákazky vám prídu rovno do schránky.",
    aiAnalysisTitle: "AI analýza zákazky",
    aiAnalysisBody:
      "Na detaile zákazky spustite AI analýzu — zhrnie zadanie, upozorní na riziká a posúdi vhodnosť pre vašu firmu. Prvá analýza je zadarmo.",
    subscriptionTitle: "Profil firmy a predplatné",
    subscriptionBody:
      "Doplňte profil firmy (IČO, odbor, referencie), aby boli AI analýzy presnejšie. Predplatné a sledované krajiny spravujete v Nastaveniach.",
  },
  authLanding: {
    subtitle: "Prihláste sa do svojho účtu.",
    loginBtn: "Prihlásiť sa",
    errorGeneric: "Prihlásenie zlyhalo. Skúste to znova.",
    errorNetwork: "Nepodarilo sa pripojiť k serveru.",
  },
  login: {
    title: "Prihlásenie",
    emailLabel: "E-mail",
    emailPlaceholder: "vy@priklad.sk",
    passwordLabel: "Heslo",
    passwordPlaceholder: "Vaše heslo",
    submit: "Prihlásiť sa",
    submitting: "Prihlasujem…",
    or: "alebo",
    noAccount: "Nemáte účet?",
    register: "Zaregistrovať sa",
    forgotPassword: "Zabudli ste heslo?",
    errorInvalid: "Nesprávny e-mail alebo heslo.",
    errorAccount: "Účet nie je aktívny.",
    errorGeneric: "Prihlásenie zlyhalo.",
    errorNetwork: "Chyba siete. Skúste to znova.",
  },
  forgotPassword: {
    title: "Zabudnuté heslo",
    subtitle: "Zadajte e-mail svojho účtu. Pošleme vám odkaz na nastavenie nového hesla.",
    emailLabel: "E-mail",
    emailPlaceholder: "vy@priklad.sk",
    submit: "Odoslať odkaz",
    submitting: "Odosielam…",
    successTitle: "Hotovo",
    successBody: "Ak pre tento e-mail existuje účet, práve sme odoslali odkaz na obnovenie hesla. Skontrolujte si schránku.",
    backToLogin: "Späť na prihlásenie",
    errorEmailInvalid: "Neplatný formát e-mailu.",
    errorGeneric: "Niečo sa pokazilo. Skúste to znova.",
  },
  register: {
    title: "Vytvoriť účet",
    nameLabel: "Meno",
    namePlaceholder: "Ján Novák",
    emailLabel: "E-mail",
    emailPlaceholder: "vy@priklad.sk",
    passwordLabel: "Heslo (min. 8 znakov)",
    passwordPlaceholder: "Vaše heslo",
    consentVopPre: "Súhlasím s",
    consentVopLink: "obchodnými podmienkami.",
    consentGdprPre: "Súhlasím so",
    consentGdprLink: "spracovaním osobných údajov",
    consentGdprTail: "podľa GDPR.",
    submit: "Vytvoriť účet",
    submitting: "Registrujem…",
    haveAccount: "Máte účet?",
    loginLink: "Prihlásiť sa",
    successTitle: "Skontrolujte si e-mail",
    successBody:
      "Na adresu {email} sme poslali overovací odkaz. Kliknite naň a potom sa vráťte do aplikácie.",
    successCta: "Späť na prihlásenie",
    successCheckBtn: "Potvrdil som – prihlásiť sa",
    successCheckBtnLoading: "Prihlasujem…",
    successNotVerified: "E-mail ešte nie je overený. Skontrolujte si schránku.",
    errorDefault: "Registrácia zlyhala.",
    errorNetwork: "Chyba siete. Skúste to znova.",
  },
  profileComplete: {
    title: "Doplňte svoj profil",
    subtitle: "Pre plnú funkčnosť potrebujeme váš telefón a IČO firmy. Zaberie to len chvíľu.",
    phoneLabel: "Telefón",
    phonePlaceholder: "777 123 456",
    countryLabel: "Krajina firmy",
    countryPlaceholder: "Vyberte krajinu",
    icoLabel: "IČO / číslo firmy",
    icoPlaceholder: "12345678",
    lookupSearching: "Vyhľadávam firmu v registri…",
    lookupNotFound: "Pre toto IČO sa nenašla žiadna firma.",
    lookupError: "Vyhľadávanie v registri zlyhalo: {message}",
    submit: "Pokračovať",
    submitting: "Ukladám…",
    signOut: "Odhlásiť sa a vrátiť na prihlásenie",
    error: "Uloženie zlyhalo. Skúste to znova.",
  },
  nakupniSystem: {
    tabZakazky: "Zákazky",
    tabSystemy: "Nákupné systémy (DNS)",
    badgeDns: "Nákupný systém",
    badgeKvalifikace: "Kvalifikačný systém",
    badgeVyzva: "Výzva v nákupnom systéme",
    prihlasitDo: "prihlásiť sa dá do {date}",
    prihlasitPrubezne: "prihlásiť sa dá priebežne",
    prvniLhuta: "prvá lehota {date}",
    infoDns: "Dynamický nákupný systém: prihlásiť sa dá počas celého jeho trvania.",
    infoKvalifikace: "Kvalifikačný systém: o zaradenie sa dá žiadať počas celého jeho trvania.",
    infoPrvniMinula: "Prvá lehota na žiadosti bola {date}.",
    infoPrvniBude: "Prvá lehota na žiadosti je {date}, prihlásiť sa dá aj po nej.",
    vyzvaInfo: "Výzva v dynamickom nákupnom systéme. Ponuku môžu predložiť len dodávatelia zaradení do systému.",
    vyzvaSystem: "Zobraziť nákupný systém",
    vyzvyNadpis: "Otvorené výzvy v tomto systéme",
    vyzvyPozn: "Ponuku môžu predložiť len zaradení dodávatelia.",
    platiDo: "Prihlásiť sa dá do",
  },
  matches: {
    title: "Zákazky",
    starredTab: "Označené",
    starredCounter: "Označené · {count}",
    starredEmptyTitle: "Žiadne označené zákazky",
    starredEmptyBody: "Ťuknite na ikonu hviezdičky pri zákazke v zozname Zákazky.",
    excludedTab: "Vylúčené",
    excludedCounter: "Vylúčené · {count}",
    excludedEmptyTitle: "Žiadne vylúčené zákazky",
    excludedEmptyBody: "Zákazky, ktoré potiahnete nadol, sa ukladajú sem. Kedykoľvek ich môžete obnoviť.",
    noCountriesTitle: "Zatiaľ nie sú vybrané žiadne krajiny",
    noCountriesBody: "V nastaveniach vyberte krajiny, ktoré chcete sledovať.",
    viewSwitchStarred: "☆ Označené",
    viewSwitchExcluded: "👎 Vylúčené",
    viewSwitchChanges: "🔔 Zmeny",
    changesTab: "Zmeny",
    changesEmptyTitle: "Zatiaľ žiadne zmeny",
    changesEmptyBody: "Tu uvidíš, čo sa zmenilo pri sledovaných zákazkách – posun lehoty, nové dokumenty, zrušenie alebo výsledok.",
    changesToday: "Dnes",
    changesYesterday: "Včera",
    changesUnavailable: "Zákazka už nie je v ponuke.",
    counterAll: "Všetky zhody · {count}",
    counterFilter: "{filter} · {count}",
    filterAll: "Všetky zákazky",
    filterPickerTitle: "Filtre",
    filterPickerEmpty: "Zatiaľ žiadne filtre. Vytvorte si prvý.",
    filterAdd: "Nový filter",
    matchesSearchPlaceholder: "Hľadať zákazky…",
    adHocTitle: "Jednorazový filter",
    adHocClear: "Vymazať",
    adHocApply: "Použiť",
    filterFormEditTitle: "Upraviť filter",
    filterFormName: "Názov",
    filterFormNamePlaceholder: "Môj filter",
    filterFormStep1: "Pomenujte filter",
    filterFormStep2: "Čo hľadať?",
    filterFormStep3: "Hodnota zákazky",
    filterFormStep4: "Regióny",
    filterFormStep5: "Zadávateľ (voliteľné)",
    filterFormZadavatelAll: "Všetci zadávatelia",
    filterFormZadavatelSearch: "Hľadať názov alebo IČO…",
    filterFormZadavatelEmpty: "Začnite písať názov alebo IČO (min. 2 znaky)",
    filterFormZadavatelNoResults: "Žiadny zadávateľ nenájdený",
    filterFormModeKeywords: "Slová",
    filterFormModeIndustry: "Kategórie",
    filterFormModeCpv: "CPV",
    filterFormPickEmpty: "Žiadne — ťuknutím vyberte",
    filterFormPickCount: "{count} vybraných — ťuknutím upravíte",
    filterFormKeywords: "Kľúčové slová",
    filterFormKeywordsHelp: "Prehľadáva názov a popis. Viac slov — zhoduje sa, ak je prítomné ktorékoľvek.",
    filterFormKeywordsPlaceholder: "Pridať kľúčové slovo…",
    filterFormRegions: "Regióny",
    filterFormAllRegions: "Všetky regióny",
    filterRegionsWholeCountry: "Celá krajina",
    filterRegionsWholeCountryOnly: "Tento zdroj neposkytuje regióny — sledujete celú krajinu.",
    filterFormValueRange: "Predpokladaná hodnota (EUR)",
    filterFormValueAny: "Ľubovoľná",
    filterFormMinPlaceholder: "Od",
    filterFormMaxPlaceholder: "Do",
    filterFormEmailDigest: "Denný e-mail s novými zhodami",
    filterFormEmailDigestHelp: "Raz denne dostanete e-mail so zákazkami z tohto filtra.",
    filterFormStrict: "Prísny režim",
    filterFormStrictHelp: "Menej šumu: odbor sa berie len z kódov zverejnených zadávateľom a kľúčové slová ho upresňujú. Zákaziek bude menej.",
    filterFormSave: "Uložiť",
    filterFormSaving: "Ukladám…",
    filterFormDelete: "Odstrániť filter",
    filterFormDeleting: "Odstraňujem…",
    filterFormConfirmDeleteTitle: "Odstrániť filter?",
    filterFormConfirmDeleteBody: "Filter „{name}“ bude odstránený vrátane histórie zhôd.",
    filterFormErrName: "Zadajte názov filtra.",
    filterFormErrSave: "Uloženie zlyhalo.",
    filterFormNotFound: "Filter sa nenašiel.",
    deadline: "Termín {date}",
    emptyTitle: "Žiadne nové zákazky",
    newBatchBanner: "Len nové zákazky ({count})",
    newBatchShowAll: "Zobraziť všetky",
    noFilterTitle: "Zatiaľ nemáte filter",
    noFilterBody: "Bez filtra vám nebudú chodiť upozornenia na nové zákazky. Vyberte odbory a regióny, ktoré vás zaujímajú.",
    noFilterCta: "Nastaviť filter",
    relayTitle: "Na akú adresu vám máme písať?",
    relayBody: "Prihlásili ste sa cez Apple so skrytou adresou. Tá poštu iba preposiela a často sa cestou stratí — vrátane overenia účtu a denného prehľadu zákaziek.",
    relayPlaceholder: "meno@firma.sk",
    relayHint: "Stane sa hlavnou adresou účtu a pošleme na ňu overovací odkaz. Prihlasovať sa môžete ďalej cez Apple.",
    relaySave: "Uložiť adresu",
    relaySaveFailed: "Adresu sa nepodarilo uložiť. Skúste to prosím znova.",
    relaySkip: "Preskočiť",
    relayTaken: "Táto adresa už patrí k inému účtu. Zadajte prosím inú.",
    relaySent: "Hotovo. Na {email} sme poslali overovací odkaz.",
    emptyBody: "Keď sa nová zákazka zhoduje s vašimi filtrami, uvidíte ju tu.",
    loadingTitle: "Vyhľadávam zákazky…",
    loadingBody: "Vyberám najlepšie zhody pre vaše kritériá.",
    errorTitle: "Nepodarilo sa načítať",
    errorBody: "Skúste potiahnuť na obnovenie.",
  },
  matchDetail: {
    headerLabel: "Zákazka",
    deadlineLabel: "Termín podania",
    valueLabel: "Predpokladaná hodnota",
    valueFromDocs: "z dokumentácie",
    valueFromDocsHint: "Obstarávateľ hodnotu v oznámení neuviedol, vyčítali sme ju z dokumentácie.",
    publishedLabel: "Zverejnené",
    regionLabel: "Región",
    cpvLabel: "CPV",
    typeLabel: "Druh konania",
    filterLabel: "Filter",
    cta: "Otvoriť na portáli →",
    notFoundTitle: "Zákazka sa nenašla",
    notFoundBody: "Otvorte zoznam a skúste znova — môže pomôcť potiahnutie na obnovenie.",
    back: "Späť",
    title: "Zákazka",
    descLabel: "Popis",
    documentsLabel: "Dokumenty ({count})",
    docsOnPortal: "Prílohy sú na stiahnutie na portáli obstarávateľa.",
    docsOnPortalLogin: "Prílohy sú na stiahnutie po prihlásení na portáli obstarávateľa.",
    btnEmail: "Poslať e-mailom",
    btnOpenPortal: "Otvoriť portál",
    icoLine: "IČO {ico}",
    emailSentTitle: "Odoslané",
    emailSentBody: "Súhrn odoslaný na {email}.",
    errorTitle: "Chyba",
    emailFailed: "Odoslanie e-mailu zlyhalo.",
    reportInvalidBtn: "Nahlásiť neplatnú zákazku",
    reportInvalidConfirmTitle: "Nahlásiť túto zákazku ako neplatnú?",
    reportInvalidConfirmBody: "Spätnú väzbu odošleme nášmu tímu na posúdenie. Ak máte viac informácií, môžete ich pridať na karte Spätná väzba.",
    reportInvalidDetailPlaceholder: "Popíš, čo je zle (nepovinné)…",
    reportInvalidConfirmYes: "Nahlásiť",
    reportInvalidConfirmNo: "Zrušiť",
    reportInvalidSent: "Hlásenie odoslané. Ďakujeme!",
    reportInvalidFailed: "Hlásenie zlyhalo. Skúste to neskôr.",
    btnAiAnalysis: "AI analýza",
    btnAiDocPrep: "AI dokumentácia",
    aiSectionLabel: "AI nástroje",
    translateBtn: "🌐 Preložiť",
    translateOriginal: "Originál",
    translateTranslated: "Preklad",
    translateNote: "Strojový preklad. Zdroj: {portal}. Záväzné je pôvodné znenie u obstarávateľa.",
    translateFreeLeft: "Tento mesiac zostáva {count} prekladov zadarmo",
    translatePriceHint: "Preklad za {price} z AI konta",
    translateFailed: "Preklad sa nepodaril, skúste to znova.",
    translatePending: "Preklad sa pripravuje, zvyčajne je hotový do niekoľkých minút.",
    translateInsufficientTitle: "Nedostatočný kredit",
    translateInsufficientBody: "Na preklad nie je dostatočný AI kredit. Dobite si ho na veritra.io v Nastaveniach.",
  },
  aiAnalysis: {
    profileLabel: "Firma",
    profilePicked: "AI vybrala profil {label}: {reason}",
    switchPaidTitle: "Prepnúť firmu?",
    switchPaidBody: "Analýza už beží — prepnutie založí novú analýzu (platí sa z kreditu, ak už nemáte nárok na analýzu zadarmo).",
    switchBtn: "Prepnúť",
    title: "AI analýza zákazky",
    errorTitle: "Chyba",
    balance: "Kredit: {amount} {currency}",
    firstFree: "Prvá analýza zadarmo",
    profileRequiredTitle: "Chcete analýzu s profilom firmy?",
    profileRequiredBody: "Analýzu môžete spustiť rovno. S profilom firmy bude presnejšia — AI spozná, čo viete a čo vám pri zákazke chýba.",
    profileRequiredCta: "Nastaviť firemný profil",
    profileRequiredWithout: "Spustiť bez profilu",
    emptyHint: "Spýtajte sa AI na vhodnosť zákazky, riziká alebo požiadavky. Po konverzácii vygenerujete PDF zhodnotenie.",
    analyzing: "Analyzujem zákazku…",
    progressDownloading: "Sťahujem dokumenty zákazky…",
    progressFetch: "Sťahujem {name}…",
    progressRead: "Čítam {name}…",
    progressUnzip: "Rozbaľujem prílohy…",
    jumpToLatest: "Skočiť na koniec",
    inputPlaceholder: "Napíšte správu…",
    send: "Odoslať",
    reportBtn: "Vygenerovať PDF zhodnotenie",
    insufficientTitle: "Nedostatok kreditu",
    insufficientBody: "Dobite si AI kredit na veritra.io a skúste to znova.",
    streamFailedBody: "Analýza sa prerušila. Skúste to prosím znova.",
    aiUnavailableBody: "Služba AI je dočasne nedostupná. Skúste to prosím neskôr.",
    retry: "Skúsiť znova",
    errorReported: "Chyba bola automaticky nahlásená, na náprave pracujeme.",
    pdfBtn: "PDF",
    pdfMenuTitle: "PDF analýzy",
    pdfEmailOption: "Vygenerovať a poslať e-mailom",
    pdfDownloadOption: "Vygenerovať a stiahnuť",
    pdfEmailSentTitle: "Odoslané",
    pdfEmailSentBody: "PDF sme poslali na {email}.",
    topUpWeb: "Dobiť kredit na veritra.io",
  },
  errorScreen: {
    title: "Niečo sa pokazilo",
    body: "Dáta sa nepodarilo načítať. Skontrolujte pripojenie a skúste to znova.",
    retry: "Skúsiť znova",
  },
  docPrep: {
    profileLabel: "Firma",
    title: "AI príprava dokumentácie",
    errorTitle: "Chyba",
    identityRequiredTitle: "Najprv identita firmy",
    identityRequiredBody: "Na prípravu dokumentácie je potrebné vyplniť identitu firmy (IČO, ARES, banka, kontakt, podpisujúci). Nastavíte ju v Nastaveniach.",
    identityRequiredCta: "Nastaviť identitu firmy",
    noDocs: "Táto zákazka nemá dokumenty na spracovanie.",
    analyzeBtn: "Analyzovať dokumentáciu",
    analyzeHint: "AI prejde zadávaciu dokumentáciu a navrhne, ktoré dokumenty treba doložiť a ktoré vie vygenerovať.",
    analyzing: "Analyzujem…",
    balance: "Kredit: {amount} {currency}",
    firstFree: "Prvá príprava zadarmo",
    deadline: "Lehota",
    submission: "Podanie",
    signature: "Podpis",
    vat: "DPH",
    docsLabel: "Požadované dokumenty",
    classGenerate: "Vygenerujeme",
    classFill: "Vyplníme šablónu",
    classUpload: "Doložíte vy",
    classExtra: "Vyžadované navyše",
    warnings: "Upozornenia",
    qualificationLabel: "Kvalifikácia",
    qualGcp: "Vygenerovať ČP",
    qualOwn: "Doložím vlastné",
    priceLabel: "Ponuková cena (bez DPH)",
    priceAmount: "Zadať sumu",
    pricePlaceholder: "Nechať miesto",
    priceInputPlaceholder: "Cena bez DPH",
    generateBtn: "Vygenerovať dokumenty",
    generating: "Generujem…",
    filesLabel: "Vygenerované súbory",
    pending: "Pripravuje sa",
    download: "Stiahnuť",
    uploadOnWeb: "Tento dokument doložíte na veritra.io.",
    insufficientTitle: "Nedostatok kreditu",
    insufficientBody: "Dobite si AI kredit na veritra.io a skúste to znova.",
    topUpWeb: "Dobiť kredit na veritra.io",
  },
  aiShare: {
    btnOpen: "Otvoriť v AI asistentovi",
    sheetTitle: "Otvoriť zákazku v AI",
    sheetHint: "Vybraný asistent dostane odkaz na podklady zákazky (údaje, dokumenty, profil firmy) a hneď ju zanalyzuje.",
    includeProfile: "Pribaliť profil firmy",
    preparing: "Pripravujem podklady…",
    preparingDocs: "Sťahujem prílohy {cached}/{total}…",
    opening: "Otváram {name}…",
    copiedHint: "Zadanie je aj v schránke — ak sa v asistentovi nepredvyplní, vložte ho.",
    copyPrompt: "Len skopírovať zadanie",
    copied: "Skopírované do schránky",
    noPrefill: "{name} nevie prevziať zadanie z odkazu. Zadanie je v schránke — vložte ho do chatu.",
    errorTitle: "Podklady sa nepodarilo pripraviť",
    cancel: "Zrušiť",
    settingsRow: "AI asistenti",
    settingsRowHint: "ChatGPT, Claude, Gemini… a konektor MCP",
    screenTitle: "AI asistenti",
    defaultProvider: "Predvolený asistent",
    defaultProviderHint: "Použije sa hneď po ťuknutí na „Otvoriť v AI asistentovi“. Bez predvoleného sa vždy zobrazí výber.",
    askEveryTime: "Vždy sa opýtať",
    includeProfileHint: "Do podkladov sa pridá profil vašej firmy, aby AI posúdila vhodnosť zákazky. Odkaz je chránený náhodným kódom a platí 7 dní.",
    promptTitle: "Vlastné zadanie",
    promptHint: "Text prvej správy pre asistenta. {url} sa nahradí odkazom na podklady. Prázdne = predvolená analýza (súťaž, produkt, vhodnosť).",
    promptPlaceholder: "Nechať predvolené zadanie",
    save: "Uložiť",
    saved: "Uložené",
    mcpTitle: "Konektor pre Claude a ChatGPT (MCP)",
    mcpHint: "Pridajte Veritru ako konektor: v Claude Nastavenia → Konektory → Pridať vlastný, v ChatGPT Nastavenia → Konektory → Vytvoriť. Vložte adresu nižšie a prihláste sa svojím účtom Veritra. Asistent potom vie hľadať vaše zhody a čítať dokumenty zákaziek.",
    mcpCopy: "Skopírovať adresu",
    linksTitle: "Vydané odkazy",
    linksHint: "Každý odkaz vedie na podklady jednej zákazky. Zneplatnite ho, keď ho už nechcete nechať prístupný.",
    linksEmpty: "Zatiaľ žiadne odkazy.",
    linkActive: "platí do {date}",
    linkRevoked: "zneplatnený",
    linkExpired: "vypršal",
    linkOpens: "otvorené {count}×",
    revoke: "Zneplatniť",
    revokeConfirm: "Zneplatniť odkaz? Asistent už podklady neotvorí.",
    loadFailed: "Nastavenia sa nepodarilo načítať.",
  },
  companyProfiles: {
    menuLabel: "Firemné profily",
    menuHint: "Viac firiem na jednom účte",
    screenTitle: "Firemné profily",
    addBtn: "Pridať firmu",
    addNote: "Každý profil je samostatná firma s vlastným AI profilom a identitou pre dokumentáciu. AI zostavenie ďalšieho profilu sa účtuje z kreditu.",
    labelPlaceholder: "Názov firmy",
    icoPlaceholder: "IČO",
    createBtn: "Vytvoriť",
    defaultBadge: "predvolený",
    setDefault: "Nastaviť ako predvolený",
    rename: "Premenovať",
    renameTitle: "Nový názov profilu",
    deleteBtn: "Zmazať",
    deleteConfirmTitle: "Zmazať profil?",
    deleteConfirmBody: "História analýz zostane zachovaná.",
    cancelBtn: "Zrušiť",
    lastProfileError: "Posledný profil nie je možné zmazať.",
    limitError: "Dosiahnutý maximálny počet profilov.",
    profileRow: "Profil firmy (AI)",
    identityRow: "Identita pre dokumentáciu",
    identityMissing: "chýba identita",
  },
  companyProfile: {
    menuLabel: "Firemný profil (AI)",
    menuHint: "Podklad pre AI analýzu zákaziek",
    screenTitle: "Firemný profil",
    errorTitle: "Chyba",
    noIcoTitle: "Najprv IČO",
    noIcoBody: "Pre firemný profil najprv vyplňte IČO firmy vo fakturačných údajoch.",
    noIcoCta: "Vyplniť IČO",
    intro: "Firemný profil (popis firmy, referencie, zameranie) slúži AI pri hodnotení vhodnosti zákaziek. Vygenerujte ho automaticky a upravte podľa potreby.",
    generateBtn: "Vygenerovať profil",
    regenerate: "Pregenerovať profil",
    generating: "Generujem…",
    scanProgress: "Prehľadávam register zmlúv — {months} mesiacov · nájdených {found} zmlúv",
    analyzing: "Analyzujem zmluvy a verejné zdroje, zostavujem profil…",
    generateHint: "AI zostaví profil z IČO a verejných zdrojov. Potom ho môžete upraviť.",
    mdLabel: "Profil firmy",
    mdPlaceholder: "Popis firmy, odbory, referencie…",
    saveBtn: "Uložiť profil",
    savedTitle: "Uložené",
    savedBody: "Firemný profil bol uložený.",
    advancedWeb: "Pokročilé (chat, research) na veritra.io",
  },
  bidIdentity: {
    menuLabel: "Identita pre ponuky",
    menuHint: "Údaje do krycieho listu a dokumentácie",
    screenTitle: "Identita firmy",
    errorTitle: "Chyba",
    savedTitle: "Uložené",
    savedBody: "Identita firmy bola uložená.",
    noIcoTitle: "Najprv IČO",
    noIcoBody: "Pre identitu firmy najprv vyplňte IČO vo fakturačných údajoch.",
    noIcoCta: "Vyplniť IČO",
    complete: "Kompletné",
    incomplete: "Nekompletné",
    aresBtn: "Načítať z ARES",
    aresHint: "Doplní názov, adresu, DIČ, konateľov, spôsob konania a ak sú verejne dostupné aj bankový účet (register DPH) a dátovú schránku.",
    bankLabel: "Bankový účet",
    dataBoxLabel: "Dátová schránka",
    contactLabel: "Kontaktná osoba",
    contactName: "Meno",
    contactEmail: "E-mail",
    contactPhone: "Telefón",
    signatoryLabel: "Podpisujúca osoba",
    signatoryName: "Meno",
    signatoryFunction: "Funkcia",
    signatoryEmpty: "Načítajte z ARES alebo pridajte osoby ručne.",
    signatoryPerson: "Osoba",
    addSignatory: "Pridať osobu",
    remove: "Zmazať",
    modeSole: "Samostatne",
    modeJoint: "Spoločne",
    saveBtn: "Uložiť identitu",
  },
  settings: {
    title: "Nastavenia",
    signedInAs: "Prihlásený ako",
    tenderTitles: "Názvy zákaziek",
    tenderTitlesTranslated: "Zobrazuje sa preklad (ťuknutím prepnete na originál)",
    tenderTitlesOriginal: "Zobrazuje sa originál (ťuknutím prepnete na preklad)",
    sectionAccount: "Účet",
    sectionAccountHint: "Odhlásenie, export údajov, zmazanie účtu",
    accountEmail: "E-mail",
    accountName: "Meno",
    profileBillingEmailLabel: "Fakturačný e-mail",
    profileBillingEmailHint: "Ak sa líši od prihlasovacieho e-mailu, faktúry pôjdu na oba.",
    signOut: "Odhlásiť sa",
    back: "Späť",
    searchPlaceholder: "Hľadať…",
    signOutConfirmTitle: "Odhlásiť sa",
    signOutConfirmBody: "Naozaj sa chcete odhlásiť?",
    cancel: "Zrušiť",
    confirm: "Odhlásiť sa",
    profileTitle: "Profil",
    accountTitle: "Účet",
    appearancePillSystem: "AUTO",
    appearancePillLight: "SVETLÝ",
    appearancePillDark: "TMAVÝ",
    appearanceTitle: "Vzhľad",
    appearanceSystem: "Systém",
    appearanceLight: "Svetlý",
    appearanceDark: "Tmavý",
    sectionNotifications: "Oznámenia",
    sectionNotificationsHint: "Push, e-mailový súhrn, marketing",
    sectionSecurity: "Zabezpečenie",
    sectionSecurityHint: "Zmena hesla",
    sectionBilling: "Predplatné",
    sectionBillingHint: "Plán, fakturácia, predplatné",
    sectionCountries: "Predplatné",
    sectionCountriesHint: "Spravovať predplatné a krajiny",
    countriesTitle: "Predplatné",
    sectionFeedback: "Spätná väzba",
    sectionFeedbackHint: "Nahlásiť chybu, navrhnúť zlepšenie, chýbajúcu zákazku",
    sectionWhatsapp: "WhatsApp",
    sectionWhatsappHint: "Napíšte nám priamo na WhatsApp",
    exportTitle: "Poslať mi moje údaje",
    exportSubtitle: "Pošleme vám JSON snímku vášho účtu (GDPR čl. 15/20) ako prílohu na váš e-mail.",
    exportButton: "Odoslať e-mail s údajmi",
    exporting: "Odosielam…",
    exportError: "Odoslanie exportu zlyhalo.",
    exportSentMessage: "E-mail s exportom odoslaný na {email}.",
    deactivateTitle: "Deaktivovať účet",
    deactivateSubtitle: "Prihlásenie bude zablokované, ale vaše údaje zostanú zachované. Účet môžete obnoviť cez odkaz v e-maile.",
    deactivateButton: "Deaktivovať účet",
    deleteTitle: "Zmazať účet",
    deleteSubtitle: "Trvalo odstráni osobné údaje. Účtovné záznamy (faktúry) sa zo zákona uchovávajú.",
    deleteButton: "Zmazať účet",
    cancelTitleDeactivate: "Potvrdiť deaktiváciu",
    cancelTitleDelete: "Potvrdiť zmazanie",
    cancelWarnAccessLost: "Stratíte prístup k aplikácii aj webu.",
    cancelWarnSubRunsToEnd: "Aktívne predplatné pobeží do konca zaplateného obdobia.",
    cancelWarnNoRefund: "Bez vrátenia peňazí.",
    cancelWarnDataDeleted: "Osobné údaje budú anonymizované a zmazané.",
    cancelWarnAccountingKept: "Účtovné záznamy (faktúry) sa zo zákona uchovávajú.",
    cancelWarnDataKept: "Vaše údaje zostanú zachované pre prípad obnovenia.",
    cancelIntentDeactivate: "Rozumiem a chcem deaktivovať svoj účet.",
    cancelIntentDelete: "Rozumiem a chcem trvalo zmazať svoj účet.",
    cancelSendCode: "Odoslať overovací kód",
    cancelSending: "Odosielam…",
    cancelEmailSent: "E-mail odoslaný",
    cancelEmailSentBody: "Na {email} sme poslali 8-znakový kód. Platí 30 minút.",
    cancelCodeLabel: "Overovací kód",
    cancelCodePlaceholder: "XXXX-XXXX",
    cancelConfirm: "Potvrdiť",
    cancelConfirming: "Potvrdzujem…",
    cancelResend: "Poslať znova",
    cancelDoneDeactivate: "Účet deaktivovaný. Odhlasujem vás…",
    cancelDoneDelete: "Účet zmazaný. Odhlasujem vás…",
    cancelErrorGeneric: "Niečo sa pokazilo. Skúste to znova.",
    billingTitle: "Predplatné",
    billingPlanLabel: "Plán",
    billingStateLabel: "Stav",
    billingCycleLabel: "Cyklus",
    billingTrialEndsLabel: "Skúšobná verzia končí",
    billingPaidUntilLabel: "Zaplatené do",
    billingPlanFree: "Zdarma",
    billingPlanPaid: "Platený plán",
    billingStateTrial: "Skúšobná verzia",
    billingStateActive: "Aktívne",
    billingStatePastDue: "Po splatnosti",
    billingStateSuspended: "Pozastavené",
    billingStateCanceled: "Zrušené",
    billingCycleMonthly: "Mesačne",
    billingCycleYearly: "Ročne",
    billingCancelNotice: "Predplatné skončí na konci aktuálneho obdobia.",
    billingManageOnWeb: "Spravovať na webe",
    billingManageOnWebHint: "Zmeny plánu, platieb a faktúry sú momentálne dostupné len vo webovom rozhraní.",
    billingUpgradeCta: "Vylepšiť plán",
    billingNotSet: "Nenastavené",
    billingProfileSection: "Fakturačné údaje",
    billingProfileCompany: "Firma",
    billingProfileManualToggle: "Zadať ručne",
    billingProfileName: "Názov firmy",
    billingProfileIco: "IČO",
    billingProfileDic: "IČ DPH",
    billingProfileAddress: "Adresa",
    billingProfileEmail: "E-mail pre faktúry",
    billingModeSection: "Spôsob platby",
    billingModeCard: "Karta",
    billingModeInvoice: "Faktúra",
    billingCycleSection: "Fakturačný cyklus",
    billingCardSection: "Platobná karta",
    billingCardConnect: "Pripojiť kartu",
    billingCardConnecting: "Otváram pokladňu…",
    billingCardDisconnect: "Odpojiť kartu",
    billingCardExp: "Platnosť {month}/{year}",
    billingProformaSection: "Zálohová faktúra",
    billingProformaGenerate: "Vystaviť zálohovú faktúru",
    billingProformaGenerating: "Vystavujem…",
    billingProformaRegenerate: "Znovu vystaviť zálohovú faktúru",
    billingProformaDelete: "Stornovať",
    billingProformaActive: "Aktívna zálohová faktúra: {number} ({amount})",
    billingProformaConfirmDelete: "Naozaj stornovať aktuálnu zálohovú faktúru?",
    billingProformaConfirmRegenerate: "Stornujeme aktuálnu zálohovú faktúru a vystavíme novú. Pokračovať?",
    billingInvoicesSection: "Faktúry",
    billingInvoicesEmpty: "Zatiaľ žiadne faktúry.",
    billingInvoicesOpenPdf: "Otvoriť PDF",
    billingInvoicesOpening: "Otváram…",
    billingInvoicesKindProforma: "Zálohová faktúra",
    billingInvoicesKindTax: "Daňový doklad",
    billingInvoicesConfirmDelete: "Stornovať zálohovú faktúru {number}?",
    billingInvoicesDeleting: "Stornujem…",
    billingServicesSection: "Aktívne služby",
    billingAddCountry: "Pridať ďalšiu krajinu",
    billingServicesEmpty: "Žiadne aktívne služby.",
    billingServiceCancel: "Zrušiť automatické obnovenie",
    billingServiceReactivate: "Aktivovať",
    billingServiceCanceled: "Automatické obnovenie vypnuté",
    billingServicePriceMonthly: "{price} / mesiac bez DPH",
    billingServicePriceYearly: "{price} / rok bez DPH",
    billingServiceDeactivate: "Deaktivovať",
    billingServiceDeactivateConfirmTitle: "Deaktivovať službu?",
    billingServiceDeactivateConfirmBody: "Okamžite stratíte prístup k zákazkám a oznámeniam. Ak vám ešte beží skúšobné alebo zaplatené obdobie, môžete ho kedykoľvek obnoviť.",
    billingServiceDeactivateCancel: "Zrušiť",
    billingServiceDeactivateConfirm: "Deaktivovať",
    billingServiceTrialEnds: "Skúšobná verzia do {date}",
    billingServicePaidUntil: "Zaplatené do {date}",
    billingCheckoutOpening: "Otváram zabezpečenú pokladňu Stripe…",
    billingCheckoutFailed: "Otvorenie pokladne zlyhalo.",
    billingDeepLinkSuccess: "Platba dokončená. Obnovujem…",
    billingDeepLinkCancel: "Platba zrušená.",
    billingSavingProfile: "Ukladám…",
    billingProfileSavedToast: "Fakturačné údaje uložené.",
    billingSaveFailed: "Uloženie zlyhalo.",
    serviceLeads: "Verejné zákazky",
    servicePricing: "Cenové API",
    serviceProcurement: "Obstarávanie",
    serviceManagement: "Management API",
    securityTitle: "Zabezpečenie",
    passwordTitleChange: "Zmena hesla",
    passwordTitleSet: "Nastaviť heslo",
    passwordSubtitleSet: "Tento účet zatiaľ nemá heslo (prihlasujete sa cez OAuth). Nastavením hesla sa budete môcť prihlásiť aj e-mailom.",
    currentPasswordLabel: "Súčasné heslo",
    newPasswordLabel: "Nové heslo (min. 8 znakov)",
    newPasswordAgainLabel: "Nové heslo znova",
    passwordMinLengthError: "Heslo musí mať aspoň 8 znakov.",
    passwordMismatchError: "Heslá sa nezhodujú.",
    passwordSubmit: "Uložiť",
    passwordSubmitting: "Ukladám…",
    passwordSavedToast: "Heslo uložené.",
    revokeAllTitle: "Odhlásiť sa všade",
    revokeAllSubtitle: "Okamžite ukončí všetky aktívne relácie (web aj mobilná aplikácia vrátane tohto zariadenia). Budete sa musieť prihlásiť znova.",
    revokeAllBtn: "Odhlásiť zo všetkých zariadení",
    revokeAllConfirmTitle: "Odhlásiť sa všade?",
    revokeAllConfirmBody: "Toto zariadenie aj všetky ostatné relácie budú odhlásené. Pokračovať?",
    revokeAllSuccess: "Všetky relácie ukončené.",
    notificationsTitle: "Oznámenia",
    pushTitle: "Push oznámenia",
    pushLabel: "Push oznámenia v aplikácii",
    pushDesc: "Hlavný vypínač notifikácií na tomto zariadení.",
    pushLeadsLabel: "Nové zákazky",
    pushLeadsDesc: "Zákazky z vašich filtrov a z AI výberu.",
    pushPublishLabel: "Dopyty",
    pushPublishDesc: "Prišla ponuka, odpoveď na otázku, výsledok súťaže.",
    pushPermissionDenied: "Push oznámenia sú v nastaveniach iOS vypnuté. Zapnite ich v Nastavenia → Veritra.",
    pushNotSupported: "Push oznámenia nie sú v simulátore dostupné.",
    pushNeedBuild: "Push oznámenia fungujú len v plnej verzii aplikácie (App Store). V Expo Go nie sú dostupné.",
    pushFailed: "Zapnutie push oznámení zlyhalo: {reason}. Skúste to prosím znova.",
    pushChannelName: "Nové zákazky",
    pushChannelDesc: "Upozornenia na zákazky zodpovedajúce vašim filtrom.",
    emailTitle: "E-mail",
    digestLabel: "Denný súhrn zákaziek",
    digestDesc: "Každý deň vám e-mailom pošleme všetky nové zákazky zhodujúce sa s vašimi filtrami.",
    educationalLabel: "Tipy a návody",
    educationalDesc: "Tipy, ako efektívne používať Veritra, a novinky o produkte.",
    marketingLabel: "Novinky a ponuky",
    marketingDesc: "Občasné novinky o produkte a špeciálne ponuky.",
    marketingPayingNote: "Marketingové e-maily sú pri platených účtoch automaticky vypnuté.",
    loadFailed: "Načítanie nastavení zlyhalo.",
    saveFailed: "Uloženie zlyhalo.",
    saved: "Uložené",
  },
  feedback: {
    title: "Spätná väzba",
    subtitle: "Povedzte nám, čo nefunguje alebo čo vám chýba.",
    typeLabel: "Typ",
    kindBug: "Nahlásiť chybu",
    kindImprovement: "Navrhnúť zlepšenie",
    kindOther: "Iné",
    kindMissingTender: "Chýbajúca zákazka",
    missingTenderReward: "Nahláste zákazku, ktorú zatiaľ nemáme. Ak ju overíme, pripíšeme vám jeden mesiac predplatného zdarma.",
    descriptionLabel: "Popis",
    placeholderBug: "Opíšte chybu. Čo ste robili, čo sa stalo a čo ste očakávali?",
    placeholderImprovement: "Čo by ste chceli zlepšiť? Čo chýba alebo by mohlo fungovať inak?",
    placeholderMissingTender: "Vložte URL zákazky alebo názov obstarávateľa a kde ste ju našli. Po overení pripíšeme mesiac zdarma.",
    placeholderOther: "Vaša správa…",
    counter: "{current}/5000",
    submit: "Odoslať",
    submitting: "Odosielam…",
    minLengthError: "Správa je príliš krátka.",
    monthlyCapError: "Tento mesiac ste už nahlásili 1 chýbajúcu zákazku. Skúste to znova od 1. dňa nasledujúceho mesiaca.",
    networkError: "Chyba siete. Skúste to znova.",
    defaultError: "Odoslanie zlyhalo. Skúste to znova.",
    thanksTitle: "Ďakujeme!",
    thanksBody: "Vaša správa dorazila. Čoskoro ju preskúmame.",
    thanksAgain: "Odoslať ďalšiu",
    attachmentsAdd: "+ Pridať snímku obrazovky ({current}/{max})",
    attachmentsTooBig: "Príloha presahuje 5 MB.",
    docPreviewTitle: "Príloha",
    docPreviewImageFailed: "Načítanie obrázka zlyhalo.",
    docPreviewMissingUrl: "Chýba URL dokumentu.",
    docPreviewErrorTitle: "Zobrazenie zlyhalo",
    docPreviewOpenOriginal: "Otvoriť pôvodný súbor",
    docPreviewPreparing: "Sťahovanie dokumentu… Pri väčších prílohách to môže chvíľu trvať.",
    docPreviewTimeout: "Dokument sa nepodarilo pripraviť. Skúste to prosím o chvíľu.",
    docZipLoading: "Rozbaľujem archív…",
    docZipEmpty: "Archív neobsahuje žiadne súbory.",
  },
  filters: {
    chipRegion: "Región",
    chipRegionsN: "Regióny ({count})",
    chipPrice: "Cena",
    chipPriceFrom: "od {value} EUR",
    chipPriceTo: "do {value} EUR",
    currencyFilter: "EUR",
    includeUnknownValue: "Zahrnúť aj zákazky bez uvedenej hodnoty",
    chipDeadline: "Termín",
    chipDeadlineFrom: "od {date}",
    chipDeadlineTo: "do {date}",
    chipCategory: "Kategória",
    chipCategoryN: "Kategórie ({count})",
    chipCpv: "CPV",
    chipCpvN: "CPV ({count})",
    chipZadavatel: "Zadávateľ",
    chipZadavatelN: "Zadávateľ ({count})",
    chipSave: "＋ Uložiť",
    sortTitle: "Zoradiť podľa",
    sortNewest: "Najnovšie",
    sortDeadline: "Najbližší termín",
    sortValue: "Najvyššia hodnota",
    deadlineTitle: "Termín podania",
    deadlineFromLabel: "Od",
    deadlineToLabel: "Do",
    deadlineSelectRange: "Vyberte rozsah dátumov",
    deadlineSelectEnd: "Od {date} (vyberte koniec)",
    deadlineSelectStart: "Do {date}",
    deadlineSelected: "{from} – {to}",
    categoryTitle: "Kategórie",
    zadavatelTitle: "Vyberte zadávateľa",
    cpvTitle: "Kódy CPV",
    cpvSearchPlaceholder: "Hľadať (kód alebo názov)…",
    cpvAll: "Všetky",
    cpvLevelOddil: "Oddiel",
    cpvLevelSkupina: "Skupina",
    cpvLevelTrida: "Trieda",
    cpvLevelKategorie: "Kategória",
    cpvLevelPodkategorie: "Podkategória",
    cpvNoResults: "Nič sa nenašlo",
    cpvEmpty: "Žiadne podkategórie",
    saveTitle: "Uložiť ako filter",
    saveNamePlaceholder: "Názov filtra (napr. Stavebníctvo Praha)",
    saveSummaryRegions: "Regióny",
    saveSummaryValue: "Hodnota",
    saveSummaryCategory: "Kategórie",
    saveSummaryCpv: "CPV",
    saveWarnDeadlineLost: "⚠ Rozsah termínu sa neuloží — je len pre dočasné filtre.",
    saveErrName: "Zadajte názov filtra (aspoň 2 znaky).",
    saveErrFailed: "Uloženie zlyhalo.",
    saveCancel: "Zrušiť",
    saveSubmit: "Uložiť",
    paywallTitle: "Aktivujte službu Verejné zákazky",
    paywallInactiveTitle: "Predplatné",
    paywallReactivateBody: "Vaša skúšobná verzia platí do {date}. Obnovte prístup jedným ťuknutím.",
    paywallReactivateBtn: "Znovu aktivovať službu",
    paywallExpiredTrial: "Vaša skúšobná verzia skončila. Poslali sme vám e-mailom pokyny, ako pokračovať — skontrolujte si schránku.",
    paywallSuspended: "Váš prístup je pozastavený. Poslali sme vám pokyny e-mailom — skontrolujte si schránku.",
    paywallCanceled: "Poslali sme vám e-mailom pokyny, ako obnoviť prístup — skontrolujte si schránku.",
    paywallNoSubscription: "Vyžaduje sa aktívne predplatné. Poslali sme vám pokyny e-mailom.",
    paywallGoToBillingBtn: "Aktivovať predplatné",
    paywallRecheckBtn: "Skontrolovať znova",
    paywallActivateFailed: "Aktivácia zlyhala.",
    paywallReactivateFailed: "Opätovná aktivácia zlyhala.",
    paywallFineprint: "Predplatné môžete kedykoľvek spravovať v Nastavenia → Predplatné.",
    paywallStatusError: "Načítanie stavu služby zlyhalo.",
  },
  oauth: {
    divider: "alebo",
    apple: "Pokračovať cez Apple",
    google: "Pokračovať cez Google",
    github: "Pokračovať cez GitHub",
    consentPre: "Pokračovaním súhlasíte s",
    consentVopLink: "obchodnými podmienkami",
    consentAnd: "a so",
    consentGdprLink: "zásadami ochrany súkromia",
  },
  purchase: {
    partnerManagedTitle: "Predplatné spravuje váš dodávateľ",
    partnerManagedBody: "Krajiny tohto účtu nastavuje firma, cez ktorú ste účet dostali. O rozšírenie o ďalšie krajiny ju prosím požiadajte — tu ich aktivovať ani kupovať nemusíte.",
    title: "Predplatiť {country}",
    subtitle: "Vyberte obdobie. Platba cez App Store.",
    monthlyOpt: "Mesačne — {price}",
    yearlyOpt: "Ročne — {price}",
    cancel: "Zrušiť",
    success: "{country} aktivované ✓",
    failed: "Nákup zlyhal, skúste to znova.",
    unavailable: "Produkt momentálne nie je dostupný.",
    restore: "Obnoviť nákupy",
    restoreDone: "Nákupy obnovené",
    manage: "Spravovať predplatné",
    valueLine: "Upozornenia na verejné zákazky pre {country} — ihneď po vyhlásení.",
    monthly: "Mesačne",
    yearly: "Ročne",
    autoRenew: "Predplatné sa automaticky obnovuje, kým ho nezrušíte. Spravovať alebo zrušiť môžete v nastaveniach App Store.",
    webAlsoPossible: "Platiť môžete aj na webe veritra.io v Nastaveniach → Platby, kde dostanete množstevnú zľavu za ďalšie krajiny.",
    terms: "Obchodné podmienky (EULA)",
    privacy: "Ochrana osobných údajov",
  },
  onboardingFilter: {
    step_firma: "Firma",
    step_obory: "Odbory",
    step_uzemi: "Územie",
    step_velikost: "Veľkosť",
    step_shrnuti: "Zhrnutie",
    title_firma: "Vaša firma",
    title_obory: "Na aké zákazky dodávate?",
    title_uzemi: "Kde chcete zákazky?",
    title_velikost: "Aké veľké zákazky?",
    title_shrnuti: "Váš strážca zákaziek",
    intro_firma: "Z IČO sme dohľadali, čo o vašej firme vieme. Podľa toho predvyplníme filter – vy ho len potvrdíte.",
    intro_obory: "Predvybrali sme odbory podľa vašich predchádzajúcich zákaziek a činnosti. Odškrtnite, čo nechcete, alebo pridajte ďalšie.",
    intro_uzemi: "Kliknite na kraje, kde chcete dostávať zákazky. Bez výberu sledujeme celú krajinu.",
    intro_velikost: "Vyberte pásma hodnôt zákaziek, ktoré vás zaujímajú. Zákazky bez uvedenej hodnoty uvidíte vždy.",
    intro_shrnuti: "Takto bude strážca vyzerať. Čokoľvek môžete neskôr zmeniť v aplikácii.",
    stepsLabel: "Kroky sprievodcu",
    lookupFailed: "Dohľadanie sa nepodarilo. Pokračujte – filter nastavíte ručne.",
    saveFailed: "Filter sa nepodarilo uložiť. Skúste to prosím znova.",
    profileIncomplete: "Na spustenie skúšobnej verzie doplňte údaje o firme.",
    trialFailed: "Skúšobnú verziu sa nepodarilo spustiť. Skúste to prosím znova.",
    bandUpTo: "do {value}",
    bandFrom: "nad {value}",
    reasonTenders: "podľa vašich zákaziek ({n})",
    reasonTendersNoCount: "podľa vašich zákaziek",
    reasonContracts: "podľa vašich zmlúv v registri zmlúv",
    reasonRegister: "podľa predmetu činnosti v registri",
    reasonWeb: "podľa vášho webu",
    reasonDescription: "podľa vášho popisu",
    reasonEntryTender: "podľa zákazky, z ktorej ste prišli",
    industryRequired: "Vyberte aspoň jeden odbor, inak nebude čo sledovať.",
    noIndustries: "Zatiaľ žiadny",
    wholeCountry: "Celá krajina",
    anySize: "Bez obmedzenia veľkosti",
    allIndustries: "Všetky odbory",
    lookingUp: "Dohľadávame vašu firmu v registroch a v dátach o zákazkách…",
    lookingUpShort: "Hľadám…",
    companyId: "IČO {ico}",
    foundHistory: "Našli sme zákazky ({tenders}) a zmluvy ({contracts}) vašej firmy.",
    foundWeb: "Odbory sme odhadli podľa webu {domain}.",
    foundNoHistory: "Zákazky vašej firmy sme zatiaľ nenašli – pomôže krátky popis činnosti.",
    noCompany: "Bez IČO nevieme, čomu sa venujete. Napíšte to prosím pár slovami.",
    editCompany: "Upraviť údaje o firme",
    describe: "Čím sa vaša firma zaoberá?",
    describeOptional: "Chcete niečo upresniť? (nepovinné)",
    describePlaceholder: "Napr. staviame a opravujeme strechy, klampiarske práce, Žilinský kraj",
    suggest: "Navrhnúť odbory",
    suggestedIndustries: "Navrhnuté odbory",
    noSuggestedIndustries: "Odbory sme zatiaľ neodhadli – vyberte ich zo zoznamu.",
    showAllIndustries: "Vybrať ďalšie odbory",
    hideAllIndustries: "Skryť zoznam odborov",
    mapHint: "Farebne sú kraje, kde už máte zákazky; bodka označuje sídlo.",
    regionsLabel: "Regióny",
    regionsHint: "Bez výberu sledujeme celú krajinu.",
    band_s: "Malé",
    band_m: "Stredné",
    band_l: "Veľké",
    band_xl: "Najväčšie",
    sizeSelected: "Vybrané: {sizes}.",
    sizeAny: "Sledujeme zákazky všetkých veľkostí.",
    sizeFromHistory: "Predvybrali sme podľa hodnôt vašich predchádzajúcich zákaziek.",
    summaryIndustries: "Odbory",
    summaryRegion: "Územie",
    summarySize: "Veľkosť",
    edit: "Upraviť",
    previewLoading: "Počítame zákazky…",
    previewFailed: "Náhľad sa nepodarilo načítať, filter však funguje.",
    perWeek: "≈ {n} nových zákaziek týždenne",
    perWeekMore: "Viac ako {n} nových zákaziek týždenne",
    examples: "Príklady aktuálnych zákaziek:",
    deadline: "lehota {date}",
    noExamples: "Za posledné 4 týždne sme podľa tohto filtra nič nenašli. Skúste pridať odbory alebo kraje.",
    startTrial: "Spustiť 14-dňovú skúšobnú verziu",
    saveFilter: "Uložiť filter",
    saveAndPay: "Uložiť a pokračovať k platbe",
    starting: "Spúšťam…",
    continue: "Pokračovať",
    back: "Späť",
    skip: "Preskočiť",
    noCompanyMobile: "Napíšte pár slovami, čomu sa venujete – podľa toho navrhneme odbory.",
    selectedCount: "Vybrané: {n}",
  },
  onboardingCountries: {
    title: "Vyberte krajiny",
    subtitle: "Monitor zákaziek funguje pre 31 krajín. Vyberte tie, z ktorých chcete sledovať verejné zákazky.",
    trialNote: "Vyberte krajiny, ktoré chcete monitorovať. Kedykoľvek to môžete zmeniť v nastaveniach.",
    icoLabel: "IČO (voliteľné)",
    icoPlaceholder: "12345678",
    icoLoading: "Overujem v ARES…",
    icoNotFound: "IČO sa v ARES nenašlo.",
    icoHelp: "Vyplňte pre zálohovú faktúru (len ČR).",
    currencyLabel: "Mena",
    cycleLabel: "Cyklus",
    cycleMonthly: "Mesačne",
    cycleYearly: "Ročne −10 %",
    selectAll: "Vybrať všetky",
    deselectAll: "Zrušiť výber",
    alreadyActive: "Aktívne",
    notAvailable: "Už čoskoro",
    partialCoverage: "Čiastočné pokrytie",
    activeTendersCount: "{count} aktívnych zákaziek",
    requestCountry: "Požiadať o krajinu",
    requestSubmitted: "✓ Žiadosť odoslaná, ozveme sa vám",
    subscribe: "Predplatiť",
    requestToggle: "Nevidíte svoju krajinu? Požiadajte o jej pridanie →",
    requestHelper: "Napíšte nám, o ktorú krajinu ide (a poznámku, ak chcete) — zvážime to.",
    requestPlaceholder: "napr. Moldavsko, Albánsko, Srbsko…",
    requestSubmit: "Odoslať",
    requestCancel: "Zrušiť",
    requestSending: "Odosielam…",
    discountTier: "Zľava za viac krajín: {pct} %",
    summaryTitle: "Súhrn",
    summarySubtotal: "Medzisúčet",
    summaryDiscount: "Zľava {pct} %",
    summaryTotal: "Spolu",
    summaryAfterTrial: "Po skúšobnej verzii",
    countriesCount: "{count} krajín",
    pricePerMonth: "{price}/mesiac",
    pricePerYear: "{price}/rok",
    cta: "Pokračovať",
    ctaAddToTrial: "Pokračovať",
    ctaSkip: "Preskočiť",
    activating: "Ukladám…",
    activateFailed: "Uloženie zlyhalo. Skúste to znova.",
    addedNotice: "✓ Krajiny pridané. Ich zákazky sa čoskoro zobrazia.",
    payCard: "Zaplatiť kartou",
    payCardShort: "Kartou",
    payInvoice: "Zálohovou faktúrou",
    pay: "Zaplatiť",
    payChoiceTitle: "Ako chcete zaplatiť?",
    payConfirmTitle: "Pridanie krajín",
    payConfirmBody: "Krajiny {countries}: z uloženej karty sa strhne {amount}.",
    payCancel: "Zrušiť",
    paidNotice: "✓ Krajiny boli zaplatené a zapnuté.",
    invoiceNotice: "Zálohová faktúra bola vystavená. Nájdete ju v Nastaveniach v sekcii Platby.",
    payFailed: "Platbu sa nepodarilo spustiť. Skúste to znova.",
    addSelected: "Pridať",
    remove: "Odstrániť",
    reactivate: "Obnoviť",
    removeTitle: "Odstrániť krajinu",
    removeBody: "{country} zostáva monitorovaná do {date}, potom skončí. V ďalšom období nebude účtovaná.",
    removeBodyNoDate: "{country} bude odstránená z monitorovania. V ďalšom období nebude účtovaná.",
    removeConfirm: "Odstrániť",
    removeUntil: "Monitorovaná do {date}, potom skončí",
    removeScheduled: "Zrušenie naplánované",
    removedNotice: "✓ {country} skončí na konci obdobia a ďalej nebude účtovaná.",
    perMonth: "/mesiac",
    perYear: "/rok",
    footerNote: "Kedykoľvek to môžete zmeniť v nastaveniach.",
    backToSettings: "Späť na nastavenia",
    back: "Späť",
    unsavedTitle: "Neuložený výber",
    unsavedBody: "Vybrali ste nové krajiny, ktoré neboli uložené. Chcete sa aj tak vrátiť?",
    unsavedStay: "Zostať",
    unsavedDiscard: "Zahodiť a vrátiť sa",
  },
  companyLookup: {
    label: "Fakturačné údaje (firma)",
    countryLabel: "Vyberte krajinu",
    other: "Iná krajina",
    manualToggle: "Zadať ručne",
    useLookup: "Vyhľadať",
    searchPlaceholder: "Názov firmy alebo IČO",
    vatPlaceholder: "IČ DPH na overenie",
    viesVerified: "IČ DPH overené — vyplňte názov a adresu.",
    viesHint: "Overte IČ DPH cez VIES alebo prejdite na ručné zadanie.",
    idPlaceholder: "IČO / IČ DPH",
    taxIdPlaceholder: "IČO / daňové číslo",
    verify: "Overiť",
    notFound: "Firma sa nenašla — vyplňte ručne nižšie.",
    namePlaceholder: "Názov firmy",
    addressPlaceholder: "Sídlo",
  },
  onboardingProfile: {
    title: "Doplňte svoj profil",
    subtitle: "Pridajte základné kontaktné údaje. Kedykoľvek ich môžete upraviť v nastaveniach.",
    nameLabel: "Celé meno",
    namePlaceholder: "Jana Nováková",
    emailLabel: "E-mail",
    phoneLabel: "Telefón",
    phonePlaceholder: "+421 …",
    phoneOptional: "voliteľné",
    icoLabel: "IČO (voliteľné)",
    icoPlaceholder: "12345678",
    icoLoading: "Overujem v ARES…",
    icoNotFound: "IČO sa v ARES nenašlo.",
    icoHelp: "Vyplňte pre zálohovú faktúru (len ČR).",
    cta: "Pokračovať",
    saving: "Ukladám…",
    saveFailed: "Uloženie zlyhalo. Skúste to znova.",
    nameRequired: "Zadajte svoje meno.",
    phoneRequiredOauth: "Pri prihlásení cez Google/Apple je telefónne číslo povinné.",
    emailInvalid: "Neplatný formát e-mailu.",
    consentIntro: "Pre pokračovanie potrebujeme váš súhlas:",
    consentVopLabel: "Súhlasím s obchodnými podmienkami.",
    consentGdprLabel: "Súhlasím so spracovaním osobných údajov (GDPR).",
    consentRequiredError: "Pre pokračovanie zaškrtnite oba súhlasy.",
  },
  mfa: {
    titulek: "Potvrdenie prihlásenia",
    kde: "Prihlásenie: {prohlizec}",
    vyberte: "Vyberte číslo, ktoré vidíte na obrazovke.",
    nebylJsem: "Nebol som to",
    schvaleno: "Prihlásenie potvrdené.",
    zamitnuto: "Prihlásenie zamietnuté.",
    spatne: "To nie je správne číslo. Skúste to znova.",
    neplatna: "Výzva už neplatí.",
    zadna: "Žiadne prihlásenie nečaká na potvrdenie.",
    noveTitulek: "Potvrďte nové zariadenie",
    novePopis: "Na inom telefóne s aplikáciou Veritra potvrďte prihlásenie a vyberte toto číslo.",
    cekam: "Čakám na potvrdenie…",
    kodOdkaz: "Použiť záložný kód",
    kodPopis: "Zadajte jeden zo záložných kódov. Nové vytvoríte na veritra.io v nastaveniach účtu, v časti Zabezpečenie.",
    kodPole: "Záložný kód",
    kodPotvrdit: "Prihlásiť",
    kodSpatne: "Kód nesedí alebo už bol použitý.",
    vyprselo: "Platnosť vypršala. Prihláste sa znova.",
    zpet: "Späť na prihlásenie",
  },
  auth: {
    registerTitle: "Vytvoriť účet",
    registerSubtitle: "Začnite sledovať verejné zákazky",
    loginBtn: "Prihlásiť sa",
    loginSubtitle: "Vitajte späť",
    showPassword: "Zobraziť heslo",
    hidePassword: "Skryť heslo",
    passwordHint: "Aspoň 8 znakov.",
    openEmailApp: "Otvoriť e-mail",
    registerBtn: "Vytvoriť účet",
    name: "Meno",
    namePh: "Ján Novák",
    email: "E-mail",
    emailPh: "vas@email.sk",
    password: "Heslo",
    passwordPh: "Min. 8 znakov",
    consentVop: "Súhlasím s",
    termsLink: "obchodnými podmienkami",
    consentGdpr: "Súhlasím so",
    privacyLink: "spracovaním osobných údajov",
    toLogin: "Už máte účet? Prihlásiť sa",
    toRegister: "Nemáte účet? Vytvoriť",
    verifyTitle: "Overte svoj e-mail",
    verifyBody: "Poslali sme overovací odkaz na {email}. Kliknite naň a potom sa prihláste.",
    verifyGotIt: "Prejsť na prihlásenie",
    webBtn: "Prihlásiť cez web (Google/Apple)",
    webLoading: "Otváram…",
    errEmailInvalid: "Neplatný e-mail.",
    errPasswordShort: "Heslo musí mať aspoň 8 znakov.",
    errConsent: "Musíte súhlasiť s podmienkami.",
    errExists: "Účet s týmto e-mailom už existuje.",
    errInvalid: "Neplatný e-mail alebo heslo.",
    errNotVerified: "Najprv overte e-mail (skontrolujte schránku).",
    errNetwork: "Chyba siete. Skúste to znova.",
    errGeneric: "Niečo sa pokazilo. Skúste to znova.",
    orContinue: "alebo pokračujte cez",
    googleBtn: "Pokračovať s Google",
    clickwrapPrefix: "Pokračovaním súhlasíte s",
    clickwrapAnd: "a",
  },
  locale: { cs: "Čeština", en: "English", de: "Deutsch", sk: "Slovenčina", fr: "Français", it: "Italiano" },
};

const fr: Dict = {
  admin: ADMIN_EN,
  brand: { tagline: "Les appels d'offres d'Europe réunis" },
  guide: {
    title: "Guide Veritra",
    settingsRow: "Guide de l'application",
    settingsRowHint: "Un tour rapide des fonctions principales",
    next: "Suivant",
    back: "Retour",
    done: "Terminé",
    skip: "Passer",
    videoSoon: "Guide vidéo bientôt disponible",
    welcomeTitle: "Bienvenue sur Veritra 👋",
    welcomeBody:
      "Ravis de vous accueillir. Ce court guide vous présente l'essentiel — suivre les appels d'offres selon vos besoins.",
    trialTitle: "Vos 14 premiers jours sont gratuits",
    trialBody:
      "Essayez tout sans limites, puis continuez avec un abonnement selon les tarifs en vigueur.",
    agendaTitle: "Ce que le guide vous montre",
    orientationTitle: "Appels d'offres & filtres",
    orientationBody:
      "Dans l'onglet Appels d'offres, vous parcourez les marchés correspondant à vos filtres — par pays, secteur, mots-clés ou montant. Ajoutez une étoile aux plus intéressants, masquez les autres. Veritra apprend de vos réactions et affine la sélection.",
    emailDigestTitle: "Résumé par e-mail",
    emailDigestBody:
      "Activez le résumé par e-mail pour un filtre et les nouveaux marchés correspondants arriveront directement dans votre boîte de réception.",
    aiAnalysisTitle: "Analyse IA du marché",
    aiAnalysisBody:
      "Lancez une analyse IA depuis le détail d'un marché — elle résume le cahier des charges, signale les risques et évalue la pertinence pour votre entreprise. La première analyse est gratuite.",
    subscriptionTitle: "Profil d'entreprise & abonnement",
    subscriptionBody:
      "Complétez votre profil d'entreprise (numéro d'identification, secteur, références) pour des analyses IA plus précises. Vous gérez l'abonnement et les pays suivis dans les Paramètres.",
  },
  authLanding: {
    subtitle: "Connectez-vous à votre compte.",
    loginBtn: "Se connecter",
    errorGeneric: "Échec de la connexion. Veuillez réessayer.",
    errorNetwork: "Impossible de se connecter au serveur.",
  },
  login: {
    title: "Se connecter",
    emailLabel: "E-mail",
    emailPlaceholder: "vous@exemple.com",
    passwordLabel: "Mot de passe",
    passwordPlaceholder: "Votre mot de passe",
    submit: "Se connecter",
    submitting: "Connexion…",
    or: "ou",
    noAccount: "Pas de compte ?",
    register: "S'inscrire",
    forgotPassword: "Mot de passe oublié ?",
    errorInvalid: "E-mail ou mot de passe incorrect.",
    errorAccount: "Le compte n'est pas actif.",
    errorGeneric: "Échec de la connexion.",
    errorNetwork: "Erreur réseau. Veuillez réessayer.",
  },
  forgotPassword: {
    title: "Mot de passe oublié",
    subtitle: "Saisissez l'e-mail de votre compte. Nous vous enverrons un lien pour définir un nouveau mot de passe.",
    emailLabel: "E-mail",
    emailPlaceholder: "vous@exemple.com",
    submit: "Envoyer le lien",
    submitting: "Envoi…",
    successTitle: "Terminé",
    successBody: "Si un compte existe pour cet e-mail, nous venons d'envoyer un lien de réinitialisation du mot de passe. Vérifiez votre boîte de réception.",
    backToLogin: "Retour à la connexion",
    errorEmailInvalid: "Format d'e-mail invalide.",
    errorGeneric: "Une erreur s'est produite. Veuillez réessayer.",
  },
  register: {
    title: "Créer un compte",
    nameLabel: "Nom",
    namePlaceholder: "Jean Dupont",
    emailLabel: "E-mail",
    emailPlaceholder: "vous@exemple.com",
    passwordLabel: "Mot de passe (8 caractères min.)",
    passwordPlaceholder: "Votre mot de passe",
    consentVopPre: "J'accepte les",
    consentVopLink: "Conditions générales d'utilisation.",
    consentGdprPre: "J'accepte le",
    consentGdprLink: "traitement des données personnelles",
    consentGdprTail: "conformément au RGPD.",
    submit: "Créer un compte",
    submitting: "Inscription…",
    haveAccount: "Vous avez déjà un compte ?",
    loginLink: "Se connecter",
    successTitle: "Vérifiez votre e-mail",
    successBody:
      "Nous avons envoyé un lien de vérification à {email}. Cliquez dessus, puis revenez dans l'application.",
    successCta: "Retour à la connexion",
    successCheckBtn: "J'ai confirmé – se connecter",
    successCheckBtnLoading: "Connexion…",
    successNotVerified: "E-mail pas encore vérifié. Vérifiez votre boîte de réception.",
    errorDefault: "Échec de l'inscription.",
    errorNetwork: "Erreur réseau. Veuillez réessayer.",
  },
  profileComplete: {
    title: "Complétez votre profil",
    subtitle: "Nous avons besoin de votre téléphone et du numéro d'identification de votre entreprise pour un accès complet. Cela ne prend qu'une minute.",
    phoneLabel: "Téléphone",
    phonePlaceholder: "777 123 456",
    countryLabel: "Pays de l'entreprise",
    countryPlaceholder: "Sélectionnez un pays",
    icoLabel: "Numéro d'identification / SIREN",
    icoPlaceholder: "12345678",
    lookupSearching: "Recherche de l'entreprise dans le registre…",
    lookupNotFound: "Aucune entreprise trouvée avec ce numéro d'identification.",
    lookupError: "Échec de la recherche dans le registre : {message}",
    submit: "Continuer",
    submitting: "Enregistrement…",
    signOut: "Se déconnecter et revenir à la connexion",
    error: "Échec de l'enregistrement. Veuillez réessayer.",
  },
  nakupniSystem: {
    tabZakazky: "Marchés",
    tabSystemy: "Systèmes d'acquisition (SAD)",
    badgeDns: "Système d'acquisition",
    badgeKvalifikace: "Système de qualification",
    badgeVyzva: "Marché dans un système d'acquisition",
    prihlasitDo: "candidatures jusqu'au {date}",
    prihlasitPrubezne: "candidatures à tout moment",
    prvniLhuta: "premier délai {date}",
    infoDns: "Système d'acquisition dynamique : il est possible de candidater pendant toute sa durée.",
    infoKvalifikace: "Système de qualification : il est possible de candidater pendant toute sa durée.",
    infoPrvniMinula: "Le premier délai de candidature était le {date}.",
    infoPrvniBude: "Le premier délai de candidature est le {date} ; il reste possible de candidater ensuite.",
    vyzvaInfo: "Marché passé dans un système d'acquisition dynamique. Seuls les fournisseurs admis dans le système peuvent remettre une offre.",
    vyzvaSystem: "Voir le système d'acquisition",
    vyzvyNadpis: "Marchés ouverts dans ce système",
    vyzvyPozn: "Seuls les fournisseurs admis peuvent remettre une offre.",
    platiDo: "Candidatures jusqu'au",
  },
  matches: {
    title: "Appels d'offres",
    starredTab: "Favoris",
    starredCounter: "Favoris · {count}",
    starredEmptyTitle: "Aucun appel d'offres en favori",
    starredEmptyBody: "Appuyez sur l'icône étoile d'un appel d'offres dans la liste.",
    excludedTab: "Exclus",
    excludedCounter: "Exclus · {count}",
    excludedEmptyTitle: "Aucun appel d'offres exclu",
    excludedEmptyBody: "Les appels d'offres que vous balayez vers le bas sont enregistrés ici. Vous pouvez les restaurer à tout moment.",
    noCountriesTitle: "Aucun pays sélectionné pour l'instant",
    noCountriesBody: "Choisissez les pays à suivre dans les paramètres.",
    viewSwitchStarred: "☆ Favoris",
    viewSwitchExcluded: "👎 Exclus",
    viewSwitchChanges: "🔔 Modifs",
    changesTab: "Modifications",
    changesEmptyTitle: "Aucune modification",
    changesEmptyBody: "Vous verrez ici ce qui a changé dans vos marchés suivis : report de délai, nouveaux documents, annulation ou résultat.",
    changesToday: "Aujourd'hui",
    changesYesterday: "Hier",
    changesUnavailable: "Ce marché n'est plus disponible.",
    counterAll: "Tous les résultats · {count}",
    counterFilter: "{filter} · {count}",
    filterAll: "Tous les appels d'offres",
    filterPickerTitle: "Filtres",
    filterPickerEmpty: "Aucun filtre pour l'instant. Créez votre premier filtre.",
    filterAdd: "Nouveau filtre",
    matchesSearchPlaceholder: "Rechercher des appels d'offres…",
    adHocTitle: "Filtre ponctuel",
    adHocClear: "Effacer",
    adHocApply: "Appliquer",
    filterFormEditTitle: "Modifier le filtre",
    filterFormName: "Nom",
    filterFormNamePlaceholder: "Mon filtre",
    filterFormStep1: "Nommez votre filtre",
    filterFormStep2: "Que faut-il rechercher ?",
    filterFormStep3: "Valeur de l'appel d'offres",
    filterFormStep4: "Régions",
    filterFormStep5: "Pouvoir adjudicateur (optionnel)",
    filterFormZadavatelAll: "Tous les pouvoirs adjudicateurs",
    filterFormZadavatelSearch: "Rechercher par nom ou IČO…",
    filterFormZadavatelEmpty: "Saisissez un nom ou un IČO (min. 2 car.)",
    filterFormZadavatelNoResults: "Aucun pouvoir adjudicateur trouvé",
    filterFormModeKeywords: "Mots",
    filterFormModeIndustry: "Catégories",
    filterFormModeCpv: "CPV",
    filterFormPickEmpty: "Aucun — appuyez pour choisir",
    filterFormPickCount: "{count} sélectionné(s) — appuyez pour modifier",
    filterFormKeywords: "Mots-clés",
    filterFormKeywordsHelp: "Recherche dans le titre et la description. Plusieurs mots — correspond si l'un d'eux est présent.",
    filterFormKeywordsPlaceholder: "Ajouter un mot-clé…",
    filterFormRegions: "Régions",
    filterFormAllRegions: "Toutes les régions",
    filterRegionsWholeCountry: "Tout le pays",
    filterRegionsWholeCountryOnly: "Cette source ne fournit pas de régions — vous surveillez tout le pays.",
    filterFormValueRange: "Valeur estimée (EUR)",
    filterFormValueAny: "Indifférent",
    filterFormMinPlaceholder: "De",
    filterFormMaxPlaceholder: "À",
    filterFormEmailDigest: "E-mail quotidien des nouveaux résultats",
    filterFormEmailDigestHelp: "Une fois par jour, vous recevrez un e-mail avec les appels d'offres de ce filtre.",
    filterFormStrict: "Mode strict",
    filterFormStrictHelp: "Moins de bruit : le secteur vient uniquement des codes publiés par l'acheteur et les mots-clés l'affinent. Moins d'appels d'offres.",
    filterFormSave: "Enregistrer",
    filterFormSaving: "Enregistrement…",
    filterFormDelete: "Supprimer le filtre",
    filterFormDeleting: "Suppression…",
    filterFormConfirmDeleteTitle: "Supprimer le filtre ?",
    filterFormConfirmDeleteBody: "Le filtre « {name} » sera supprimé, y compris l'historique des correspondances.",
    filterFormErrName: "Saisissez un nom de filtre.",
    filterFormErrSave: "Échec de l'enregistrement.",
    filterFormNotFound: "Filtre introuvable.",
    deadline: "Échéance {date}",
    emptyTitle: "Aucun nouvel appel d'offres",
    newBatchBanner: "Nouveaux marchés uniquement ({count})",
    newBatchShowAll: "Tout afficher",
    noFilterTitle: "Vous n'avez pas encore de filtre",
    noFilterBody: "Sans filtre, vous ne recevrez pas d'alertes sur les nouveaux marchés. Choisissez les secteurs et les régions qui vous intéressent.",
    noFilterCta: "Créer un filtre",
    relayTitle: "À quelle adresse devons-nous écrire ?",
    relayBody: "Vous vous êtes connecté via Apple avec une adresse masquée. Elle ne fait que transférer le courrier et le perd souvent en route — y compris la vérification du compte et le récapitulatif quotidien.",
    relayPlaceholder: "nom@entreprise.fr",
    relayHint: "Elle deviendra l'adresse principale du compte et recevra un lien de vérification. Vous pourrez continuer à vous connecter via Apple.",
    relaySave: "Enregistrer l'adresse",
    relaySaveFailed: "L'adresse n'a pas pu être enregistrée. Veuillez réessayer.",
    relaySkip: "Passer",
    relayTaken: "Cette adresse appartient déjà à un autre compte. Veuillez en saisir une autre.",
    relaySent: "C'est fait. Nous avons envoyé un lien de vérification à {email}.",
    emptyBody: "Lorsqu'un nouvel appel d'offres correspondra à vos filtres, il apparaîtra ici.",
    loadingTitle: "Recherche d'appels d'offres…",
    loadingBody: "Sélection des meilleures correspondances pour vos critères.",
    errorTitle: "Chargement impossible",
    errorBody: "Essayez de tirer pour actualiser.",
  },
  matchDetail: {
    headerLabel: "Appel d'offres",
    deadlineLabel: "Date limite de soumission",
    valueLabel: "Valeur estimée",
    valueFromDocs: "du dossier",
    valueFromDocsHint: "L’acheteur n’a pas indiqué la valeur dans l’avis ; nous l’avons lue dans le dossier de consultation.",
    publishedLabel: "Publié",
    regionLabel: "Région",
    cpvLabel: "CPV",
    typeLabel: "Type de procédure",
    filterLabel: "Filtre",
    cta: "Ouvrir sur le portail →",
    notFoundTitle: "Appel d'offres introuvable",
    notFoundBody: "Ouvrez la liste et réessayez — tirer pour actualiser peut aider.",
    back: "Retour",
    title: "Appel d'offres",
    descLabel: "Description",
    documentsLabel: "Documents ({count})",
    docsOnPortal: "Les pièces jointes sont téléchargeables sur le portail de l'acheteur.",
    docsOnPortalLogin: "Les pièces jointes sont téléchargeables après connexion sur le portail de l'acheteur.",
    btnEmail: "Envoyer par e-mail",
    btnOpenPortal: "Ouvrir le portail",
    icoLine: "N° d'identification {ico}",
    emailSentTitle: "Envoyé",
    emailSentBody: "Récapitulatif envoyé à {email}.",
    errorTitle: "Erreur",
    emailFailed: "Échec de l'envoi de l'e-mail.",
    reportInvalidBtn: "Signaler un appel d'offres invalide",
    reportInvalidConfirmTitle: "Signaler cet appel d'offres comme invalide ?",
    reportInvalidConfirmBody: "Nous transmettrons votre retour à notre équipe pour examen. Si vous avez plus d'informations, vous pouvez les ajouter dans l'onglet Retours.",
    reportInvalidDetailPlaceholder: "Décrivez le problème (facultatif)…",
    reportInvalidConfirmYes: "Signaler",
    reportInvalidConfirmNo: "Annuler",
    reportInvalidSent: "Signalement envoyé. Merci !",
    reportInvalidFailed: "Échec du signalement. Réessayez plus tard.",
    btnAiAnalysis: "Analyse IA",
    btnAiDocPrep: "Documents IA",
    aiSectionLabel: "Outils IA",
    translateBtn: "🌐 Traduire",
    translateOriginal: "Original",
    translateTranslated: "Traduction",
    translateNote: "Traduction automatique. Source : {portal}. Seul le texte original publié par l'acheteur fait foi.",
    translateFreeLeft: "Il reste {count} traductions gratuites ce mois-ci",
    translatePriceHint: "Traduction pour {price} depuis votre crédit IA",
    translateFailed: "La traduction a échoué, veuillez réessayer.",
    translatePending: "La traduction est en préparation et est généralement prête en quelques minutes.",
    translateInsufficientTitle: "Crédit insuffisant",
    translateInsufficientBody: "Crédit IA insuffisant pour la traduction. Rechargez-le sur veritra.io dans Paramètres.",
  },
  aiAnalysis: {
    profileLabel: "Société",
    profilePicked: "L'IA a choisi le profil {label} : {reason}",
    switchPaidTitle: "Changer de société ?",
    switchPaidBody: "L'analyse est déjà en cours — le changement lance une nouvelle analyse (débitée du crédit sauf analyse gratuite restante).",
    switchBtn: "Changer",
    title: "Analyse IA de l'appel d'offres",
    errorTitle: "Erreur",
    balance: "Crédit : {amount} {currency}",
    firstFree: "Première analyse gratuite",
    profileRequiredTitle: "Lancer l'analyse avec un profil d'entreprise ?",
    profileRequiredBody: "Vous pouvez lancer l'analyse tout de suite. Avec un profil d'entreprise, elle sera plus précise — l'IA saura ce que vous savez faire et ce qui vous manque pour ce marché.",
    profileRequiredCta: "Configurer le profil",
    profileRequiredWithout: "Lancer sans profil",
    emptyHint: "Demandez à l'IA la pertinence, les risques ou les exigences. Après l'échange, générez une évaluation PDF.",
    analyzing: "Analyse du marché…",
    progressDownloading: "Téléchargement des documents du marché…",
    progressFetch: "Téléchargement de {name}…",
    progressRead: "Lecture de {name}…",
    progressUnzip: "Décompression des pièces jointes…",
    jumpToLatest: "Aller à la fin",
    inputPlaceholder: "Écrire un message…",
    send: "Envoyer",
    reportBtn: "Générer l'évaluation PDF",
    insufficientTitle: "Crédit insuffisant",
    insufficientBody: "Rechargez votre crédit IA sur veritra.io et réessayez.",
    streamFailedBody: "L'analyse a été interrompue. Veuillez réessayer.",
    aiUnavailableBody: "Le service d'IA est temporairement indisponible. Veuillez réessayer plus tard.",
    retry: "Réessayer",
    errorReported: "Le problème a été signalé automatiquement, nous travaillons à le résoudre.",
    pdfBtn: "PDF",
    pdfMenuTitle: "PDF de l'analyse",
    pdfEmailOption: "Générer et envoyer par e-mail",
    pdfDownloadOption: "Générer et télécharger",
    pdfEmailSentTitle: "Envoyé",
    pdfEmailSentBody: "Nous avons envoyé le PDF à {email}.",
    topUpWeb: "Recharger sur veritra.io",
  },
  errorScreen: {
    title: "Une erreur s'est produite",
    body: "Impossible de charger les données. Vérifiez votre connexion et réessayez.",
    retry: "Réessayer",
  },
  docPrep: {
    profileLabel: "Société",
    title: "Préparation IA des documents",
    errorTitle: "Erreur",
    identityRequiredTitle: "Identité de l'entreprise requise",
    identityRequiredBody: "La préparation des documents nécessite l'identité de votre entreprise (IČO, ARES, banque, contact, signataire). Configurez-la dans les Réglages.",
    identityRequiredCta: "Configurer l'identité",
    noDocs: "Cet appel d'offres n'a pas de documents à traiter.",
    analyzeBtn: "Analyser les documents",
    analyzeHint: "L'IA lit le dossier de consultation et propose quels documents sont requis et lesquels elle peut générer.",
    analyzing: "Analyse…",
    balance: "Crédit : {amount} {currency}",
    firstFree: "Première préparation gratuite",
    deadline: "Date limite",
    submission: "Dépôt",
    signature: "Signature",
    vat: "TVA",
    docsLabel: "Documents requis",
    classGenerate: "Nous générons",
    classFill: "Nous remplissons le modèle",
    classUpload: "À fournir par vous",
    classExtra: "Requis en plus",
    warnings: "Avertissements",
    qualificationLabel: "Qualification",
    qualGcp: "Générer la déclaration",
    qualOwn: "Je fournis la mienne",
    priceLabel: "Prix de l'offre (HT)",
    priceAmount: "Saisir un montant",
    pricePlaceholder: "Laisser vide",
    priceInputPlaceholder: "Prix HT",
    generateBtn: "Générer les documents",
    generating: "Génération…",
    filesLabel: "Fichiers générés",
    pending: "En préparation",
    download: "Télécharger",
    uploadOnWeb: "Vous fournissez ce document sur veritra.io.",
    insufficientTitle: "Crédit insuffisant",
    insufficientBody: "Rechargez votre crédit IA sur veritra.io et réessayez.",
    topUpWeb: "Recharger sur veritra.io",
  },
  aiShare: {
    btnOpen: "Ouvrir dans un assistant IA",
    sheetTitle: "Ouvrir l'appel d'offres dans l'IA",
    sheetHint: "L'assistant choisi reçoit un lien vers le dossier (données, documents, profil d'entreprise) et l'analyse immédiatement.",
    includeProfile: "Joindre le profil d'entreprise",
    preparing: "Préparation du dossier…",
    preparingDocs: "Téléchargement des pièces {cached}/{total}…",
    opening: "Ouverture de {name}…",
    copiedHint: "La consigne est aussi dans le presse-papiers — collez-la si l'assistant ne la préremplit pas.",
    copyPrompt: "Copier seulement la consigne",
    copied: "Copié dans le presse-papiers",
    noPrefill: "{name} ne peut pas reprendre la consigne depuis un lien. Elle est dans le presse-papiers — collez-la dans le chat.",
    errorTitle: "Impossible de préparer le dossier",
    cancel: "Annuler",
    settingsRow: "Assistants IA",
    settingsRowHint: "ChatGPT, Claude, Gemini… et connecteur MCP",
    screenTitle: "Assistants IA",
    defaultProvider: "Assistant par défaut",
    defaultProviderHint: "Utilisé directement en touchant « Ouvrir dans un assistant IA ». Sans défaut, le choix s'affiche toujours.",
    askEveryTime: "Toujours demander",
    includeProfileHint: "Le profil de votre entreprise est ajouté au dossier pour que l'IA évalue la pertinence. Le lien est protégé par un code aléatoire et valable 7 jours.",
    promptTitle: "Consigne personnalisée",
    promptHint: "Texte du premier message à l'assistant. {url} est remplacé par le lien du dossier. Vide = analyse par défaut (concurrence, produit, pertinence).",
    promptPlaceholder: "Garder la consigne par défaut",
    save: "Enregistrer",
    saved: "Enregistré",
    mcpTitle: "Connecteur pour Claude et ChatGPT (MCP)",
    mcpHint: "Ajoutez Veritra comme connecteur : dans Claude Paramètres → Connecteurs → Ajouter personnalisé, dans ChatGPT Paramètres → Connecteurs → Créer. Collez l'adresse ci-dessous et connectez-vous avec votre compte Veritra. L'assistant pourra chercher vos correspondances et lire les documents.",
    mcpCopy: "Copier l'adresse",
    linksTitle: "Liens émis",
    linksHint: "Chaque lien mène au dossier d'un appel d'offres. Révoquez-le si vous ne voulez plus le laisser accessible.",
    linksEmpty: "Aucun lien pour l'instant.",
    linkActive: "valable jusqu'au {date}",
    linkRevoked: "révoqué",
    linkExpired: "expiré",
    linkOpens: "ouvert {count}×",
    revoke: "Révoquer",
    revokeConfirm: "Révoquer ce lien ? L'assistant ne pourra plus ouvrir le dossier.",
    loadFailed: "Impossible de charger les paramètres.",
  },
  companyProfiles: {
    menuLabel: "Profils de société",
    menuHint: "Plusieurs sociétés sur un compte",
    screenTitle: "Profils de société",
    addBtn: "Ajouter une société",
    addNote: "Chaque profil est une société distincte avec son propre profil IA et identité de soumission. La création IA d'un profil supplémentaire est débitée du crédit.",
    labelPlaceholder: "Nom de la société",
    icoPlaceholder: "SIREN",
    createBtn: "Créer",
    defaultBadge: "par défaut",
    setDefault: "Définir par défaut",
    rename: "Renommer",
    renameTitle: "Nouveau nom du profil",
    deleteBtn: "Supprimer",
    deleteConfirmTitle: "Supprimer le profil ?",
    deleteConfirmBody: "L'historique des analyses sera conservé.",
    cancelBtn: "Annuler",
    lastProfileError: "Le dernier profil ne peut pas être supprimé.",
    limitError: "Nombre maximum de profils atteint.",
    profileRow: "Profil de société (IA)",
    identityRow: "Identité de soumission",
    identityMissing: "identité manquante",
  },
  companyProfile: {
    menuLabel: "Profil d'entreprise (IA)",
    menuHint: "Base pour l'analyse IA des offres",
    screenTitle: "Profil d'entreprise",
    errorTitle: "Erreur",
    noIcoTitle: "IČO requise d'abord",
    noIcoBody: "Pour le profil d'entreprise, renseignez d'abord l'IČO dans les informations de facturation.",
    noIcoCta: "Renseigner l'IČO",
    intro: "Le profil d'entreprise (description, références, domaines) aide l'IA à évaluer la pertinence des offres. Générez-le automatiquement et modifiez-le si besoin.",
    generateBtn: "Générer le profil",
    regenerate: "Régénérer le profil",
    generating: "Génération…",
    scanProgress: "Recherche dans le registre des contrats — {months} mois · {found} contrats trouvés",
    analyzing: "Analyse des contrats et des sources publiques, création du profil…",
    generateHint: "L'IA construit le profil à partir de l'IČO et de sources publiques. Vous pouvez le modifier ensuite.",
    mdLabel: "Profil d'entreprise",
    mdPlaceholder: "Description, domaines, références…",
    saveBtn: "Enregistrer le profil",
    savedTitle: "Enregistré",
    savedBody: "Profil d'entreprise enregistré.",
    advancedWeb: "Avancé (chat, recherche) sur veritra.io",
  },
  bidIdentity: {
    menuLabel: "Identité pour les offres",
    menuHint: "Données pour la page de garde et les documents",
    screenTitle: "Identité de l'entreprise",
    errorTitle: "Erreur",
    savedTitle: "Enregistré",
    savedBody: "Identité de l'entreprise enregistrée.",
    noIcoTitle: "IČO requise d'abord",
    noIcoBody: "Pour l'identité, renseignez d'abord l'IČO dans les informations de facturation.",
    noIcoCta: "Renseigner l'IČO",
    complete: "Complète",
    incomplete: "Incomplète",
    aresBtn: "Charger depuis ARES",
    aresHint: "Remplit le nom, l'adresse, le n° de TVA, les dirigeants, le mode de représentation et — si disponibles publiquement — le compte bancaire (registre TVA) et l'ID de la boîte de données.",
    bankLabel: "Compte bancaire",
    dataBoxLabel: "Boîte de données",
    contactLabel: "Personne de contact",
    contactName: "Nom",
    contactEmail: "E-mail",
    contactPhone: "Téléphone",
    signatoryLabel: "Signataire",
    signatoryName: "Nom",
    signatoryFunction: "Fonction",
    signatoryEmpty: "Chargez depuis ARES ou ajoutez des personnes manuellement.",
    signatoryPerson: "Personne",
    addSignatory: "Ajouter une personne",
    remove: "Supprimer",
    modeSole: "Seul",
    modeJoint: "Conjoint",
    saveBtn: "Enregistrer l'identité",
  },
  settings: {
    title: "Paramètres",
    signedInAs: "Connecté en tant que",
    tenderTitles: "Titres des marchés",
    tenderTitlesTranslated: "Traduction affichée (touchez pour l'original)",
    tenderTitlesOriginal: "Original affiché (touchez pour la traduction)",
    sectionAccount: "Compte",
    sectionAccountHint: "Déconnexion, export des données, suppression du compte",
    accountEmail: "E-mail",
    accountName: "Nom",
    profileBillingEmailLabel: "E-mail de facturation",
    profileBillingEmailHint: "S'il diffère de l'e-mail de connexion, les factures sont envoyées aux deux.",
    signOut: "Se déconnecter",
    back: "Retour",
    searchPlaceholder: "Rechercher…",
    signOutConfirmTitle: "Se déconnecter",
    signOutConfirmBody: "Voulez-vous vraiment vous déconnecter ?",
    cancel: "Annuler",
    confirm: "Se déconnecter",
    profileTitle: "Profil",
    accountTitle: "Compte",
    appearancePillSystem: "AUTO",
    appearancePillLight: "CLAIR",
    appearancePillDark: "SOMBRE",
    appearanceTitle: "Apparence",
    appearanceSystem: "Système",
    appearanceLight: "Clair",
    appearanceDark: "Sombre",
    sectionNotifications: "Notifications",
    sectionNotificationsHint: "Push, résumé par e-mail, marketing",
    sectionSecurity: "Sécurité",
    sectionSecurityHint: "Changer le mot de passe",
    sectionBilling: "Abonnement",
    sectionBillingHint: "Forfait, facturation, abonnement",
    sectionCountries: "Abonnement",
    sectionCountriesHint: "Gérer l'abonnement et les pays",
    countriesTitle: "Abonnement",
    sectionFeedback: "Retours",
    sectionFeedbackHint: "Signaler un bug, suggérer une amélioration, appel d'offres manquant",
    sectionWhatsapp: "WhatsApp",
    sectionWhatsappHint: "Écrivez-nous directement sur WhatsApp",
    exportTitle: "Recevoir mes données par e-mail",
    exportSubtitle: "Nous vous enverrons un instantané JSON de votre compte (RGPD art. 15/20) en pièce jointe à votre e-mail.",
    exportButton: "Envoyer l'e-mail des données",
    exporting: "Envoi…",
    exportError: "Échec de l'envoi de l'export.",
    exportSentMessage: "E-mail d'export envoyé à {email}.",
    deactivateTitle: "Désactiver le compte",
    deactivateSubtitle: "La connexion sera bloquée, mais vos données sont conservées. Vous pouvez réactiver le compte via un lien envoyé par e-mail.",
    deactivateButton: "Désactiver le compte",
    deleteTitle: "Supprimer le compte",
    deleteSubtitle: "Supprime définitivement les données personnelles. Les pièces comptables (factures) sont conservées conformément à la loi.",
    deleteButton: "Supprimer le compte",
    cancelTitleDeactivate: "Confirmer la désactivation",
    cancelTitleDelete: "Confirmer la suppression",
    cancelWarnAccessLost: "Vous perdrez l'accès à l'application et au site web.",
    cancelWarnSubRunsToEnd: "L'abonnement actif continuera jusqu'à la fin de la période payée.",
    cancelWarnNoRefund: "Aucun remboursement.",
    cancelWarnDataDeleted: "Les données personnelles seront anonymisées et supprimées.",
    cancelWarnAccountingKept: "Les pièces comptables (factures) sont conservées conformément à la loi.",
    cancelWarnDataKept: "Vos données sont conservées au cas où vous réactiveriez le compte.",
    cancelIntentDeactivate: "Je comprends et je souhaite désactiver mon compte.",
    cancelIntentDelete: "Je comprends et je souhaite supprimer définitivement mon compte.",
    cancelSendCode: "Envoyer le code de vérification",
    cancelSending: "Envoi…",
    cancelEmailSent: "E-mail envoyé",
    cancelEmailSentBody: "Nous avons envoyé un code de 8 caractères à {email}. Valable 30 minutes.",
    cancelCodeLabel: "Code de vérification",
    cancelCodePlaceholder: "XXXX-XXXX",
    cancelConfirm: "Confirmer",
    cancelConfirming: "Confirmation…",
    cancelResend: "Renvoyer",
    cancelDoneDeactivate: "Compte désactivé. Déconnexion…",
    cancelDoneDelete: "Compte supprimé. Déconnexion…",
    cancelErrorGeneric: "Une erreur s'est produite. Veuillez réessayer.",
    billingTitle: "Abonnement",
    billingPlanLabel: "Forfait",
    billingStateLabel: "Statut",
    billingCycleLabel: "Cycle",
    billingTrialEndsLabel: "Fin de l'essai",
    billingPaidUntilLabel: "Payé jusqu'au",
    billingPlanFree: "Gratuit",
    billingPlanPaid: "Forfait payant",
    billingStateTrial: "Essai",
    billingStateActive: "Actif",
    billingStatePastDue: "Paiement en retard",
    billingStateSuspended: "Suspendu",
    billingStateCanceled: "Résilié",
    billingCycleMonthly: "Mensuel",
    billingCycleYearly: "Annuel",
    billingCancelNotice: "L'abonnement prendra fin à la fin de la période en cours.",
    billingManageOnWeb: "Gérer sur le web",
    billingManageOnWebHint: "Les changements de forfait, de paiement et les factures ne sont actuellement disponibles que dans le tableau de bord web.",
    billingUpgradeCta: "Améliorer le forfait",
    billingNotSet: "Non défini",
    billingProfileSection: "Coordonnées de facturation",
    billingProfileCompany: "Entreprise",
    billingProfileManualToggle: "Saisir manuellement",
    billingProfileName: "Nom de l'entreprise",
    billingProfileIco: "Numéro d'identification",
    billingProfileDic: "Numéro de TVA",
    billingProfileAddress: "Adresse",
    billingProfileEmail: "E-mail pour les factures",
    billingModeSection: "Mode de paiement",
    billingModeCard: "Carte",
    billingModeInvoice: "Facture",
    billingCycleSection: "Cycle de facturation",
    billingCardSection: "Carte de paiement",
    billingCardConnect: "Connecter une carte",
    billingCardConnecting: "Ouverture du paiement…",
    billingCardDisconnect: "Déconnecter la carte",
    billingCardExp: "Expire {month}/{year}",
    billingProformaSection: "Facture proforma",
    billingProformaGenerate: "Émettre une proforma",
    billingProformaGenerating: "Émission…",
    billingProformaRegenerate: "Régénérer la proforma",
    billingProformaDelete: "Annuler",
    billingProformaActive: "Proforma active : {number} ({amount})",
    billingProformaConfirmDelete: "Vraiment annuler la proforma actuelle ?",
    billingProformaConfirmRegenerate: "Nous annulerons la proforma actuelle et en émettrons une nouvelle. Continuer ?",
    billingInvoicesSection: "Factures",
    billingInvoicesEmpty: "Aucune facture pour l'instant.",
    billingInvoicesOpenPdf: "Ouvrir le PDF",
    billingInvoicesOpening: "Ouverture…",
    billingInvoicesKindProforma: "Proforma",
    billingInvoicesKindTax: "Document fiscal",
    billingInvoicesConfirmDelete: "Annuler la facture proforma {number} ?",
    billingInvoicesDeleting: "Annulation…",
    billingServicesSection: "Services actifs",
    billingAddCountry: "Ajouter un autre pays",
    billingServicesEmpty: "Aucun service actif.",
    billingServiceCancel: "Annuler le renouvellement automatique",
    billingServiceReactivate: "Activer",
    billingServiceCanceled: "Renouvellement automatique désactivé",
    billingServicePriceMonthly: "{price} / mois HT",
    billingServicePriceYearly: "{price} / an HT",
    billingServiceDeactivate: "Désactiver",
    billingServiceDeactivateConfirmTitle: "Désactiver le service ?",
    billingServiceDeactivateConfirmBody: "Vous perdrez immédiatement l'accès aux appels d'offres et aux notifications. Si votre période d'essai ou payée est encore en cours, vous pouvez réactiver à tout moment.",
    billingServiceDeactivateCancel: "Annuler",
    billingServiceDeactivateConfirm: "Désactiver",
    billingServiceTrialEnds: "Essai jusqu'au {date}",
    billingServicePaidUntil: "Payé jusqu'au {date}",
    billingCheckoutOpening: "Ouverture du paiement sécurisé Stripe…",
    billingCheckoutFailed: "Échec de l'ouverture du paiement.",
    billingDeepLinkSuccess: "Paiement effectué. Actualisation…",
    billingDeepLinkCancel: "Paiement annulé.",
    billingSavingProfile: "Enregistrement…",
    billingProfileSavedToast: "Coordonnées de facturation enregistrées.",
    billingSaveFailed: "Échec de l'enregistrement.",
    serviceLeads: "Appels d'offres publics",
    servicePricing: "API de tarification",
    serviceProcurement: "Achats",
    serviceManagement: "API de gestion",
    securityTitle: "Sécurité",
    passwordTitleChange: "Changer le mot de passe",
    passwordTitleSet: "Définir un mot de passe",
    passwordSubtitleSet: "Ce compte n'a pas encore de mot de passe (vous vous connectez via OAuth). Définir un mot de passe vous permet aussi de vous connecter par e-mail.",
    currentPasswordLabel: "Mot de passe actuel",
    newPasswordLabel: "Nouveau mot de passe (8 caractères min.)",
    newPasswordAgainLabel: "Nouveau mot de passe (confirmation)",
    passwordMinLengthError: "Le mot de passe doit comporter au moins 8 caractères.",
    passwordMismatchError: "Les mots de passe ne correspondent pas.",
    passwordSubmit: "Enregistrer",
    passwordSubmitting: "Enregistrement…",
    passwordSavedToast: "Mot de passe enregistré.",
    revokeAllTitle: "Se déconnecter partout",
    revokeAllSubtitle: "Mettre fin immédiatement à toutes les sessions actives (web et application mobile, y compris cet appareil). Vous devrez vous reconnecter.",
    revokeAllBtn: "Se déconnecter de tous les appareils",
    revokeAllConfirmTitle: "Se déconnecter partout ?",
    revokeAllConfirmBody: "Cet appareil et toutes les autres sessions seront déconnectés. Continuer ?",
    revokeAllSuccess: "Toutes les sessions ont été fermées.",
    notificationsTitle: "Notifications",
    pushTitle: "Notifications push",
    pushLabel: "Notifications push dans l'application",
    pushDesc: "Interrupteur principal des notifications sur cet appareil.",
    pushLeadsLabel: "Nouveaux marchés",
    pushLeadsDesc: "Marchés issus de vos filtres et de la sélection IA.",
    pushPublishLabel: "Demandes de devis",
    pushPublishDesc: "Une offre est arrivée, une question a reçu une réponse, résultat de la consultation.",
    pushPermissionDenied: "Les notifications push sont désactivées dans les réglages iOS. Activez-les dans Réglages → Veritra.",
    pushNotSupported: "Les notifications push ne sont pas disponibles sur le simulateur.",
    pushNeedBuild: "Les notifications push ne fonctionnent que dans la version complète de l'application (App Store). Non disponibles dans Expo Go.",
    pushFailed: "L'activation des notifications push a échoué : {reason}. Veuillez réessayer.",
    pushChannelName: "Nouveaux appels d’offres",
    pushChannelDesc: "Alertes pour les appels d’offres correspondant à vos filtres.",
    emailTitle: "E-mail",
    digestLabel: "Résumé quotidien des appels d'offres",
    digestDesc: "Chaque jour, nous vous enverrons par e-mail tous les nouveaux appels d'offres correspondant à vos filtres.",
    educationalLabel: "Conseils et tutoriels",
    educationalDesc: "Conseils pour utiliser Veritra efficacement et mises à jour du produit.",
    marketingLabel: "Actualités et offres",
    marketingDesc: "Actualités produit occasionnelles et offres spéciales.",
    marketingPayingNote: "Les e-mails marketing sont automatiquement désactivés pour les comptes payants.",
    loadFailed: "Échec du chargement des paramètres.",
    saveFailed: "Échec de l'enregistrement.",
    saved: "Enregistré",
  },
  feedback: {
    title: "Retours",
    subtitle: "Dites-nous ce qui ne fonctionne pas ou ce qui vous manque.",
    typeLabel: "Type",
    kindBug: "Signaler un bug",
    kindImprovement: "Suggérer une amélioration",
    kindOther: "Autre",
    kindMissingTender: "Appel d'offres manquant",
    missingTenderReward: "Signalez un appel d'offres que nous n'avons pas encore. Après vérification, nous vous offrons un mois d'abonnement gratuit.",
    descriptionLabel: "Description",
    placeholderBug: "Veuillez décrire le bug. Que faisiez-vous, que s'est-il passé et à quoi vous attendiez-vous ?",
    placeholderImprovement: "Qu'aimeriez-vous voir amélioré ? Qu'est-ce qui manque ou pourrait fonctionner différemment ?",
    placeholderMissingTender: "Collez l'URL de l'appel d'offres ou le nom du pouvoir adjudicateur et où vous l'avez trouvé. Nous offrons un mois gratuit après vérification.",
    placeholderOther: "Votre message…",
    counter: "{current}/5000",
    submit: "Envoyer",
    submitting: "Envoi…",
    minLengthError: "Le message est trop court.",
    monthlyCapError: "Vous avez déjà signalé 1 appel d'offres manquant ce mois-ci. Réessayez à partir du 1er du mois prochain.",
    networkError: "Erreur réseau. Veuillez réessayer.",
    defaultError: "Échec de l'envoi. Veuillez réessayer.",
    thanksTitle: "Merci !",
    thanksBody: "Votre message nous est bien parvenu. Nous l'examinerons bientôt.",
    thanksAgain: "Envoyer un autre",
    attachmentsAdd: "+ Ajouter une capture d'écran ({current}/{max})",
    attachmentsTooBig: "La pièce jointe dépasse 5 Mo.",
    docPreviewTitle: "Pièce jointe",
    docPreviewImageFailed: "Échec du chargement de l'image.",
    docPreviewMissingUrl: "URL du document manquante.",
    docPreviewErrorTitle: "Échec de l'affichage",
    docPreviewOpenOriginal: "Ouvrir le fichier original",
    docPreviewPreparing: "Téléchargement du document… Les pièces jointes volumineuses peuvent prendre un moment.",
    docPreviewTimeout: "Le document n'a pas pu être préparé. Veuillez réessayer dans un instant.",
    docZipLoading: "Décompression de l'archive…",
    docZipEmpty: "L'archive ne contient aucun fichier.",
  },
  filters: {
    chipRegion: "Région",
    chipRegionsN: "Régions ({count})",
    chipPrice: "Prix",
    chipPriceFrom: "à partir de {value} EUR",
    chipPriceTo: "jusqu'à {value} EUR",
    currencyFilter: "EUR",
    includeUnknownValue: "Inclure les marchés sans valeur indiquée",
    chipDeadline: "Échéance",
    chipDeadlineFrom: "à partir du {date}",
    chipDeadlineTo: "jusqu'au {date}",
    chipCategory: "Catégorie",
    chipCategoryN: "Catégories ({count})",
    chipCpv: "CPV",
    chipCpvN: "CPV ({count})",
    chipZadavatel: "Pouvoir adj.",
    chipZadavatelN: "Pouvoir adj. ({count})",
    chipSave: "＋ Enregistrer",
    sortTitle: "Trier par",
    sortNewest: "Plus récents",
    sortDeadline: "Échéance la plus proche",
    sortValue: "Valeur la plus élevée",
    deadlineTitle: "Date limite de soumission",
    deadlineFromLabel: "De",
    deadlineToLabel: "À",
    deadlineSelectRange: "Sélectionnez une plage de dates",
    deadlineSelectEnd: "À partir du {date} (choisir la fin)",
    deadlineSelectStart: "Jusqu'au {date}",
    deadlineSelected: "{from} – {to}",
    categoryTitle: "Catégories",
    zadavatelTitle: "Choisir le pouvoir adjudicateur",
    cpvTitle: "Codes CPV",
    cpvSearchPlaceholder: "Rechercher (code ou nom)…",
    cpvAll: "Tous",
    cpvLevelOddil: "Division",
    cpvLevelSkupina: "Groupe",
    cpvLevelTrida: "Classe",
    cpvLevelKategorie: "Catégorie",
    cpvLevelPodkategorie: "Sous-catégorie",
    cpvNoResults: "Aucun résultat",
    cpvEmpty: "Aucune sous-catégorie",
    saveTitle: "Enregistrer comme filtre",
    saveNamePlaceholder: "Nom du filtre (ex. Construction Paris)",
    saveSummaryRegions: "Régions",
    saveSummaryValue: "Valeur",
    saveSummaryCategory: "Catégories",
    saveSummaryCpv: "CPV",
    saveWarnDeadlineLost: "⚠ La plage d'échéance ne sera pas enregistrée — elle ne s'applique qu'aux filtres temporaires.",
    saveErrName: "Saisissez un nom de filtre (au moins 2 caractères).",
    saveErrFailed: "Échec de l'enregistrement.",
    saveCancel: "Annuler",
    saveSubmit: "Enregistrer",
    paywallTitle: "Activez le service Appels d'offres publics",
    paywallInactiveTitle: "Abonnement",
    paywallReactivateBody: "Votre essai est valable jusqu'au {date}. Rétablissez l'accès en un seul appui.",
    paywallReactivateBtn: "Réactiver le service",
    paywallExpiredTrial: "Votre essai est terminé. Nous vous avons envoyé par e-mail les instructions pour continuer — veuillez vérifier votre boîte de réception.",
    paywallSuspended: "Votre accès est suspendu. Nous vous avons envoyé les instructions par e-mail — veuillez vérifier votre boîte de réception.",
    paywallCanceled: "Nous vous avons envoyé par e-mail les instructions pour rétablir l'accès — veuillez vérifier votre boîte de réception.",
    paywallNoSubscription: "Un abonnement actif est requis. Nous vous avons envoyé les instructions par e-mail.",
    paywallGoToBillingBtn: "Activer l'abonnement",
    paywallRecheckBtn: "Vérifier à nouveau",
    paywallActivateFailed: "Échec de l'activation.",
    paywallReactivateFailed: "Échec de la réactivation.",
    paywallFineprint: "Vous pouvez toujours gérer votre abonnement dans Paramètres → Abonnement.",
    paywallStatusError: "Échec du chargement du statut du service.",
  },
  oauth: {
    divider: "ou",
    apple: "Continuer avec Apple",
    google: "Continuer avec Google",
    github: "Continuer avec GitHub",
    consentPre: "En continuant, vous acceptez les",
    consentVopLink: "Conditions générales d'utilisation",
    consentAnd: "et la",
    consentGdprLink: "Politique de confidentialité",
  },
  purchase: {
    partnerManagedTitle: "Votre abonnement est géré par votre fournisseur",
    partnerManagedBody: "Les pays de ce compte sont définis par l'entreprise qui vous a donné l'accès. Pour ajouter d'autres pays, adressez-vous à elle — vous n'avez rien à activer ni à acheter ici.",
    title: "S'abonner pour {country}",
    subtitle: "Choisissez une période. Paiement via l'App Store.",
    monthlyOpt: "Mensuel — {price}",
    yearlyOpt: "Annuel — {price}",
    cancel: "Annuler",
    success: "{country} activé ✓",
    failed: "Échec de l'achat, veuillez réessayer.",
    unavailable: "Produit indisponible pour le moment.",
    restore: "Restaurer les achats",
    restoreDone: "Achats restaurés",
    manage: "Gérer l'abonnement",
    valueLine: "Alertes d'appels d'offres pour {country} — dès leur publication.",
    monthly: "Mensuel",
    yearly: "Annuel",
    autoRenew: "L'abonnement se renouvelle automatiquement jusqu'à résiliation. Gérez ou résiliez dans les réglages de l'App Store.",
    webAlsoPossible: "Vous pouvez aussi payer sur le web, sur veritra.io, dans Paramètres → Paiements, où vous bénéficiez d'une remise de volume pour les pays supplémentaires.",
    terms: "Conditions d'utilisation (EULA)",
    privacy: "Confidentialité",
  },
  onboardingFilter: {
    step_firma: "Entreprise",
    step_obory: "Secteurs",
    step_uzemi: "Territoire",
    step_velikost: "Taille",
    step_shrnuti: "Récapitulatif",
    title_firma: "Votre entreprise",
    title_obory: "Que fournissez-vous ?",
    title_uzemi: "Où voulez-vous des appels d'offres ?",
    title_velikost: "Quelle taille de marchés ?",
    title_shrnuti: "Votre alerte appels d'offres",
    intro_firma: "À partir de votre numéro d'entreprise, nous avons recherché ce que nous savons de votre société. Nous pré-remplissons le filtre – il vous suffit de confirmer.",
    intro_obory: "Nous avons présélectionné des secteurs d'après vos marchés passés et votre activité. Décochez ce que vous ne voulez pas ou ajoutez-en.",
    intro_uzemi: "Cliquez sur les régions où vous voulez des appels d'offres. Sans sélection, nous couvrons tout le pays.",
    intro_velikost: "Choisissez les tranches de valeur qui vous intéressent. Les appels d'offres sans valeur indiquée sont toujours affichés.",
    intro_shrnuti: "Voici à quoi ressemblera votre alerte. Vous pourrez tout modifier plus tard dans l'application.",
    stepsLabel: "Étapes de l'assistant",
    lookupFailed: "La recherche n'a pas abouti. Continuez – vous réglerez le filtre manuellement.",
    saveFailed: "Impossible d'enregistrer le filtre. Veuillez réessayer.",
    profileIncomplete: "Complétez les données de votre entreprise pour démarrer l'essai.",
    trialFailed: "Impossible de démarrer l'essai. Veuillez réessayer.",
    bandUpTo: "jusqu'à {value}",
    bandFrom: "plus de {value}",
    reasonTenders: "d'après {n} de vos marchés",
    reasonTendersNoCount: "d'après vos marchés",
    reasonContracts: "d'après vos contrats au registre public",
    reasonRegister: "d'après l'activité enregistrée",
    reasonWeb: "d'après votre site web",
    reasonDescription: "d'après votre description",
    reasonEntryTender: "d'après le marché qui vous a amené ici",
    industryRequired: "Choisissez au moins un secteur, sinon nous n'aurons rien à surveiller.",
    noIndustries: "Aucun pour l'instant",
    wholeCountry: "Tout le pays",
    anySize: "Toutes tailles",
    allIndustries: "Tous les secteurs",
    lookingUp: "Recherche de votre entreprise dans les registres et les données de marchés…",
    lookingUpShort: "Recherche…",
    companyId: "N° d'entreprise {ico}",
    foundHistory: "Nous avons trouvé {tenders} appels d'offres et {contracts} contrats de votre entreprise.",
    foundWeb: "Secteurs estimés d'après le site {domain}.",
    foundNoHistory: "Nous n'avons pas encore trouvé de marchés de votre entreprise – une courte description de votre activité aidera.",
    noCompany: "Sans numéro d'entreprise, nous ne savons pas ce que vous faites. Décrivez-le en quelques mots.",
    editCompany: "Modifier les données de l'entreprise",
    describe: "Que fait votre entreprise ?",
    describeOptional: "Quelque chose à préciser ? (facultatif)",
    describePlaceholder: "Ex. nous construisons et réparons des toitures, zinguerie, Bretagne",
    suggest: "Proposer des secteurs",
    suggestedIndustries: "Secteurs proposés",
    noSuggestedIndustries: "Nous n'avons pas encore pu estimer vos secteurs – choisissez-les dans la liste.",
    showAllIndustries: "Choisir d'autres secteurs",
    hideAllIndustries: "Masquer la liste des secteurs",
    mapHint: "Les régions colorées sont celles où vous avez déjà des marchés ; le point indique le siège.",
    regionsLabel: "Régions",
    regionsHint: "Sans sélection, nous couvrons tout le pays.",
    band_s: "Petits",
    band_m: "Moyens",
    band_l: "Grands",
    band_xl: "Très grands",
    sizeSelected: "Sélection : {sizes}.",
    sizeAny: "Nous surveillons les appels d'offres de toutes tailles.",
    sizeFromHistory: "Présélectionné d'après la valeur de vos marchés passés.",
    summaryIndustries: "Secteurs",
    summaryRegion: "Territoire",
    summarySize: "Taille",
    edit: "Modifier",
    previewLoading: "Comptage des appels d'offres…",
    previewFailed: "Impossible de charger l'aperçu, mais le filtre fonctionne.",
    perWeek: "≈ {n} nouveaux appels d'offres par semaine",
    perWeekMore: "Plus de {n} nouveaux appels d'offres par semaine",
    examples: "Exemples d'appels d'offres actuels :",
    deadline: "échéance {date}",
    noExamples: "Rien ne correspondait à ce filtre ces 4 dernières semaines. Ajoutez des secteurs ou des régions.",
    startTrial: "Démarrer l'essai gratuit de 14 jours",
    saveFilter: "Enregistrer le filtre",
    saveAndPay: "Enregistrer et passer au paiement",
    starting: "Démarrage…",
    continue: "Continuer",
    back: "Retour",
    skip: "Passer",
    noCompanyMobile: "Décrivez en quelques mots votre activité – nous en déduirons des secteurs.",
    selectedCount: "Sélection : {n}",
  },
  onboardingCountries: {
    title: "Sélectionnez des pays",
    subtitle: "La surveillance des appels d'offres couvre 31 pays. Choisissez ceux dont vous souhaitez suivre les appels d'offres publics.",
    trialNote: "Choisissez les pays que vous souhaitez surveiller. Vous pouvez modifier ce choix à tout moment dans les paramètres.",
    icoLabel: "Numéro d'identification (facultatif)",
    icoPlaceholder: "12345678",
    icoLoading: "Vérification dans ARES…",
    icoNotFound: "Numéro d'identification introuvable dans ARES.",
    icoHelp: "À remplir pour une facture proforma (CZ uniquement).",
    currencyLabel: "Devise",
    cycleLabel: "Cycle",
    cycleMonthly: "Mensuel",
    cycleYearly: "Annuel −10 %",
    selectAll: "Tout sélectionner",
    deselectAll: "Effacer la sélection",
    alreadyActive: "Actif",
    notAvailable: "Bientôt disponible",
    partialCoverage: "Couverture partielle",
    activeTendersCount: "{count} appels d'offres actifs",
    requestCountry: "Demander un pays",
    requestSubmitted: "✓ Demande envoyée, nous reviendrons vers vous",
    subscribe: "S'abonner",
    requestToggle: "Vous ne voyez pas votre pays ? Demandez son ajout →",
    requestHelper: "Dites-nous quel pays (et une note si vous le souhaitez) — nous l'étudierons.",
    requestPlaceholder: "ex. Moldavie, Albanie, Serbie…",
    requestSubmit: "Envoyer",
    requestCancel: "Annuler",
    requestSending: "Envoi…",
    discountTier: "Remise multi-pays : {pct} %",
    summaryTitle: "Récapitulatif",
    summarySubtotal: "Sous-total",
    summaryDiscount: "Remise {pct} %",
    summaryTotal: "Total",
    summaryAfterTrial: "Après l'essai",
    countriesCount: "{count} pays",
    pricePerMonth: "{price}/mois",
    pricePerYear: "{price}/an",
    cta: "Continuer",
    ctaAddToTrial: "Continuer",
    ctaSkip: "Ignorer",
    activating: "Enregistrement…",
    activateFailed: "Échec de l'enregistrement. Veuillez réessayer.",
    addedNotice: "✓ Pays ajoutés. Leurs appels d'offres apparaîtront sous peu.",
    payCard: "Payer par carte",
    payCardShort: "Par carte",
    payInvoice: "Par facture proforma",
    pay: "Payer",
    payChoiceTitle: "Comment souhaitez-vous payer ?",
    payConfirmTitle: "Ajout de pays",
    payConfirmBody: "Pays {countries} : {amount} seront prélevés sur votre carte enregistrée.",
    payCancel: "Annuler",
    paidNotice: "✓ Pays payés et activés.",
    invoiceNotice: "La facture proforma a été émise. Vous la trouverez dans Réglages, sous Paiements.",
    payFailed: "Impossible de lancer le paiement. Veuillez réessayer.",
    addSelected: "Ajouter",
    remove: "Retirer",
    reactivate: "Rétablir",
    removeTitle: "Retirer le pays",
    removeBody: "{country} reste surveillé jusqu'au {date}, puis prend fin. Il ne sera pas facturé sur la prochaine période.",
    removeBodyNoDate: "{country} sera retiré de la surveillance. Il ne sera pas facturé sur la prochaine période.",
    removeConfirm: "Retirer",
    removeUntil: "Surveillé jusqu'au {date}, puis prend fin",
    removeScheduled: "Résiliation programmée",
    removedNotice: "✓ {country} prendra fin à la fin de la période et ne sera plus facturé.",
    perMonth: "/mois",
    perYear: "/an",
    footerNote: "Vous pouvez modifier ce choix à tout moment dans les paramètres.",
    backToSettings: "Retour aux paramètres",
    back: "Retour",
    unsavedTitle: "Sélection non enregistrée",
    unsavedBody: "Vous avez sélectionné de nouveaux pays qui n'ont pas été enregistrés. Revenir quand même ?",
    unsavedStay: "Rester",
    unsavedDiscard: "Abandonner et revenir",
  },
  companyLookup: {
    label: "Coordonnées de facturation (entreprise)",
    countryLabel: "Sélectionnez un pays",
    other: "Autre pays",
    manualToggle: "Saisir manuellement",
    useLookup: "Rechercher",
    searchPlaceholder: "Nom ou numéro d'identification de l'entreprise",
    vatPlaceholder: "Numéro de TVA à vérifier",
    viesVerified: "TVA vérifiée — saisissez le nom et l'adresse.",
    viesHint: "Vérifiez la TVA via VIES, ou passez à la saisie manuelle.",
    idPlaceholder: "Numéro d'identification / TVA",
    taxIdPlaceholder: "Numéro d'identification / numéro fiscal",
    verify: "Vérifier",
    notFound: "Entreprise introuvable — saisissez les informations manuellement ci-dessous.",
    namePlaceholder: "Nom de l'entreprise",
    addressPlaceholder: "Adresse du siège social",
  },
  onboardingProfile: {
    title: "Complétez votre profil",
    subtitle: "Ajoutez vos coordonnées de base. Vous pouvez les modifier à tout moment dans les paramètres.",
    nameLabel: "Nom complet",
    namePlaceholder: "Marie Dupont",
    emailLabel: "E-mail",
    phoneLabel: "Téléphone",
    phonePlaceholder: "+33 …",
    phoneOptional: "facultatif",
    icoLabel: "Numéro d'identification (facultatif)",
    icoPlaceholder: "12345678",
    icoLoading: "Vérification dans ARES…",
    icoNotFound: "Numéro d'identification introuvable dans ARES.",
    icoHelp: "À remplir pour une facture proforma (CZ uniquement).",
    cta: "Continuer",
    saving: "Enregistrement…",
    saveFailed: "Échec de l'enregistrement. Veuillez réessayer.",
    nameRequired: "Veuillez saisir votre nom.",
    phoneRequiredOauth: "Un numéro de téléphone est requis pour la connexion via Google/Apple.",
    emailInvalid: "Format d'e-mail invalide.",
    consentIntro: "Pour continuer, nous avons besoin de votre consentement :",
    consentVopLabel: "J'accepte les Conditions générales d'utilisation.",
    consentGdprLabel: "J'accepte le traitement des données personnelles (RGPD).",
    consentRequiredError: "Veuillez cocher les deux consentements pour continuer.",
  },
  mfa: {
    titulek: "Confirmer la connexion",
    kde: "Connexion : {prohlizec}",
    vyberte: "Sélectionnez le nombre affiché à l'écran.",
    nebylJsem: "Ce n'était pas moi",
    schvaleno: "Connexion confirmée.",
    zamitnuto: "Connexion refusée.",
    spatne: "Ce n'est pas le bon nombre. Réessayez.",
    neplatna: "Cette demande n'est plus valide.",
    zadna: "Aucune connexion n'attend de confirmation.",
    noveTitulek: "Confirmer le nouvel appareil",
    novePopis: "Sur un autre téléphone avec l'application Veritra, confirmez la connexion et sélectionnez ce nombre.",
    cekam: "En attente de confirmation…",
    kodOdkaz: "Utiliser un code de secours",
    kodPopis: "Saisissez l'un de vos codes de secours. Vous pouvez en créer de nouveaux sur veritra.io, dans les paramètres du compte, section Sécurité.",
    kodPole: "Code de secours",
    kodPotvrdit: "Se connecter",
    kodSpatne: "Le code est incorrect ou déjà utilisé.",
    vyprselo: "La demande a expiré. Reconnectez-vous.",
    zpet: "Retour à la connexion",
  },
  auth: {
    registerTitle: "Créer un compte",
    registerSubtitle: "Commencez à surveiller les marchés publics",
    loginBtn: "Se connecter",
    loginSubtitle: "Bon retour",
    showPassword: "Afficher le mot de passe",
    hidePassword: "Masquer le mot de passe",
    passwordHint: "Au moins 8 caractères.",
    openEmailApp: "Ouvrir l'e-mail",
    registerBtn: "Créer un compte",
    name: "Nom",
    namePh: "Jean Dupont",
    email: "E-mail",
    emailPh: "vous@email.fr",
    password: "Mot de passe",
    passwordPh: "Au moins 8 caractères",
    consentVop: "J'accepte les",
    termsLink: "conditions générales",
    consentGdpr: "J'accepte le",
    privacyLink: "traitement des données personnelles",
    toLogin: "Vous avez déjà un compte ? Se connecter",
    toRegister: "Pas de compte ? En créer un",
    verifyTitle: "Vérifiez votre e-mail",
    verifyBody: "Nous avons envoyé un lien de vérification à {email}. Cliquez dessus, puis connectez-vous.",
    verifyGotIt: "Aller à la connexion",
    webBtn: "Se connecter via le web (Google/Apple)",
    webLoading: "Ouverture…",
    errEmailInvalid: "E-mail invalide.",
    errPasswordShort: "Le mot de passe doit comporter au moins 8 caractères.",
    errConsent: "Vous devez accepter les conditions.",
    errExists: "Un compte avec cet e-mail existe déjà.",
    errInvalid: "E-mail ou mot de passe invalide.",
    errNotVerified: "Vérifiez d'abord votre e-mail (consultez votre boîte de réception).",
    errNetwork: "Erreur réseau. Réessayez.",
    errGeneric: "Une erreur s'est produite. Réessayez.",
    orContinue: "ou continuer avec",
    googleBtn: "Continuer avec Google",
    clickwrapPrefix: "En continuant, vous acceptez les",
    clickwrapAnd: "et",
  },
  locale: { cs: "Čeština", en: "English", de: "Deutsch", sk: "Slovenčina", fr: "Français", it: "Italiano" },
};

const it: Dict = {
  admin: ADMIN_EN,
  brand: { tagline: "Le gare d'Europa, in un unico posto" },
  guide: {
    title: "Guida Veritra",
    settingsRow: "Guida all'app",
    settingsRowHint: "Un breve tour delle funzioni principali",
    next: "Avanti",
    back: "Indietro",
    done: "Fatto",
    skip: "Salta",
    videoSoon: "Guida video in arrivo",
    welcomeTitle: "Benvenuto in Veritra 👋",
    welcomeBody:
      "Siamo felici che tu sia qui. Questa breve guida ti mostra l'essenziale — monitorare le gare su misura per te.",
    trialTitle: "I primi 14 giorni sono gratuiti",
    trialBody:
      "Prova tutto senza limiti. Poi si continua con un abbonamento secondo il listino in vigore.",
    agendaTitle: "Cosa ti mostra la guida",
    orientationTitle: "Gare e filtri",
    orientationBody:
      "Nella scheda Gare sfogli le gare attuali in base ai tuoi filtri — per paese, settore, parole chiave o valore. Contrassegna con una stella quelle interessanti, nascondi le altre. Veritra impara dalle tue reazioni e affina la selezione.",
    emailDigestTitle: "Riepilogo via e-mail",
    emailDigestBody:
      "Attiva il riepilogo via e-mail per un filtro e le nuove gare corrispondenti arriveranno direttamente nella tua casella di posta.",
    aiAnalysisTitle: "Analisi IA della gara",
    aiAnalysisBody:
      "Avvia un'analisi IA dal dettaglio di una gara — riassume il capitolato, segnala i rischi e valuta l'idoneità per la tua azienda. La prima analisi è gratuita.",
    subscriptionTitle: "Profilo aziendale e abbonamento",
    subscriptionBody:
      "Completa il profilo aziendale (partita IVA, settore, referenze) per analisi IA più precise. Gestisci l'abbonamento e i paesi monitorati nelle Impostazioni.",
  },
  authLanding: {
    subtitle: "Accedi al tuo account.",
    loginBtn: "Accedi",
    errorGeneric: "Accesso non riuscito. Riprova.",
    errorNetwork: "Impossibile connettersi al server.",
  },
  login: {
    title: "Accedi",
    emailLabel: "Email",
    emailPlaceholder: "tu@esempio.com",
    passwordLabel: "Password",
    passwordPlaceholder: "La tua password",
    submit: "Accedi",
    submitting: "Accesso in corso…",
    or: "oppure",
    noAccount: "Non hai un account?",
    register: "Registrati",
    forgotPassword: "Password dimenticata?",
    errorInvalid: "Email o password non validi.",
    errorAccount: "L'account non è attivo.",
    errorGeneric: "Accesso non riuscito.",
    errorNetwork: "Errore di rete. Riprova.",
  },
  forgotPassword: {
    title: "Password dimenticata",
    subtitle: "Inserisci l'email del tuo account. Ti invieremo un link per impostare una nuova password.",
    emailLabel: "Email",
    emailPlaceholder: "tu@esempio.com",
    submit: "Invia il link",
    submitting: "Invio in corso…",
    successTitle: "Fatto",
    successBody: "Se esiste un account associato a questa email, ti abbiamo appena inviato un link per reimpostare la password. Controlla la tua casella di posta.",
    backToLogin: "Torna all'accesso",
    errorEmailInvalid: "Formato email non valido.",
    errorGeneric: "Qualcosa è andato storto. Riprova.",
  },
  register: {
    title: "Crea un account",
    nameLabel: "Nome",
    namePlaceholder: "Mario Rossi",
    emailLabel: "Email",
    emailPlaceholder: "tu@esempio.com",
    passwordLabel: "Password (min. 8 caratteri)",
    passwordPlaceholder: "La tua password",
    consentVopPre: "Accetto le",
    consentVopLink: "Condizioni di servizio.",
    consentGdprPre: "Acconsento al",
    consentGdprLink: "trattamento dei dati personali",
    consentGdprTail: "ai sensi del GDPR.",
    submit: "Crea account",
    submitting: "Registrazione in corso…",
    haveAccount: "Hai già un account?",
    loginLink: "Accedi",
    successTitle: "Controlla la tua email",
    successBody:
      "Abbiamo inviato un link di verifica a {email}. Cliccalo e poi torna all'app.",
    successCta: "Torna all'accesso",
    successCheckBtn: "Ho confermato – accedi",
    successCheckBtnLoading: "Accesso in corso…",
    successNotVerified: "Email non ancora verificata. Controlla la tua casella di posta.",
    errorDefault: "Registrazione non riuscita.",
    errorNetwork: "Errore di rete. Riprova.",
  },
  profileComplete: {
    title: "Completa il tuo profilo",
    subtitle: "Per la piena funzionalità ci servono il tuo telefono e la partita IVA dell'azienda. Ci vuole solo un minuto.",
    phoneLabel: "Telefono",
    phonePlaceholder: "777 123 456",
    countryLabel: "Paese dell'azienda",
    countryPlaceholder: "Seleziona il paese",
    icoLabel: "Partita IVA / numero aziendale",
    icoPlaceholder: "12345678",
    lookupSearching: "Ricerca dell'azienda nel registro…",
    lookupNotFound: "Nessuna azienda trovata con questa partita IVA.",
    lookupError: "Ricerca nel registro non riuscita: {message}",
    submit: "Continua",
    submitting: "Salvataggio…",
    signOut: "Esci e torna all'accesso",
    error: "Salvataggio non riuscito. Riprova.",
  },
  nakupniSystem: {
    tabZakazky: "Gare",
    tabSystemy: "Sistemi di acquisizione (SDA)",
    badgeDns: "Sistema di acquisizione",
    badgeKvalifikace: "Sistema di qualificazione",
    badgeVyzva: "Appalto specifico nel sistema",
    prihlasitDo: "domande entro il {date}",
    prihlasitPrubezne: "domande sempre aperte",
    prvniLhuta: "prima scadenza {date}",
    infoDns: "Sistema dinamico di acquisizione: si può chiedere l'ammissione per tutta la sua durata.",
    infoKvalifikace: "Sistema di qualificazione: si può chiedere l'ammissione per tutta la sua durata.",
    infoPrvniMinula: "La prima scadenza per le domande era il {date}.",
    infoPrvniBude: "La prima scadenza per le domande è il {date}; si può fare domanda anche dopo.",
    vyzvaInfo: "Appalto specifico in un sistema dinamico di acquisizione. Possono presentare offerta solo i fornitori ammessi al sistema.",
    vyzvaSystem: "Vedi il sistema di acquisizione",
    vyzvyNadpis: "Appalti specifici aperti in questo sistema",
    vyzvyPozn: "Possono presentare offerta solo i fornitori ammessi.",
    platiDo: "Domande entro il",
  },
  matches: {
    title: "Gare",
    starredTab: "Preferite",
    starredCounter: "Preferite · {count}",
    starredEmptyTitle: "Nessuna gara preferita",
    starredEmptyBody: "Tocca l'icona a stella su una gara nell'elenco Gare.",
    excludedTab: "Escluse",
    excludedCounter: "Escluse · {count}",
    excludedEmptyTitle: "Nessuna gara esclusa",
    excludedEmptyBody: "Le gare che scarti con uno swipe verso il basso vengono salvate qui. Puoi ripristinarle in qualsiasi momento.",
    noCountriesTitle: "Nessun paese ancora selezionato",
    noCountriesBody: "Scegli i paesi da monitorare nelle impostazioni.",
    viewSwitchStarred: "☆ Preferite",
    viewSwitchExcluded: "👎 Escluse",
    viewSwitchChanges: "🔔 Modifiche",
    changesTab: "Modifiche",
    changesEmptyTitle: "Nessuna modifica",
    changesEmptyBody: "Qui vedrai cosa è cambiato nelle gare che segui: proroga della scadenza, nuovi documenti, annullamento o esito.",
    changesToday: "Oggi",
    changesYesterday: "Ieri",
    changesUnavailable: "Questa gara non è più disponibile.",
    counterAll: "Tutte le corrispondenze · {count}",
    counterFilter: "{filter} · {count}",
    filterAll: "Tutte le gare",
    filterPickerTitle: "Filtri",
    filterPickerEmpty: "Nessun filtro ancora. Crea il primo.",
    filterAdd: "Nuovo filtro",
    matchesSearchPlaceholder: "Cerca gare…",
    adHocTitle: "Filtro una tantum",
    adHocClear: "Cancella",
    adHocApply: "Applica",
    filterFormEditTitle: "Modifica filtro",
    filterFormName: "Nome",
    filterFormNamePlaceholder: "Il mio filtro",
    filterFormStep1: "Dai un nome al filtro",
    filterFormStep2: "Cosa cercare?",
    filterFormStep3: "Valore della gara",
    filterFormStep4: "Regioni",
    filterFormStep5: "Stazione appaltante (opzionale)",
    filterFormZadavatelAll: "Tutte le stazioni appaltanti",
    filterFormZadavatelSearch: "Cerca per nome o IČO…",
    filterFormZadavatelEmpty: "Inizia a digitare nome o IČO (min. 2 caratteri)",
    filterFormZadavatelNoResults: "Nessuna stazione appaltante trovata",
    filterFormModeKeywords: "Parole",
    filterFormModeIndustry: "Categorie",
    filterFormModeCpv: "CPV",
    filterFormPickEmpty: "Nessuna — tocca per selezionare",
    filterFormPickCount: "{count} selezionate — tocca per modificare",
    filterFormKeywords: "Parole chiave",
    filterFormKeywordsHelp: "Cerca nel titolo e nella descrizione. Più parole — corrisponde se ne è presente almeno una.",
    filterFormKeywordsPlaceholder: "Aggiungi una parola chiave…",
    filterFormRegions: "Regioni",
    filterFormAllRegions: "Tutte le regioni",
    filterRegionsWholeCountry: "Tutto il paese",
    filterRegionsWholeCountryOnly: "Questa fonte non fornisce regioni — monitori l'intero paese.",
    filterFormValueRange: "Valore stimato (EUR)",
    filterFormValueAny: "Qualsiasi",
    filterFormMinPlaceholder: "Da",
    filterFormMaxPlaceholder: "A",
    filterFormEmailDigest: "Email giornaliera delle nuove corrispondenze",
    filterFormEmailDigestHelp: "Una volta al giorno riceverai un'email con le gare di questo filtro.",
    filterFormStrict: "Modalità rigorosa",
    filterFormStrictHelp: "Meno rumore: il settore deriva solo dai codici pubblicati dall'ente e le parole chiave lo restringono. Meno gare.",
    filterFormSave: "Salva",
    filterFormSaving: "Salvataggio…",
    filterFormDelete: "Elimina filtro",
    filterFormDeleting: "Eliminazione…",
    filterFormConfirmDeleteTitle: "Eliminare il filtro?",
    filterFormConfirmDeleteBody: "Il filtro \"{name}\" verrà eliminato insieme allo storico delle corrispondenze.",
    filterFormErrName: "Inserisci un nome per il filtro.",
    filterFormErrSave: "Salvataggio non riuscito.",
    filterFormNotFound: "Filtro non trovato.",
    deadline: "Scadenza {date}",
    emptyTitle: "Nessuna nuova gara",
    newBatchBanner: "Solo nuove gare ({count})",
    newBatchShowAll: "Mostra tutte",
    noFilterTitle: "Non hai ancora un filtro",
    noFilterBody: "Senza un filtro non riceverai avvisi sulle nuove gare. Scegli i settori e le regioni che ti interessano.",
    noFilterCta: "Imposta un filtro",
    relayTitle: "A quale indirizzo dobbiamo scrivere?",
    relayBody: "Ha effettuato l'accesso con Apple usando un indirizzo nascosto. Questo si limita a inoltrare la posta e spesso la perde per strada — compresa la verifica dell'account e il riepilogo giornaliero delle gare.",
    relayPlaceholder: "nome@azienda.it",
    relayHint: "Diventerà l'indirizzo principale dell'account e vi invieremo il link di verifica. Potrà continuare ad accedere con Apple.",
    relaySave: "Salva indirizzo",
    relaySaveFailed: "Non è stato possibile salvare l'indirizzo. Riprovi.",
    relaySkip: "Salta",
    relayTaken: "Questo indirizzo appartiene già a un altro account. Inseriscine un altro.",
    relaySent: "Fatto. Abbiamo inviato un link di verifica a {email}.",
    emptyBody: "Quando una nuova gara corrisponderà ai tuoi filtri, la vedrai qui.",
    loadingTitle: "Ricerca gare in corso…",
    loadingBody: "Stiamo selezionando le migliori corrispondenze per i tuoi criteri.",
    errorTitle: "Caricamento non riuscito",
    errorBody: "Prova a trascinare verso il basso per aggiornare.",
  },
  matchDetail: {
    headerLabel: "Gara",
    deadlineLabel: "Termine di presentazione",
    valueLabel: "Valore stimato",
    valueFromDocs: "dai documenti",
    valueFromDocsHint: "La stazione appaltante non ha indicato il valore nel bando; lo abbiamo letto dai documenti di gara.",
    publishedLabel: "Pubblicata",
    regionLabel: "Regione",
    cpvLabel: "CPV",
    typeLabel: "Tipo di procedura",
    filterLabel: "Filtro",
    cta: "Apri sul portale →",
    notFoundTitle: "Gara non trovata",
    notFoundBody: "Apri l'elenco e riprova — trascinare per aggiornare può aiutare.",
    back: "Indietro",
    title: "Gara",
    descLabel: "Descrizione",
    documentsLabel: "Documenti ({count})",
    docsOnPortal: "Gli allegati sono scaricabili sul portale della stazione appaltante.",
    docsOnPortalLogin: "Gli allegati sono scaricabili dopo l'accesso sul portale della stazione appaltante.",
    btnEmail: "Invia per email",
    btnOpenPortal: "Apri il portale",
    icoLine: "P. IVA {ico}",
    emailSentTitle: "Inviata",
    emailSentBody: "Riepilogo inviato a {email}.",
    errorTitle: "Errore",
    emailFailed: "Invio dell'email non riuscito.",
    reportInvalidBtn: "Segnala gara non valida",
    reportInvalidConfirmTitle: "Segnalare questa gara come non valida?",
    reportInvalidConfirmBody: "Invieremo la segnalazione al nostro team per la verifica. Se hai altre informazioni, puoi aggiungerle nella scheda Feedback.",
    reportInvalidDetailPlaceholder: "Descrivi il problema (facoltativo)…",
    reportInvalidConfirmYes: "Segnala",
    reportInvalidConfirmNo: "Annulla",
    reportInvalidSent: "Segnalazione inviata. Grazie!",
    reportInvalidFailed: "Segnalazione non riuscita. Riprova più tardi.",
    btnAiAnalysis: "Analisi IA",
    btnAiDocPrep: "Documenti IA",
    aiSectionLabel: "Strumenti IA",
    translateBtn: "🌐 Traduci",
    translateOriginal: "Originale",
    translateTranslated: "Traduzione",
    translateNote: "Traduzione automatica. Fonte: {portal}. Fa fede esclusivamente il testo originale della stazione appaltante.",
    translateFreeLeft: "Questo mese restano {count} traduzioni gratuite",
    translatePriceHint: "Traduzione a {price} dal credito IA",
    translateFailed: "Traduzione non riuscita, riprova.",
    translatePending: "La traduzione è in preparazione e di solito è pronta in pochi minuti.",
    translateInsufficientTitle: "Credito insufficiente",
    translateInsufficientBody: "Credito IA insufficiente per la traduzione. Ricaricalo su veritra.io nelle Impostazioni.",
  },
  aiAnalysis: {
    profileLabel: "Azienda",
    profilePicked: "L'IA ha scelto il profilo {label}: {reason}",
    switchPaidTitle: "Cambiare azienda?",
    switchPaidBody: "L'analisi è già in corso — il cambio avvia una nuova analisi (addebitata dal credito salvo analisi gratuita disponibile).",
    switchBtn: "Cambia",
    title: "Analisi IA della gara",
    errorTitle: "Errore",
    balance: "Credito: {amount} {currency}",
    firstFree: "Prima analisi gratis",
    profileRequiredTitle: "Analisi con il profilo aziendale?",
    profileRequiredBody: "Puoi avviare l'analisi subito. Con un profilo aziendale sarà più precisa — l'AI capirà cosa sai fare e cosa ti manca per il bando.",
    profileRequiredCta: "Imposta profilo aziendale",
    profileRequiredWithout: "Avvia senza profilo",
    emptyHint: "Chiedi all'IA idoneità, rischi o requisiti. Dopo la conversazione generi una valutazione PDF.",
    analyzing: "Analisi della gara…",
    progressDownloading: "Scarico i documenti della gara…",
    progressFetch: "Scarico {name}…",
    progressRead: "Leggo {name}…",
    progressUnzip: "Estraggo gli allegati…",
    jumpToLatest: "Vai alla fine",
    inputPlaceholder: "Scrivi un messaggio…",
    send: "Invia",
    reportBtn: "Genera valutazione PDF",
    insufficientTitle: "Credito insufficiente",
    insufficientBody: "Ricarica il credito IA su veritra.io e riprova.",
    streamFailedBody: "L'analisi è stata interrotta. Riprova per favore.",
    aiUnavailableBody: "Il servizio IA è temporaneamente non disponibile. Riprova più tardi.",
    retry: "Riprova",
    errorReported: "Il problema è stato segnalato automaticamente, stiamo lavorando alla soluzione.",
    pdfBtn: "PDF",
    pdfMenuTitle: "PDF dell'analisi",
    pdfEmailOption: "Genera e invia via e-mail",
    pdfDownloadOption: "Genera e scarica",
    pdfEmailSentTitle: "Inviato",
    pdfEmailSentBody: "Abbiamo inviato il PDF a {email}.",
    topUpWeb: "Ricarica su veritra.io",
  },
  errorScreen: {
    title: "Qualcosa è andato storto",
    body: "Impossibile caricare i dati. Controlla la connessione e riprova.",
    retry: "Riprova",
  },
  docPrep: {
    profileLabel: "Azienda",
    title: "Preparazione IA dei documenti",
    errorTitle: "Errore",
    identityRequiredTitle: "Serve l'identità aziendale",
    identityRequiredBody: "La preparazione dei documenti richiede l'identità aziendale (IČO, ARES, banca, contatto, firmatario). Impostala nelle Impostazioni.",
    identityRequiredCta: "Imposta identità aziendale",
    noDocs: "Questa gara non ha documenti da elaborare.",
    analyzeBtn: "Analizza i documenti",
    analyzeHint: "L'IA legge la documentazione di gara e propone quali documenti servono e quali può generare.",
    analyzing: "Analisi…",
    balance: "Credito: {amount} {currency}",
    firstFree: "Prima preparazione gratis",
    deadline: "Scadenza",
    submission: "Presentazione",
    signature: "Firma",
    vat: "IVA",
    docsLabel: "Documenti richiesti",
    classGenerate: "Generiamo noi",
    classFill: "Compiliamo il modello",
    classUpload: "Fornisci tu",
    classExtra: "Richiesto extra",
    warnings: "Avvisi",
    qualificationLabel: "Qualificazione",
    qualGcp: "Genera dichiarazione",
    qualOwn: "Fornisco la mia",
    priceLabel: "Prezzo offerta (IVA escl.)",
    priceAmount: "Inserisci importo",
    pricePlaceholder: "Lascia vuoto",
    priceInputPlaceholder: "Prezzo IVA escl.",
    generateBtn: "Genera i documenti",
    generating: "Generazione…",
    filesLabel: "File generati",
    pending: "In preparazione",
    download: "Scarica",
    uploadOnWeb: "Questo documento lo fornisci su veritra.io.",
    insufficientTitle: "Credito insufficiente",
    insufficientBody: "Ricarica il credito IA su veritra.io e riprova.",
    topUpWeb: "Ricarica su veritra.io",
  },
  aiShare: {
    btnOpen: "Apri in un assistente IA",
    sheetTitle: "Apri la gara nell'IA",
    sheetHint: "L'assistente scelto riceve un link al fascicolo (dati, documenti, profilo aziendale) e lo analizza subito.",
    includeProfile: "Allega profilo aziendale",
    preparing: "Preparazione del fascicolo…",
    preparingDocs: "Scarico gli allegati {cached}/{total}…",
    opening: "Apro {name}…",
    copiedHint: "Il prompt è anche negli appunti — incollalo se l'assistente non lo precompila.",
    copyPrompt: "Copia solo il prompt",
    copied: "Copiato negli appunti",
    noPrefill: "{name} non può prendere il prompt dal link. È negli appunti — incollalo nella chat.",
    errorTitle: "Impossibile preparare il fascicolo",
    cancel: "Annulla",
    settingsRow: "Assistenti IA",
    settingsRowHint: "ChatGPT, Claude, Gemini… e connettore MCP",
    screenTitle: "Assistenti IA",
    defaultProvider: "Assistente predefinito",
    defaultProviderHint: "Usato subito toccando “Apri in un assistente IA”. Senza predefinito compare sempre la scelta.",
    askEveryTime: "Chiedi sempre",
    includeProfileHint: "Il profilo della tua azienda viene aggiunto al fascicolo perché l'IA valuti l'idoneità. Il link è protetto da un codice casuale e vale 7 giorni.",
    promptTitle: "Prompt personalizzato",
    promptHint: "Testo del primo messaggio all'assistente. {url} viene sostituito dal link al fascicolo. Vuoto = analisi predefinita (concorrenza, prodotto, idoneità).",
    promptPlaceholder: "Mantieni il prompt predefinito",
    save: "Salva",
    saved: "Salvato",
    mcpTitle: "Connettore per Claude e ChatGPT (MCP)",
    mcpHint: "Aggiungi Veritra come connettore: in Claude Impostazioni → Connettori → Aggiungi personalizzato, in ChatGPT Impostazioni → Connettori → Crea. Incolla l'indirizzo qui sotto e accedi con il tuo account Veritra. L'assistente potrà cercare le tue corrispondenze e leggere i documenti.",
    mcpCopy: "Copia indirizzo",
    linksTitle: "Link emessi",
    linksHint: "Ogni link porta al fascicolo di una gara. Revocalo quando non vuoi più lasciarlo accessibile.",
    linksEmpty: "Nessun link finora.",
    linkActive: "valido fino al {date}",
    linkRevoked: "revocato",
    linkExpired: "scaduto",
    linkOpens: "aperto {count}×",
    revoke: "Revoca",
    revokeConfirm: "Revocare il link? L'assistente non potrà più aprire il fascicolo.",
    loadFailed: "Impossibile caricare le impostazioni.",
  },
  companyProfiles: {
    menuLabel: "Profili aziendali",
    menuHint: "Più aziende in un unico account",
    screenTitle: "Profili aziendali",
    addBtn: "Aggiungi azienda",
    addNote: "Ogni profilo è un'azienda separata con il proprio profilo IA e identità per le offerte. La creazione IA di un altro profilo viene addebitata dal credito.",
    labelPlaceholder: "Nome azienda",
    icoPlaceholder: "Partita IVA",
    createBtn: "Crea",
    defaultBadge: "predefinito",
    setDefault: "Imposta come predefinito",
    rename: "Rinomina",
    renameTitle: "Nuovo nome del profilo",
    deleteBtn: "Elimina",
    deleteConfirmTitle: "Eliminare il profilo?",
    deleteConfirmBody: "La cronologia delle analisi verrà conservata.",
    cancelBtn: "Annulla",
    lastProfileError: "L'ultimo profilo non può essere eliminato.",
    limitError: "Numero massimo di profili raggiunto.",
    profileRow: "Profilo aziendale (IA)",
    identityRow: "Identità per le offerte",
    identityMissing: "identità mancante",
  },
  companyProfile: {
    menuLabel: "Profilo aziendale (IA)",
    menuHint: "Base per l'analisi IA delle gare",
    screenTitle: "Profilo aziendale",
    errorTitle: "Errore",
    noIcoTitle: "Prima l'IČO",
    noIcoBody: "Per il profilo aziendale, inserisci prima l'IČO nei dati di fatturazione.",
    noIcoCta: "Inserisci IČO",
    intro: "Il profilo aziendale (descrizione, referenze, settori) aiuta l'IA a valutare l'idoneità alle gare. Generalo automaticamente e modificalo se necessario.",
    generateBtn: "Genera profilo",
    regenerate: "Rigenera profilo",
    generating: "Generazione…",
    scanProgress: "Ricerca nel registro dei contratti — {months} mesi · {found} contratti trovati",
    analyzing: "Analisi dei contratti e delle fonti pubbliche, creazione del profilo…",
    generateHint: "L'IA costruisce il profilo da IČO e fonti pubbliche. Puoi modificarlo dopo.",
    mdLabel: "Profilo aziendale",
    mdPlaceholder: "Descrizione, settori, referenze…",
    saveBtn: "Salva profilo",
    savedTitle: "Salvato",
    savedBody: "Profilo aziendale salvato.",
    advancedWeb: "Avanzato (chat, ricerca) su veritra.io",
  },
  bidIdentity: {
    menuLabel: "Identità per le offerte",
    menuHint: "Dati per frontespizio e documenti",
    screenTitle: "Identità aziendale",
    errorTitle: "Errore",
    savedTitle: "Salvato",
    savedBody: "Identità aziendale salvata.",
    noIcoTitle: "Prima l'IČO",
    noIcoBody: "Per l'identità, inserisci prima l'IČO nei dati di fatturazione.",
    noIcoCta: "Inserisci IČO",
    complete: "Completa",
    incomplete: "Incompleta",
    aresBtn: "Carica da ARES",
    aresHint: "Compila nome, indirizzo, P.IVA, amministratori, modalità di rappresentanza e — se disponibili pubblicamente — il conto bancario (registro IVA) e l'ID della casella di posta certificata.",
    bankLabel: "Conto bancario",
    dataBoxLabel: "Casella dati",
    contactLabel: "Persona di contatto",
    contactName: "Nome",
    contactEmail: "Email",
    contactPhone: "Telefono",
    signatoryLabel: "Firmatario",
    signatoryName: "Nome",
    signatoryFunction: "Funzione",
    signatoryEmpty: "Carica da ARES o aggiungi persone manualmente.",
    signatoryPerson: "Persona",
    addSignatory: "Aggiungi persona",
    remove: "Rimuovi",
    modeSole: "Singolo",
    modeJoint: "Congiunto",
    saveBtn: "Salva identità",
  },
  settings: {
    title: "Impostazioni",
    signedInAs: "Accesso come",
    tenderTitles: "Titoli delle gare",
    tenderTitlesTranslated: "Traduzione visualizzata (tocca per l'originale)",
    tenderTitlesOriginal: "Originale visualizzato (tocca per la traduzione)",
    sectionAccount: "Account",
    sectionAccountHint: "Esci, esporta dati, elimina account",
    accountEmail: "Email",
    accountName: "Nome",
    profileBillingEmailLabel: "Email di fatturazione",
    profileBillingEmailHint: "Se diversa dall'email di accesso, le fatture vengono inviate a entrambe.",
    signOut: "Esci",
    back: "Indietro",
    searchPlaceholder: "Cerca…",
    signOutConfirmTitle: "Esci",
    signOutConfirmBody: "Vuoi davvero uscire?",
    cancel: "Annulla",
    confirm: "Esci",
    profileTitle: "Profilo",
    accountTitle: "Account",
    appearancePillSystem: "AUTO",
    appearancePillLight: "CHIARO",
    appearancePillDark: "SCURO",
    appearanceTitle: "Aspetto",
    appearanceSystem: "Sistema",
    appearanceLight: "Chiaro",
    appearanceDark: "Scuro",
    sectionNotifications: "Notifiche",
    sectionNotificationsHint: "Push, digest email, marketing",
    sectionSecurity: "Sicurezza",
    sectionSecurityHint: "Cambia password",
    sectionBilling: "Abbonamento",
    sectionBillingHint: "Piano, fatturazione, abbonamento",
    sectionCountries: "Abbonamento",
    sectionCountriesHint: "Gestisci abbonamento e paesi",
    countriesTitle: "Abbonamento",
    sectionFeedback: "Feedback",
    sectionFeedbackHint: "Segnala un bug, suggerisci un miglioramento, gara mancante",
    sectionWhatsapp: "WhatsApp",
    sectionWhatsappHint: "Scrivici direttamente su WhatsApp",
    exportTitle: "Inviami i miei dati",
    exportSubtitle: "Ti invieremo per email uno snapshot JSON del tuo account (GDPR art. 15/20) come allegato.",
    exportButton: "Invia email con i dati",
    exporting: "Invio in corso…",
    exportError: "Invio dell'esportazione non riuscito.",
    exportSentMessage: "Email di esportazione inviata a {email}.",
    deactivateTitle: "Disattiva account",
    deactivateSubtitle: "L'accesso verrà bloccato, ma i tuoi dati saranno conservati. Puoi riattivarlo tramite un link via email.",
    deactivateButton: "Disattiva account",
    deleteTitle: "Elimina account",
    deleteSubtitle: "Rimuove definitivamente i dati personali. I documenti contabili (fatture) vengono conservati per legge.",
    deleteButton: "Elimina account",
    cancelTitleDeactivate: "Conferma disattivazione",
    cancelTitleDelete: "Conferma eliminazione",
    cancelWarnAccessLost: "Perderai l'accesso all'app e al web.",
    cancelWarnSubRunsToEnd: "L'abbonamento attivo resterà valido fino al termine del periodo pagato.",
    cancelWarnNoRefund: "Nessun rimborso.",
    cancelWarnDataDeleted: "I dati personali verranno anonimizzati ed eliminati.",
    cancelWarnAccountingKept: "I documenti contabili (fatture) vengono conservati per legge.",
    cancelWarnDataKept: "I tuoi dati vengono conservati in caso di riattivazione.",
    cancelIntentDeactivate: "Ho capito e voglio disattivare il mio account.",
    cancelIntentDelete: "Ho capito e voglio eliminare definitivamente il mio account.",
    cancelSendCode: "Invia codice di verifica",
    cancelSending: "Invio in corso…",
    cancelEmailSent: "Email inviata",
    cancelEmailSentBody: "Abbiamo inviato un codice di 8 caratteri a {email}. Valido per 30 minuti.",
    cancelCodeLabel: "Codice di verifica",
    cancelCodePlaceholder: "XXXX-XXXX",
    cancelConfirm: "Conferma",
    cancelConfirming: "Conferma in corso…",
    cancelResend: "Invia di nuovo",
    cancelDoneDeactivate: "Account disattivato. Disconnessione in corso…",
    cancelDoneDelete: "Account eliminato. Disconnessione in corso…",
    cancelErrorGeneric: "Qualcosa è andato storto. Riprova.",
    billingTitle: "Abbonamento",
    billingPlanLabel: "Piano",
    billingStateLabel: "Stato",
    billingCycleLabel: "Ciclo",
    billingTrialEndsLabel: "Fine della prova",
    billingPaidUntilLabel: "Pagato fino al",
    billingPlanFree: "Gratuito",
    billingPlanPaid: "Piano a pagamento",
    billingStateTrial: "Prova",
    billingStateActive: "Attivo",
    billingStatePastDue: "Scaduto",
    billingStateSuspended: "Sospeso",
    billingStateCanceled: "Annullato",
    billingCycleMonthly: "Mensile",
    billingCycleYearly: "Annuale",
    billingCancelNotice: "L'abbonamento terminerà al termine del periodo corrente.",
    billingManageOnWeb: "Gestisci sul web",
    billingManageOnWebHint: "Gli upgrade del piano, le modifiche di pagamento e le fatture sono attualmente disponibili solo nella dashboard web.",
    billingUpgradeCta: "Aggiorna il piano",
    billingNotSet: "Non impostato",
    billingProfileSection: "Dati di fatturazione",
    billingProfileCompany: "Azienda",
    billingProfileManualToggle: "Inserisci manualmente",
    billingProfileName: "Ragione sociale",
    billingProfileIco: "Partita IVA",
    billingProfileDic: "Codice IVA",
    billingProfileAddress: "Indirizzo",
    billingProfileEmail: "Email per le fatture",
    billingModeSection: "Metodo di pagamento",
    billingModeCard: "Carta",
    billingModeInvoice: "Fattura",
    billingCycleSection: "Ciclo di fatturazione",
    billingCardSection: "Carta di pagamento",
    billingCardConnect: "Collega la carta",
    billingCardConnecting: "Apertura del checkout…",
    billingCardDisconnect: "Scollega la carta",
    billingCardExp: "Scade {month}/{year}",
    billingProformaSection: "Fattura proforma",
    billingProformaGenerate: "Emetti proforma",
    billingProformaGenerating: "Emissione in corso…",
    billingProformaRegenerate: "Rigenera proforma",
    billingProformaDelete: "Annulla",
    billingProformaActive: "Proforma attiva: {number} ({amount})",
    billingProformaConfirmDelete: "Annullare davvero la proforma corrente?",
    billingProformaConfirmRegenerate: "Annulleremo la proforma corrente e ne emetteremo una nuova. Continuare?",
    billingInvoicesSection: "Fatture",
    billingInvoicesEmpty: "Nessuna fattura ancora.",
    billingInvoicesOpenPdf: "Apri PDF",
    billingInvoicesOpening: "Apertura…",
    billingInvoicesKindProforma: "Proforma",
    billingInvoicesKindTax: "Documento fiscale",
    billingInvoicesConfirmDelete: "Annullare la fattura proforma {number}?",
    billingInvoicesDeleting: "Annullamento…",
    billingServicesSection: "Servizi attivi",
    billingAddCountry: "Aggiungi un altro paese",
    billingServicesEmpty: "Nessun servizio attivo.",
    billingServiceCancel: "Annulla il rinnovo automatico",
    billingServiceReactivate: "Attiva",
    billingServiceCanceled: "Rinnovo automatico disattivato",
    billingServicePriceMonthly: "{price} / mese IVA esclusa",
    billingServicePriceYearly: "{price} / anno IVA esclusa",
    billingServiceDeactivate: "Disattiva",
    billingServiceDeactivateConfirmTitle: "Disattivare il servizio?",
    billingServiceDeactivateConfirmBody: "Perderai immediatamente l'accesso alle gare e alle notifiche. Se il periodo di prova o quello pagato è ancora in corso, puoi riattivarlo in qualsiasi momento.",
    billingServiceDeactivateCancel: "Annulla",
    billingServiceDeactivateConfirm: "Disattiva",
    billingServiceTrialEnds: "Prova fino al {date}",
    billingServicePaidUntil: "Pagato fino al {date}",
    billingCheckoutOpening: "Apertura del checkout sicuro Stripe…",
    billingCheckoutFailed: "Apertura del checkout non riuscita.",
    billingDeepLinkSuccess: "Pagamento completato. Aggiornamento in corso…",
    billingDeepLinkCancel: "Pagamento annullato.",
    billingSavingProfile: "Salvataggio…",
    billingProfileSavedToast: "Dati di fatturazione salvati.",
    billingSaveFailed: "Salvataggio non riuscito.",
    serviceLeads: "Appalti pubblici",
    servicePricing: "API prezzi",
    serviceProcurement: "Gestione gare",
    serviceManagement: "API di gestione",
    securityTitle: "Sicurezza",
    passwordTitleChange: "Cambia password",
    passwordTitleSet: "Imposta password",
    passwordSubtitleSet: "Questo account non ha ancora una password (accedi tramite OAuth). Impostando una password potrai accedere anche con l'email.",
    currentPasswordLabel: "Password attuale",
    newPasswordLabel: "Nuova password (min. 8 caratteri)",
    newPasswordAgainLabel: "Ripeti la nuova password",
    passwordMinLengthError: "La password deve contenere almeno 8 caratteri.",
    passwordMismatchError: "Le password non corrispondono.",
    passwordSubmit: "Salva",
    passwordSubmitting: "Salvataggio…",
    passwordSavedToast: "Password salvata.",
    revokeAllTitle: "Esci da tutti i dispositivi",
    revokeAllSubtitle: "Termina immediatamente tutte le sessioni attive (web e app mobile, incluso questo dispositivo). Dovrai accedere di nuovo.",
    revokeAllBtn: "Esci da tutti i dispositivi",
    revokeAllConfirmTitle: "Uscire da tutti i dispositivi?",
    revokeAllConfirmBody: "Questo dispositivo e tutte le altre sessioni verranno disconnessi. Continuare?",
    revokeAllSuccess: "Tutte le sessioni sono state terminate.",
    notificationsTitle: "Notifiche",
    pushTitle: "Notifiche push",
    pushLabel: "Notifiche push in-app",
    pushDesc: "Interruttore principale delle notifiche su questo dispositivo.",
    pushLeadsLabel: "Nuovi bandi",
    pushLeadsDesc: "Bandi dai tuoi filtri e dalla selezione AI.",
    pushPublishLabel: "Richieste di offerta",
    pushPublishDesc: "È arrivata un'offerta, una domanda ha ricevuto risposta, esito della gara.",
    pushPermissionDenied: "Le notifiche push sono disattivate nelle impostazioni iOS. Attivale in Impostazioni → Veritra.",
    pushNotSupported: "Le notifiche push non sono disponibili sul simulatore.",
    pushNeedBuild: "Le notifiche push funzionano solo nella versione completa dell'app (App Store). Non disponibili in Expo Go.",
    pushFailed: "Attivazione delle notifiche push non riuscita: {reason}. Riprova.",
    pushChannelName: "Nuove gare",
    pushChannelDesc: "Avvisi sulle gare che corrispondono ai tuoi filtri.",
    emailTitle: "Email",
    digestLabel: "Digest giornaliero delle gare",
    digestDesc: "Ogni giorno ti invieremo per email tutte le nuove gare che corrispondono ai tuoi filtri.",
    educationalLabel: "Consigli e tutorial",
    educationalDesc: "Consigli su come usare Veritra in modo efficace e aggiornamenti sul prodotto.",
    marketingLabel: "Novità e offerte",
    marketingDesc: "Occasionali novità di prodotto e offerte speciali.",
    marketingPayingNote: "Le email di marketing sono automaticamente disattivate per gli account a pagamento.",
    loadFailed: "Caricamento delle impostazioni non riuscito.",
    saveFailed: "Salvataggio non riuscito.",
    saved: "Salvato",
  },
  feedback: {
    title: "Feedback",
    subtitle: "Dicci cosa non funziona o cosa ti manca.",
    typeLabel: "Tipo",
    kindBug: "Segnala un bug",
    kindImprovement: "Suggerisci un miglioramento",
    kindOther: "Altro",
    kindMissingTender: "Gara mancante",
    missingTenderReward: "Segnala una gara che non abbiamo ancora. Dopo la verifica, ti accrediteremo un mese di abbonamento gratuito.",
    descriptionLabel: "Descrizione",
    placeholderBug: "Descrivi il bug. Cosa stavi facendo, cosa è successo e cosa ti aspettavi?",
    placeholderImprovement: "Cosa vorresti vedere migliorato? Cosa manca o potrebbe funzionare diversamente?",
    placeholderMissingTender: "Incolla l'URL della gara o il nome della stazione appaltante e dove l'hai trovata. Dopo la verifica ti accrediteremo un mese gratuito.",
    placeholderOther: "Il tuo messaggio…",
    counter: "{current}/5000",
    submit: "Invia",
    submitting: "Invio in corso…",
    minLengthError: "Il messaggio è troppo corto.",
    monthlyCapError: "Hai già segnalato 1 gara mancante questo mese. Riprova dal 1° del mese prossimo.",
    networkError: "Errore di rete. Riprova.",
    defaultError: "Invio non riuscito. Riprova.",
    thanksTitle: "Grazie!",
    thanksBody: "Il tuo messaggio è arrivato. Lo esamineremo a breve.",
    thanksAgain: "Invia un altro",
    attachmentsAdd: "+ Aggiungi screenshot ({current}/{max})",
    attachmentsTooBig: "L'allegato supera i 5 MB.",
    docPreviewTitle: "Allegato",
    docPreviewImageFailed: "Caricamento dell'immagine non riuscito.",
    docPreviewMissingUrl: "URL del documento mancante.",
    docPreviewErrorTitle: "Visualizzazione non riuscita",
    docPreviewOpenOriginal: "Apri il file originale",
    docPreviewPreparing: "Download del documento… Gli allegati più grandi possono richiedere qualche istante.",
    docPreviewTimeout: "Impossibile preparare il documento. Riprova tra poco.",
    docZipLoading: "Estraggo l'archivio…",
    docZipEmpty: "L'archivio non contiene file.",
  },
  filters: {
    chipRegion: "Regione",
    chipRegionsN: "Regioni ({count})",
    chipPrice: "Prezzo",
    chipPriceFrom: "da {value} EUR",
    chipPriceTo: "fino a {value} EUR",
    currencyFilter: "EUR",
    includeUnknownValue: "Includi anche gli appalti senza valore indicato",
    chipDeadline: "Scadenza",
    chipDeadlineFrom: "da {date}",
    chipDeadlineTo: "fino al {date}",
    chipCategory: "Categoria",
    chipCategoryN: "Categorie ({count})",
    chipCpv: "CPV",
    chipCpvN: "CPV ({count})",
    chipZadavatel: "Stazione app.",
    chipZadavatelN: "Stazione app. ({count})",
    chipSave: "＋ Salva",
    sortTitle: "Ordina per",
    sortNewest: "Più recenti",
    sortDeadline: "Scadenza più vicina",
    sortValue: "Valore più alto",
    deadlineTitle: "Termine di presentazione",
    deadlineFromLabel: "Da",
    deadlineToLabel: "A",
    deadlineSelectRange: "Seleziona un intervallo di date",
    deadlineSelectEnd: "Dal {date} (scegli la fine)",
    deadlineSelectStart: "Fino al {date}",
    deadlineSelected: "{from} – {to}",
    categoryTitle: "Categorie",
    zadavatelTitle: "Seleziona stazione appaltante",
    cpvTitle: "Codici CPV",
    cpvSearchPlaceholder: "Cerca (codice o nome)…",
    cpvAll: "Tutti",
    cpvLevelOddil: "Divisione",
    cpvLevelSkupina: "Gruppo",
    cpvLevelTrida: "Classe",
    cpvLevelKategorie: "Categoria",
    cpvLevelPodkategorie: "Sottocategoria",
    cpvNoResults: "Nessun risultato",
    cpvEmpty: "Nessuna sottocategoria",
    saveTitle: "Salva come filtro",
    saveNamePlaceholder: "Nome del filtro (es. Costruzioni Roma)",
    saveSummaryRegions: "Regioni",
    saveSummaryValue: "Valore",
    saveSummaryCategory: "Categorie",
    saveSummaryCpv: "CPV",
    saveWarnDeadlineLost: "⚠ L'intervallo di scadenza non verrà salvato — è valido solo per i filtri temporanei.",
    saveErrName: "Inserisci un nome per il filtro (almeno 2 caratteri).",
    saveErrFailed: "Salvataggio non riuscito.",
    saveCancel: "Annulla",
    saveSubmit: "Salva",
    paywallTitle: "Attiva il servizio Appalti pubblici",
    paywallInactiveTitle: "Abbonamento",
    paywallReactivateBody: "La tua prova è valida fino al {date}. Ripristina l'accesso con un tocco.",
    paywallReactivateBtn: "Riattiva il servizio",
    paywallExpiredTrial: "La tua prova è terminata. Ti abbiamo inviato per email le istruzioni su come continuare — controlla la tua casella di posta.",
    paywallSuspended: "Il tuo accesso è in pausa. Ti abbiamo inviato per email le istruzioni — controlla la tua casella di posta.",
    paywallCanceled: "Ti abbiamo inviato per email le istruzioni su come ripristinare l'accesso — controlla la tua casella di posta.",
    paywallNoSubscription: "È necessario un abbonamento attivo. Ti abbiamo inviato le istruzioni via email.",
    paywallGoToBillingBtn: "Attiva l'abbonamento",
    paywallRecheckBtn: "Controlla di nuovo",
    paywallActivateFailed: "Attivazione non riuscita.",
    paywallReactivateFailed: "Riattivazione non riuscita.",
    paywallFineprint: "Puoi sempre gestire il tuo abbonamento in Impostazioni → Abbonamento.",
    paywallStatusError: "Caricamento dello stato del servizio non riuscito.",
  },
  oauth: {
    divider: "oppure",
    apple: "Continua con Apple",
    google: "Continua con Google",
    github: "Continua con GitHub",
    consentPre: "Continuando accetti le",
    consentVopLink: "Condizioni di servizio",
    consentAnd: "e l'",
    consentGdprLink: "Informativa sulla privacy",
  },
  purchase: {
    partnerManagedTitle: "L'abbonamento è gestito dal suo fornitore",
    partnerManagedBody: "I paesi di questo account sono impostati dall'azienda tramite cui ha ricevuto l'accesso. Per aggiungere altri paesi si rivolga a loro: qui non deve attivare né acquistare nulla.",
    title: "Abbonati a {country}",
    subtitle: "Scegli un periodo. Pagamento tramite App Store.",
    monthlyOpt: "Mensile — {price}",
    yearlyOpt: "Annuale — {price}",
    cancel: "Annulla",
    success: "{country} attivato ✓",
    failed: "Acquisto non riuscito, riprova.",
    unavailable: "Prodotto non disponibile al momento.",
    restore: "Ripristina acquisti",
    restoreDone: "Acquisti ripristinati",
    manage: "Gestisci abbonamento",
    valueLine: "Avvisi sulle gare d'appalto per {country} — appena pubblicate.",
    monthly: "Mensile",
    yearly: "Annuale",
    autoRenew: "L'abbonamento si rinnova automaticamente fino all'annullamento. Gestisci o annulla nelle impostazioni dell'App Store.",
    webAlsoPossible: "Puoi pagare anche sul web su veritra.io in Impostazioni → Pagamenti, dove ottieni uno sconto quantità per i paesi aggiuntivi.",
    terms: "Termini d'uso (EULA)",
    privacy: "Privacy",
  },
  onboardingFilter: {
    step_firma: "Azienda",
    step_obory: "Settori",
    step_uzemi: "Territorio",
    step_velikost: "Dimensione",
    step_shrnuti: "Riepilogo",
    title_firma: "La sua azienda",
    title_obory: "Cosa fornisce?",
    title_uzemi: "Dove vuole ricevere le gare?",
    title_velikost: "Quanto sono grandi gli appalti?",
    title_shrnuti: "Il suo avviso gare",
    intro_firma: "Dal numero di identificazione abbiamo cercato ciò che sappiamo della sua azienda. Con questo precompiliamo il filtro: lei deve solo confermare.",
    intro_obory: "Abbiamo preselezionato i settori in base ai suoi appalti precedenti e alla sua attività. Deselezioni ciò che non vuole o ne aggiunga altri.",
    intro_uzemi: "Clicchi sulle regioni in cui vuole ricevere gare. Senza selezione monitoriamo tutto il paese.",
    intro_velikost: "Scelga le fasce di valore degli appalti che le interessano. Le gare senza valore indicato sono sempre visibili.",
    intro_shrnuti: "Ecco come sarà il suo avviso. Può modificare tutto più tardi nell'app.",
    stepsLabel: "Passaggi della procedura",
    lookupFailed: "La ricerca non è riuscita. Continui: imposterà il filtro manualmente.",
    saveFailed: "Impossibile salvare il filtro. Riprovi.",
    profileIncomplete: "Completi i dati aziendali per avviare la prova.",
    trialFailed: "Impossibile avviare la prova. Riprovi.",
    bandUpTo: "fino a {value}",
    bandFrom: "oltre {value}",
    reasonTenders: "in base a {n} suoi appalti",
    reasonTendersNoCount: "in base ai suoi appalti",
    reasonContracts: "in base ai suoi contratti nel registro pubblico",
    reasonRegister: "in base all'attività registrata",
    reasonWeb: "in base al suo sito web",
    reasonDescription: "in base alla sua descrizione",
    reasonEntryTender: "in base alla gara da cui è arrivato/a",
    industryRequired: "Selezioni almeno un settore, altrimenti non avremo nulla da monitorare.",
    noIndustries: "Ancora nessuno",
    wholeCountry: "Tutto il paese",
    anySize: "Qualsiasi dimensione",
    allIndustries: "Tutti i settori",
    lookingUp: "Cerchiamo la sua azienda nei registri e nei dati sugli appalti…",
    lookingUpShort: "Ricerca…",
    companyId: "N. azienda {ico}",
    foundHistory: "Abbiamo trovato {tenders} gare e {contracts} contratti della sua azienda.",
    foundWeb: "Settori stimati in base al sito {domain}.",
    foundNoHistory: "Non abbiamo ancora trovato appalti della sua azienda: una breve descrizione dell'attività aiuterà.",
    noCompany: "Senza numero aziendale non sappiamo di cosa si occupa. Lo descriva in poche parole.",
    editCompany: "Modifica dati aziendali",
    describe: "Di cosa si occupa la sua azienda?",
    describeOptional: "Vuole precisare qualcosa? (facoltativo)",
    describePlaceholder: "Es. costruiamo e ripariamo tetti, lattoneria, Lombardia",
    suggest: "Proponi settori",
    suggestedIndustries: "Settori proposti",
    noSuggestedIndustries: "Non siamo ancora riusciti a stimare i settori: li scelga dall'elenco.",
    showAllIndustries: "Scegli altri settori",
    hideAllIndustries: "Nascondi elenco settori",
    mapHint: "Le regioni colorate sono quelle dove ha già appalti; il punto indica la sede.",
    regionsLabel: "Regioni",
    regionsHint: "Senza selezione monitoriamo tutto il paese.",
    band_s: "Piccoli",
    band_m: "Medi",
    band_l: "Grandi",
    band_xl: "Molto grandi",
    sizeSelected: "Selezionato: {sizes}.",
    sizeAny: "Monitoriamo gare di ogni dimensione.",
    sizeFromHistory: "Preselezionato in base al valore dei suoi appalti precedenti.",
    summaryIndustries: "Settori",
    summaryRegion: "Territorio",
    summarySize: "Dimensione",
    edit: "Modifica",
    previewLoading: "Conteggio delle gare…",
    previewFailed: "Impossibile caricare l'anteprima, ma il filtro funziona.",
    perWeek: "≈ {n} nuove gare a settimana",
    perWeekMore: "Più di {n} nuove gare a settimana",
    examples: "Esempi di gare attuali:",
    deadline: "scadenza {date}",
    noExamples: "Nelle ultime 4 settimane nulla corrispondeva a questo filtro. Provi ad aggiungere settori o regioni.",
    startTrial: "Avvia la prova gratuita di 14 giorni",
    saveFilter: "Salva filtro",
    saveAndPay: "Salva e prosegui al pagamento",
    starting: "Avvio…",
    continue: "Continua",
    back: "Indietro",
    skip: "Salta",
    noCompanyMobile: "Descriva in poche parole di cosa si occupa: proporremo i settori.",
    selectedCount: "Selezionati: {n}",
  },
  onboardingCountries: {
    title: "Seleziona i paesi",
    subtitle: "Il monitoraggio delle gare funziona per 31 paesi. Scegli quelli da cui monitorare gli appalti pubblici.",
    trialNote: "Scegli i paesi che vuoi monitorare. Puoi modificarli in qualsiasi momento nelle impostazioni.",
    icoLabel: "Partita IVA (facoltativa)",
    icoPlaceholder: "12345678",
    icoLoading: "Controllo su ARES…",
    icoNotFound: "Partita IVA non trovata in ARES.",
    icoHelp: "Compila per una fattura proforma (solo CZ).",
    currencyLabel: "Valuta",
    cycleLabel: "Ciclo",
    cycleMonthly: "Mensile",
    cycleYearly: "Annuale −10%",
    selectAll: "Seleziona tutto",
    deselectAll: "Annulla selezione",
    alreadyActive: "Attivo",
    notAvailable: "Prossimamente",
    partialCoverage: "Copertura parziale",
    activeTendersCount: "{count} gare attive",
    requestCountry: "Richiedi un paese",
    requestSubmitted: "✓ Richiesta inviata, ti ricontatteremo",
    subscribe: "Abbonati",
    requestToggle: "Non vedi il tuo paese? Richiedi di aggiungerlo →",
    requestHelper: "Dicci quale paese (e una nota se vuoi) — lo valuteremo.",
    requestPlaceholder: "es. Moldova, Albania, Serbia…",
    requestSubmit: "Invia",
    requestCancel: "Annulla",
    requestSending: "Invio in corso…",
    discountTier: "Sconto multi-paese: {pct}%",
    summaryTitle: "Riepilogo",
    summarySubtotal: "Subtotale",
    summaryDiscount: "Sconto {pct}%",
    summaryTotal: "Totale",
    summaryAfterTrial: "Dopo la prova",
    countriesCount: "{count} paesi",
    pricePerMonth: "{price}/mese",
    pricePerYear: "{price}/anno",
    cta: "Continua",
    ctaAddToTrial: "Continua",
    ctaSkip: "Salta",
    activating: "Salvataggio…",
    activateFailed: "Salvataggio non riuscito. Riprova.",
    addedNotice: "✓ Paesi aggiunti. Le loro gare appariranno a breve.",
    payCard: "Paga con carta",
    payCardShort: "Con carta",
    payInvoice: "Con fattura proforma",
    pay: "Paga",
    payChoiceTitle: "Come desideri pagare?",
    payConfirmTitle: "Aggiunta di paesi",
    payConfirmBody: "Paesi {countries}: {amount} verranno addebitati sulla carta salvata.",
    payCancel: "Annulla",
    paidNotice: "✓ Paesi pagati e attivati.",
    invoiceNotice: "La fattura proforma è stata emessa. La trovi in Impostazioni, sotto Pagamenti.",
    payFailed: "Impossibile avviare il pagamento. Riprova.",
    addSelected: "Aggiungi",
    remove: "Rimuovi",
    reactivate: "Ripristina",
    removeTitle: "Rimuovi paese",
    removeBody: "{country} resta monitorato fino al {date}, poi termina. Non verrà fatturato nel periodo successivo.",
    removeBodyNoDate: "{country} verrà rimosso dal monitoraggio. Non verrà fatturato nel periodo successivo.",
    removeConfirm: "Rimuovi",
    removeUntil: "Monitorato fino al {date}, poi termina",
    removeScheduled: "Annullamento programmato",
    removedNotice: "✓ {country} terminerà al termine del periodo e non verrà più fatturato.",
    perMonth: "/mese",
    perYear: "/anno",
    footerNote: "Puoi modificarlo in qualsiasi momento nelle impostazioni.",
    backToSettings: "Torna alle impostazioni",
    back: "Indietro",
    unsavedTitle: "Selezione non salvata",
    unsavedBody: "Hai selezionato nuovi paesi che non sono stati salvati. Tornare indietro comunque?",
    unsavedStay: "Resta",
    unsavedDiscard: "Annulla e torna indietro",
  },
  companyLookup: {
    label: "Dati di fatturazione (azienda)",
    countryLabel: "Seleziona il paese",
    other: "Altro paese",
    manualToggle: "Inserisci manualmente",
    useLookup: "Cerca",
    searchPlaceholder: "Ragione sociale o partita IVA",
    vatPlaceholder: "Partita IVA da verificare",
    viesVerified: "Partita IVA verificata — compila nome e indirizzo.",
    viesHint: "Verifica la partita IVA tramite VIES, oppure passa all'inserimento manuale.",
    idPlaceholder: "Partita IVA / numero aziendale",
    taxIdPlaceholder: "Partita IVA / codice fiscale",
    verify: "Verifica",
    notFound: "Azienda non trovata — compila manualmente qui sotto.",
    namePlaceholder: "Ragione sociale",
    addressPlaceholder: "Sede legale",
  },
  onboardingProfile: {
    title: "Completa il tuo profilo",
    subtitle: "Aggiungi i dati di contatto di base. Puoi modificarli in qualsiasi momento nelle impostazioni.",
    nameLabel: "Nome completo",
    namePlaceholder: "Maria Bianchi",
    emailLabel: "Email",
    phoneLabel: "Telefono",
    phonePlaceholder: "+39 …",
    phoneOptional: "facoltativo",
    icoLabel: "Partita IVA (facoltativa)",
    icoPlaceholder: "12345678",
    icoLoading: "Controllo su ARES…",
    icoNotFound: "Partita IVA non trovata in ARES.",
    icoHelp: "Compila per una fattura proforma (solo CZ).",
    cta: "Continua",
    saving: "Salvataggio…",
    saveFailed: "Salvataggio non riuscito. Riprova.",
    nameRequired: "Inserisci il tuo nome.",
    phoneRequiredOauth: "Per l'accesso con Google/Apple è richiesto un numero di telefono.",
    emailInvalid: "Formato email non valido.",
    consentIntro: "Per continuare ci serve il tuo consenso:",
    consentVopLabel: "Accetto le Condizioni di servizio.",
    consentGdprLabel: "Acconsento al trattamento dei dati personali (GDPR).",
    consentRequiredError: "Spunta entrambi i consensi per continuare.",
  },
  mfa: {
    titulek: "Conferma l'accesso",
    kde: "Accesso: {prohlizec}",
    vyberte: "Seleziona il numero mostrato sullo schermo.",
    nebylJsem: "Non sono stato io",
    schvaleno: "Accesso confermato.",
    zamitnuto: "Accesso rifiutato.",
    spatne: "Non è il numero giusto. Riprova.",
    neplatna: "Questa richiesta non è più valida.",
    zadna: "Nessun accesso in attesa di conferma.",
    noveTitulek: "Conferma il nuovo dispositivo",
    novePopis: "Su un altro telefono con l'app Veritra conferma l'accesso e seleziona questo numero.",
    cekam: "In attesa di conferma…",
    kodOdkaz: "Usa un codice di riserva",
    kodPopis: "Inserisci uno dei tuoi codici di riserva. Puoi crearne di nuovi su veritra.io, nelle impostazioni dell'account, sezione Sicurezza.",
    kodPole: "Codice di riserva",
    kodPotvrdit: "Accedi",
    kodSpatne: "Il codice è errato o è già stato usato.",
    vyprselo: "La richiesta è scaduta. Accedi di nuovo.",
    zpet: "Torna all'accesso",
  },
  auth: {
    registerTitle: "Crea un account",
    registerSubtitle: "Inizia a monitorare le gare d'appalto pubbliche",
    loginBtn: "Accedi",
    loginSubtitle: "Bentornato",
    showPassword: "Mostra password",
    hidePassword: "Nascondi password",
    passwordHint: "Almeno 8 caratteri.",
    openEmailApp: "Apri e-mail",
    registerBtn: "Crea un account",
    name: "Nome",
    namePh: "Mario Rossi",
    email: "E-mail",
    emailPh: "tu@email.it",
    password: "Password",
    passwordPh: "Almeno 8 caratteri",
    consentVop: "Accetto i",
    termsLink: "termini e condizioni",
    consentGdpr: "Accetto il",
    privacyLink: "trattamento dei dati personali",
    toLogin: "Hai già un account? Accedi",
    toRegister: "Non hai un account? Crealo",
    verifyTitle: "Verifica la tua e-mail",
    verifyBody: "Abbiamo inviato un link di verifica a {email}. Cliccaci sopra e poi accedi.",
    verifyGotIt: "Vai all'accesso",
    webBtn: "Accedi tramite web (Google/Apple)",
    webLoading: "Apertura…",
    errEmailInvalid: "E-mail non valida.",
    errPasswordShort: "La password deve contenere almeno 8 caratteri.",
    errConsent: "Devi accettare i termini.",
    errExists: "Esiste già un account con questa e-mail.",
    errInvalid: "E-mail o password non validi.",
    errNotVerified: "Verifica prima la tua e-mail (controlla la posta in arrivo).",
    errNetwork: "Errore di rete. Riprova.",
    errGeneric: "Qualcosa è andato storto. Riprova.",
    orContinue: "oppure continua con",
    googleBtn: "Continua con Google",
    clickwrapPrefix: "Continuando accetti i",
    clickwrapAnd: "e",
  },
  locale: { cs: "Čeština", en: "English", de: "Deutsch", sk: "Slovenčina", fr: "Français", it: "Italiano" },
};

export const dicts: Record<Locale, Dict> = {
  cs,
  en,
  de,
  sk,
  fr,
  it,
  ja: { ...(jaDict as unknown as Dict), admin: ADMIN_EN },
  pl: { ...(plDict as unknown as Dict), admin: ADMIN_EN },
  nl: { ...(nlDict as unknown as Dict), admin: ADMIN_EN },
  es: { ...(esDict as unknown as Dict), admin: ADMIN_EN },
};
