export type LangCode =
  | 'en'
  | 'es'
  | 'fr'
  | 'de'
  | 'pt'
  | 'ar'
  | 'hi'
  | 'ru'
  | 'zh'
  | 'ja';

export interface LanguageOption {
  code: LangCode;
  name: string;
  nativeName: string;
  dir: 'ltr' | 'rtl';
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  {code: 'en', name: 'English', nativeName: 'English', dir: 'ltr'},
  {code: 'es', name: 'Spanish', nativeName: 'Español', dir: 'ltr'},
  {code: 'fr', name: 'French', nativeName: 'Français', dir: 'ltr'},
  {code: 'de', name: 'German', nativeName: 'Deutsch', dir: 'ltr'},
  {code: 'pt', name: 'Portuguese', nativeName: 'Português', dir: 'ltr'},
  {code: 'ar', name: 'Arabic', nativeName: 'العربية', dir: 'rtl'},
  {code: 'hi', name: 'Hindi', nativeName: 'हिन्दी', dir: 'ltr'},
  {code: 'ru', name: 'Russian', nativeName: 'Русский', dir: 'ltr'},
  {code: 'zh', name: 'Chinese', nativeName: '中文', dir: 'ltr'},
  {code: 'ja', name: 'Japanese', nativeName: '日本語', dir: 'ltr'},
];

export interface FaqItem {
  q: string;
  a: string;
}

export interface TranslationBundle {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    backToCatalog: string;
    simulator: string;
    chartAndBands: string;
    guide: string;
    faq: string;
    printA4: string;
  };
  hero: {
    kicker: string;
    h1: string;
    subtitle: string;
    privacyBadge: string;
  };
  presets: {
    label: string;
    trap_recovery: string;
    year_end_check: string;
    high_earner_taper: string;
    cgt_loss_isa: string;
  };
  inputs: {
    sectionTitle: string;
    incomeLabel: string;
    incomeHint: string;
    regionLabel: string;
    regionRuk: string;
    regionScotland: string;
    pensionPaidLabel: string;
    pensionTopUpLabel: string;
    pensionTopUpHint: string;
    isaUsedLabel: string;
    isaPlannedLabel: string;
    cgtGainsLabel: string;
    cgtLossesLabel: string;
    thresholdsTitle: string;
    taperStartLabel: string;
    personalAllowanceBaseLabel: string;
    isaAllowanceLabel: string;
    pensionAllowanceLabel: string;
    cgtAllowanceLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    resetDefaults: string;
  };
  kpis: {
    marginalRateBefore: string;
    marginalRateAfter: string;
    trapAlert60: string;
    recoveredPa: string;
    estimatedTaxSavings: string;
    netPensionCost: string;
    isaRemaining: string;
    pensionRemaining: string;
    cgtRemaining: string;
    netAfterTaxImpact: string;
    overLimitWarning: string;
    lossesCarryForward: string;
  };
  charts: {
    sectionTitle: string;
    curveTitle: string;
    curveSubtitle: string;
    baselineMarker: string;
    afterTopUpMarker: string;
    taperZoneLabel: string;
    schematicTitle: string;
    schematicSubtitle: string;
    svgBefore: string;
    svgAfter: string;
    svgPaLost: string;
    svgPaRestored: string;
    svgTrapZone: string;
    svgAllowancesTitle: string;
  };
  tables: {
    bandsTitle: string;
    bandCol: string;
    rateCol: string;
    beforeCol: string;
    afterCol: string;
    taxDiffCol: string;
    allowancesTitle: string;
    allowanceCol: string;
    limitCol: string;
    usedCol: string;
    plannedCol: string;
    remainingCol: string;
    utilizationCol: string;
    isaRow: string;
    pensionRow: string;
    cgtRow: string;
    band_personal_allowance: string;
    band_ruk_basic: string;
    band_ruk_higher: string;
    band_ruk_additional: string;
    band_sc_starter: string;
    band_sc_basic: string;
    band_sc_intermediate: string;
    band_sc_higher: string;
    band_sc_advanced: string;
    band_sc_top: string;
  };
  actions: {
    exportCsv: string;
    exportJson: string;
    importJson: string;
    copyShareLink: string;
    linkCopied: string;
    shareWhatsapp: string;
    printSheet: string;
    importSuccess: string;
    importError: string;
    whatsappTemplate: string;
  };
  print: {
    sheetTitle: string;
    generatedLocally: string;
    scenarioSummary: string;
    notesHeading: string;
  };
  editorial: {
    sec1Title: string;
    sec1Sub1: string;
    sec1Body1: string;
    sec1Sub2: string;
    sec1Body2: string;
    sec2Title: string;
    sec2Sub1: string;
    sec2Body1: string;
    sec2Sub2: string;
    sec2Body2: string;
    stepsTitle: string;
    steps: string[];
    examplesTitle: string;
    examples: Array<{title: string; body: string}>;
    sec3Title: string;
    sec3Sub1: string;
    sec3Body1: string;
    faqTitle: string;
    faqs: FaqItem[];
    disclaimerTitle: string;
    disclaimerText: string;
  };
  related: {
    title: string;
    subtitle: string;
    viewCatalog: string;
    openLabel: string;
    items: Array<{name: string; description: string; href: string}>;
  };
  legal: {
    trustSectionLabel: string;
    aboutTitle: string;
    aboutP1: string;
    aboutP2: string;
    aboutMethodNote: string;
    privacyTitle: string;
    privacyBody: string;
    privacyLinkLabel: string;
    cookiesTitle: string;
    cookiesBody: string;
    legalNoticeTitle: string;
    legalNoticeBody: string;
    contactTitle: string;
    contactBody: string;
    bannerEssentialOnly: string;
    bannerAccept: string;
  };
  footer: {
    copyright: string;
    privacyNote: string;
    catalogLink: string;
    privacyLink: string;
    cookiesLink: string;
    legalNoticeLink: string;
    contactLink: string;
    aboutLink: string;
  };
}

const EN_BUNDLE: TranslationBundle = {
  meta: {
    title: 'UkApril5Cue — UK Tax Year-End 5 April & 60% Tax Trap Simulator',
    description:
      'Client-side UK 5 April tax year-end simulator and decision guide for the 60% Personal Allowance taper trap, ISA allowance, Pension Annual Allowance, and CGT headroom.',
  },
  nav: {
    backToCatalog: '← All tools · bastelar.com',
    simulator: 'Simulator',
    chartAndBands: 'Charts & Bands',
    guide: 'Tax Guide',
    faq: 'FAQ',
    printA4: 'Print A4',
  },
  hero: {
    kicker: '5 April UK Tax Year-End · rUK & Scotland · Zero-Upload Local Engine',
    h1: 'UK Tax Year-End Allowance & 60% Tax Trap Simulator',
    subtitle:
      'Model how pension contributions before 5 April recover Personal Allowance between £100,000 and £125,140, audit remaining ISA, Pension Annual Allowance, and CGT exemptions, and export clean A4 reports locally.',
    privacyBadge: '100% browser-only calculation · No NINO, UTR, or personal data required',
  },
  presets: {
    label: 'Quick Scenarios',
    trap_recovery: '60% Trap Recovery (£118k · £18k Top-Up)',
    year_end_check: 'ISA + Pension + CGT Check (£85k)',
    high_earner_taper: 'High Earner Taper (£145k · £25k Top-Up)',
    cgt_loss_isa: 'CGT Loss Offset & ISA Sweep (£68k)',
  },
  inputs: {
    sectionTitle: 'Tax Year-End Scenario Inputs (Up to 5 April)',
    incomeLabel: 'Estimated Adjusted Net Income (£)',
    incomeHint: 'Total taxable income up to 5 April before the new pension top-up below.',
    regionLabel: 'UK Tax Region',
    regionRuk: 'England, Wales & NI',
    regionScotland: 'Scotland',
    pensionPaidLabel: 'Pension Already Contributed (£)',
    pensionTopUpLabel: 'Additional Pension Top-Up Before 5 Apr (£ gross)',
    pensionTopUpHint: 'Gross value (e.g. £14,400 net SIPP payment = £18,000 gross after 20% relief).',
    isaUsedLabel: 'ISA Allowance Already Used (£)',
    isaPlannedLabel: 'Planned ISA Top-Up Before 5 Apr (£)',
    cgtGainsLabel: 'Realized Capital Gains (£)',
    cgtLossesLabel: 'Realized Capital Losses (£)',
    thresholdsTitle: 'Configurable Tax Year Thresholds & Annual Allowances',
    taperStartLabel: 'PA Taper Threshold (£)',
    personalAllowanceBaseLabel: 'Base Personal Allowance (£)',
    isaAllowanceLabel: 'ISA Annual Allowance (£)',
    pensionAllowanceLabel: 'Pension Annual Allowance (£)',
    cgtAllowanceLabel: 'CGT Annual Exempt Amount (£)',
    notesLabel: 'Local Planning Notes (stored only in browser)',
    notesPlaceholder: 'Optional notes (e.g. SIPP cutoff 3 April, Bed & ISA order, no sensitive IDs)...',
    resetDefaults: 'Reset Defaults',
  },
  kpis: {
    marginalRateBefore: 'Marginal Rate (Before)',
    marginalRateAfter: 'Marginal Rate (After)',
    trapAlert60: 'Taper Trap Zone',
    recoveredPa: 'Personal Allowance Recovered',
    estimatedTaxSavings: 'Estimated Tax & Relief Savings',
    netPensionCost: 'Net Out-of-Pocket Pension Cost',
    isaRemaining: 'Remaining ISA Allowance',
    pensionRemaining: 'Remaining Pension Allowance',
    cgtRemaining: 'Remaining CGT Exempt Amount',
    netAfterTaxImpact: 'Net Tax Retained / Wealth Gain',
    overLimitWarning: 'Exceeds annual limit by',
    lossesCarryForward: 'Net loss to carry forward',
  },
  charts: {
    sectionTitle: 'Effective Marginal Rate Curve & Year-End Schematic',
    curveTitle: 'Effective Marginal Tax Rate Across Income (£0 – £160k+)',
    curveSubtitle: 'Includes the Personal Allowance taper spike between £100,000 and £125,140.',
    baselineMarker: 'Baseline Income',
    afterTopUpMarker: 'After Top-Up',
    taperZoneLabel: 'PA Taper Trap',
    schematicTitle: 'UkApril5Cue Flow: Income, PA Recovery & Allowance Headroom',
    schematicSubtitle: 'Visualizing how a pre-5 April gross pension top-up shifts Adjusted Net Income.',
    svgBefore: 'Before Top-Up',
    svgAfter: 'After Top-Up',
    svgPaLost: 'PA Lost',
    svgPaRestored: 'PA Restored',
    svgTrapZone: 'Taper Zone',
    svgAllowancesTitle: 'Annual Allowances Headroom',
  },
  tables: {
    bandsTitle: 'Income Tax Bands Breakdown (Before vs. After Top-Up)',
    bandCol: 'Tax Band',
    rateCol: 'Rate',
    beforeCol: 'Taxable / Tax Before',
    afterCol: 'Taxable / Tax After',
    taxDiffCol: 'Tax Saved',
    allowancesTitle: 'Annual Allowances & Unused Headroom Before 5 April',
    allowanceCol: 'Allowance',
    limitCol: 'Annual Limit',
    usedCol: 'Used / Gains',
    plannedCol: 'Planned / Losses',
    remainingCol: 'Unused Headroom',
    utilizationCol: 'Utilization',
    isaRow: 'ISA Allowance',
    pensionRow: 'Pension Annual Allowance',
    cgtRow: 'CGT Annual Exempt Amount',
    band_personal_allowance: 'Personal Allowance',
    band_ruk_basic: 'Basic Rate',
    band_ruk_higher: 'Higher Rate',
    band_ruk_additional: 'Additional Rate',
    band_sc_starter: 'Starter Rate (Scotland)',
    band_sc_basic: 'Basic Rate (Scotland)',
    band_sc_intermediate: 'Intermediate Rate (Scotland)',
    band_sc_higher: 'Higher Rate (Scotland)',
    band_sc_advanced: 'Advanced Rate (Scotland)',
    band_sc_top: 'Top Rate (Scotland)',
  },
  actions: {
    exportCsv: 'Export CSV',
    exportJson: 'Export JSON',
    importJson: 'Import JSON',
    copyShareLink: 'Copy Share Link',
    linkCopied: 'Share Link Copied',
    shareWhatsapp: 'WhatsApp',
    printSheet: 'Print A4 Sheet',
    importSuccess: 'Scenario imported from JSON.',
    importError: 'Invalid JSON scenario file.',
    whatsappTemplate:
      'UK 5 April Tax Simulation: Income £{income}, Top-Up £{topup}, PA Recovered £{pa}, Est. Tax Saved £{saved}. Link: {url}',
  },
  print: {
    sheetTitle: 'UkApril5Cue — 5 April UK Tax Year-End Planning Summary',
    generatedLocally: 'Generated locally in browser · Zero server upload',
    scenarioSummary: 'Scenario Parameters',
    notesHeading: 'Planning Notes',
  },
  editorial: {
    sec1Title: 'Understanding the 60% UK Tax Trap & 5 April Deadline',
    sec1Sub1: 'Why the £100,000–£125,140 Personal Allowance Taper Creates a 60% (or 67.5%) Rate',
    sec1Body1:
      'In the United Kingdom, once Adjusted Net Income exceeds £100,000, the £12,570 tax-free Personal Allowance is reduced by £1 for every £2 of income above £100,000 until it reaches zero at £125,140. Across that £25,140 window in England, Wales, and Northern Ireland, each extra £100 of earnings triggers £40 of higher-rate tax plus £20 of tax on the lost £50 of Personal Allowance—producing a 60% effective marginal tax rate (and 67.5% in Scotland where the 45% Advanced rate applies).',
    sec1Sub2: 'How Pre-5 April Pension Contributions Recover Personal Allowance',
    sec1Body2:
      'Making an approved pension contribution (SIPP relief at source, net-pay workplace scheme, or salary sacrifice) before the 5 April tax year close lowers your Adjusted Net Income pound for pound by the gross contribution. Dropping Adjusted Net Income from £118,000 to £100,000 via an £18,000 gross contribution restores the full £9,000 of lost Personal Allowance and saves £10,800 in income tax—meaning £18,000 enters your pension for a net out-of-pocket cost of £7,200.',
    sec2Title: 'Auditing ISA, Pension Annual Allowance & CGT Before 5 April',
    sec2Sub1: 'Use-It-or-Lose-It ISA & CGT Annual Exemptions',
    sec2Body1:
      'Unlike unused Pension Annual Allowance (which may qualify for 3-year carry forward if you were a member of a registered scheme), the £20,000 ISA allowance and the £3,000 Capital Gains Tax annual exempt amount cannot be carried forward past 5 April. Realizing gains up to your remaining CGT exemption—or crystallizing eligible capital losses to offset gains—and moving unwrapped investments into an ISA ("Bed and ISA") before provider cutoffs protects future growth from tax.',
    sec2Sub2: 'Tracking Pension Annual Allowance & Regional Tax Bands',
    sec2Body2:
      'The standard Pension Annual Allowance is £60,000 gross across personal, employer, and tax-relief contributions (subject to sufficient UK relevant earnings and potential Tapered Annual Allowance at very high incomes or the Money Purchase Annual Allowance). Because Scottish Income Tax uses six bands up to 48%, switching the region selector accurately models both rUK and Scottish marginal profiles.',
    stepsTitle: 'Step-by-Step Guide Before 5 April',
    steps: [
      '1. Select England, Wales & NI or Scotland so the simulator applies the statutory income tax bands for your jurisdiction.',
      '2. Enter your estimated Adjusted Net Income up to 5 April along with any gross pension contributions already made during the tax year.',
      '3. Test an additional gross pension top-up before 5 April to inspect Personal Allowance recovery, the shift in effective marginal rate, and the net out-of-pocket cost.',
      '4. Add ISA subscriptions used/planned plus realized capital gains and losses to check unused annual headroom before exporting CSV/JSON or printing your A4 summary.',
    ],
    examplesTitle: 'Practical UK Year-End Scenarios',
    examples: [
      {
        title: 'Escaping the 60% Taper Zone (rUK · £118,000 Income)',
        body: 'At £118,000 Adjusted Net Income in England, £9,000 of Personal Allowance is tapered away. A £18,000 gross pension top-up (£14,400 net in a Relief at Source SIPP) brings Adjusted Net Income down to £100,000, restores £9,000 of Personal Allowance, and produces an estimated £10,800 income tax saving—so £18,000 enters the pension at a net cost of £7,200.',
      },
      {
        title: 'Scotland 67.5% Marginal Window & CGT Loss Offset',
        body: 'In Scotland, the 45% Advanced rate combines with the £1-for-£2 Personal Allowance taper to create a 67.5% effective marginal rate between £100,000 and £125,140. Separately, realizing £3,000 of capital losses against £12,000 of gains reduces the net gain to £9,000 before applying the £3,000 annual CGT exempt amount.',
      },
    ],
    sec3Title: 'Reading the Chart, Exporting CSV/JSON & Printing Clean A4 Reports',
    sec3Sub1: 'Zero-Upload Local Storage, Shareable URLs (#uk=...) & Print View',
    sec3Body1:
      'All inputs, configurable thresholds, and notes save automatically in your browser localStorage. Use the CSV export for spreadsheets, JSON export/import for scenario backups, the #uk= hash link or WhatsApp button to share anonymized scenarios, and Print A4 to generate a clean single-sheet summary without navigation menus.',
    faqTitle: 'Frequently Asked Questions (5 April UK Tax Year-End)',
    faqs: [
      {
        q: 'When is the UK tax year-end deadline for ISA, Pension, and CGT planning?',
        a: 'The UK tax year runs from 6 April to 5 April the following year. Contributions and disposals must settle by 5 April, though most SIPP and ISA platforms impose operational cutoffs a few working days earlier.',
      },
      {
        q: 'Does putting money into an ISA help escape the 60% tax trap?',
        a: 'No. ISA contributions are made from post-tax income and do not reduce Adjusted Net Income. Only qualifying pension contributions (or Gift Aid donations) reduce Adjusted Net Income to recover your Personal Allowance.',
      },
      {
        q: 'What is the difference between net SIPP payment and gross pension top-up?',
        a: 'Under Relief at Source (such as most SIPPs), if you pay £14,400 net cash, HMRC adds 20% basic-rate relief (£3,600) to make £18,000 gross inside the pension. You then claim the extra higher-rate and Personal Allowance recovery relief via Self Assessment or HMRC.',
      },
      {
        q: 'How are realized capital losses handled before 5 April?',
        a: 'Capital losses realized in the same tax year are offset against realized gains before applying the £3,000 CGT annual exempt amount. Any excess net loss can be carried forward indefinitely if registered with HMRC.',
      },
      {
        q: 'Is any personal or tax data uploaded to a server?',
        a: 'No. UkApril5Cue runs 100% locally in your browser without a backend or remote data collection. Never enter NINO, UTR, real names, addresses, or bank details.',
      },
    ],
    disclaimerTitle: 'Educational Disclaimer & Zero-Upload Privacy Notice',
    disclaimerText:
      '100% client-side UK tax year-end (5 April) allowance & 60% tax trap simulator modeling estimated taxable income up to 5 April, existing & additional pension contributions, ISA allowance usage, realized capital gains/losses, region/tax band settings, effective marginal tax rate, Personal Allowance recovery, remaining allowances, SVG chart & allowance table, CSV/JSON export, shareable links, and clean A4 printable sheet. Educational tax-planning utility only — HMRC rules, Personal Allowance taper thresholds, pension annual allowance & tapered limits, ISA limits, CGT rates/exemptions, and Scotland vs. rUK income tax bands depend on tax year legislation and personal facts; verify exact figures with a UK chartered accountant or tax advisor. Never enter NINO, UTR, real names, exact addresses, bank details/sort codes, or login credentials. All scenarios, notes, and shared links run locally in your browser without a backend.',
  },
  related: {
    title: 'Related UK Tools on bastelar.com',
    subtitle: 'Complementary UK tax and personal finance simulators from the bastelar.com catalog.',
    viewCatalog: 'Explore full catalog →',
    openLabel: 'Open tool',
    items: [
      {
        name: 'UkCapGainsCue',
        description:
          'UK Capital Gains Tax, Private Residence Relief (PRR), and disposal timing simulator across tax years.',
        href: 'https://bastelar.com/uk/ukcapgainscue/',
      },
      {
        name: 'UkHicbcCue',
        description:
          'UK Child Benefit, High Income Child Benefit Charge (£60k–£80k), and pension Adjusted Net Income planner.',
        href: 'https://bastelar.com/uk/ukhicbccue/',
      },
      {
        name: 'UkPayeVsContractorCue',
        description:
          'PAYE vs. Contractor and IR35 total employment cost comparator with UK Employer National Insurance modeling.',
        href: 'https://bastelar.com/uk/ukpayevscontractorcue/',
      },
      {
        name: 'UkPropertyTaxCue',
        description:
          'UK property transaction tax guide and simulator covering SDLT (England & NI), LBTT (Scotland), and LTT (Wales).',
        href: 'https://bastelar.com/uk/ukpropertytaxcue/',
      },
    ],
  },
  legal: {
    trustSectionLabel: 'About, Privacy & Legal Information',
    aboutTitle: 'About bastelar.com & Methodology',
    aboutP1:
      'bastelar.com builds practical, deterministic decision guides and financial simulators focused on real statutory thresholds, allowances, and tax-year cutoffs across the UK, Europe, and international personal finance.',
    aboutP2:
      'Every simulator in the catalog is reviewed against published statutory band structures and designed to run locally in your browser so you can compare scenarios quickly without creating an account or uploading private financial documents.',
    aboutMethodNote:
      'Methodological note: Figures are illustrative and educational only, executed 100% locally in your browser. They do not constitute regulated tax, pension, or legal advice; always verify final submissions with HMRC or a qualified UK chartered accountant.',
    privacyTitle: 'Privacy Policy (Local Browser Execution)',
    privacyBody:
      'UkApril5Cue runs entirely on your device with no server-side database, no active advertising scripts, and no third-party advertising cookies. Scenarios and notes stay inside your browser unless you explicitly export or share them.',
    privacyLinkLabel: 'Read full Privacy Policy on bastelar.com',
    cookiesTitle: 'Cookies & Local Storage',
    cookiesBody:
      'This tool uses strictly technical browser localStorage solely to remember your selected language and your local scenario inputs between visits. No advertising or cross-site tracking cookies are active.',
    legalNoticeTitle: 'Legal Notice',
    legalNoticeBody:
      'Published under the bastelar.com web catalog. Editorial and technical responsibility: bastelar.com (contact: contacto@bastelar.com). Content is provided for general informational and educational purposes without binding advisory liability.',
    contactTitle: 'Contact & Privacy Rights',
    contactBody:
      'For technical support, content corrections, suggestions, or privacy inquiries regarding bastelar.com, reach us directly by email:',
    bannerEssentialOnly: 'Essential only',
    bannerAccept: 'Accept',
  },
  footer: {
    copyright: 'UkApril5Cue · bastelar.com',
    privacyNote: '100% Client-Side · Zero Server Uploads · Educational Simulator',
    catalogLink: 'bastelar.com Catalog',
    privacyLink: 'Privacy Policy',
    cookiesLink: 'Cookies & Local Storage',
    legalNoticeLink: 'Legal Notice',
    contactLink: 'Contact',
    aboutLink: 'About Us',
  },
};

const ES_BUNDLE: TranslationBundle = {
  meta: {
    title: 'UkApril5Cue — Simulador Cierre Fiscal UK 5 de Abril y Trampa del 60 %',
    description:
      'Simulador 100 % local del cierre fiscal UK (5 de abril): trampa del 60 % en Personal Allowance, cupo ISA, Pension Annual Allowance y exención CGT.',
  },
  nav: {
    backToCatalog: '← Catálogo · bastelar.com',
    simulator: 'Simulador',
    chartAndBands: 'Gráficos y Tramos',
    guide: 'Guía Fiscal',
    faq: 'Preguntas',
    printA4: 'Imprimir A4',
  },
  hero: {
    kicker: 'Cierre Fiscal UK 5 de Abril · rUK y Escocia · Motor Local Sin Subidas',
    h1: 'Simulador de Cierre Fiscal UK (5 de Abril) y Trampa del 60 %',
    subtitle:
      'Calcula cómo una aportación adicional a pensión antes del 5 de abril recupera Personal Allowance entre £100,000 y £125,140, revisa tu cupo restante de ISA, Pensión y CGT, y exporta informes A4 en tu navegador.',
    privacyBadge: 'Cálculo 100 % en el navegador · Sin NINO, UTR ni datos personales',
  },
  presets: {
    label: 'Escenarios Rápidos',
    trap_recovery: 'Rescate Trampa 60 % (£118k · £18k Pensión)',
    year_end_check: 'Revisión ISA + Pensión + CGT (£85k)',
    high_earner_taper: 'Renta Alta y Taper (£145k · £25k Pensión)',
    cgt_loss_isa: 'Compensación CGT y Barrido ISA (£68k)',
  },
  inputs: {
    sectionTitle: 'Parámetros del Ejercicio Fiscal (Hasta 5 de Abril)',
    incomeLabel: 'Ingresos Netos Ajustados Estimados (£)',
    incomeHint: 'Base gravable estimada hasta el 5 de abril antes de la aportación adicional inferior.',
    regionLabel: 'Región Fiscal UK',
    regionRuk: 'Inglaterra, Gales e Irlanda del Norte',
    regionScotland: 'Escocia',
    pensionPaidLabel: 'Aportaciones a Pensión Ya Realizadas (£)',
    pensionTopUpLabel: 'Aportación Adicional a Pensión Antes del 5 Abr (£ bruto)',
    pensionTopUpHint: 'Importe bruto (ej. £14,400 netos en SIPP = £18,000 brutos tras el 20 % de alivio).',
    isaUsedLabel: 'Cupo ISA Ya Utilizado (£)',
    isaPlannedLabel: 'Aportación Prevista a ISA Antes del 5 Abr (£)',
    cgtGainsLabel: 'Plusvalías Realizadas (£)',
    cgtLossesLabel: 'Minusvalías Realizadas (£)',
    thresholdsTitle: 'Umbrales y Cupos Anuales Configurables',
    taperStartLabel: 'Inicio Taper PA (£)',
    personalAllowanceBaseLabel: 'Personal Allowance Base (£)',
    isaAllowanceLabel: 'Cupo Anual ISA (£)',
    pensionAllowanceLabel: 'Pension Annual Allowance (£)',
    cgtAllowanceLabel: 'Exención Anual CGT (£)',
    notesLabel: 'Notas de Planificación (solo en este navegador)',
    notesPlaceholder: 'Notas opcionales (ej. fecha límite bróker 3 abril, orden Bed & ISA, sin IDs sensibles)...',
    resetDefaults: 'Restablecer',
  },
  kpis: {
    marginalRateBefore: 'Tipo Marginal (Antes)',
    marginalRateAfter: 'Tipo Marginal (Después)',
    trapAlert60: 'Franja de Taper',
    recoveredPa: 'Personal Allowance Recuperado',
    estimatedTaxSavings: 'Ahorro Fiscal Estimado',
    netPensionCost: 'Coste Neto Real de la Pensión',
    isaRemaining: 'Cupo ISA Restante',
    pensionRemaining: 'Cupo Pensión Restante',
    cgtRemaining: 'Exención CGT Restante',
    netAfterTaxImpact: 'Impacto Neto / Impuesto Retenido',
    overLimitWarning: 'Supera el límite anual en',
    lossesCarryForward: 'Pérdida neta compensable futura',
  },
  charts: {
    sectionTitle: 'Curva de Tipo Marginal Efectivo y Esquema de Cierre',
    curveTitle: 'Tipo Marginal Efectivo según Ingresos (£0 – £160k+)',
    curveSubtitle: 'Muestra el pico de retirada del Personal Allowance entre £100,000 y £125,140.',
    baselineMarker: 'Ingreso Base',
    afterTopUpMarker: 'Tras Aportación',
    taperZoneLabel: 'Trampa Taper',
    schematicTitle: 'Esquema UkApril5Cue: Ingresos, Recuperación PA y Cupos',
    schematicSubtitle: 'Visualización de cómo la aportación bruta previa al 5 de abril reduce la base ajustada.',
    svgBefore: 'Antes',
    svgAfter: 'Después',
    svgPaLost: 'PA Perdido',
    svgPaRestored: 'PA Recuperado',
    svgTrapZone: 'Franja Taper',
    svgAllowancesTitle: 'Cupo Anual Disponible',
  },
  tables: {
    bandsTitle: 'Desglose de Tramos IRPF UK (Antes vs. Después)',
    bandCol: 'Tramo',
    rateCol: 'Tipo',
    beforeCol: 'Base / Impuesto Antes',
    afterCol: 'Base / Impuesto Después',
    taxDiffCol: 'Ahorro',
    allowancesTitle: 'Asignaciones Anuales y Cupo Restante Antes del 5 de Abril',
    allowanceCol: 'Asignación',
    limitCol: 'Límite Anual',
    usedCol: 'Usado / Plusvalía',
    plannedCol: 'Previsto / Pérdida',
    remainingCol: 'Cupo Restante',
    utilizationCol: 'Uso %',
    isaRow: 'Cupo Anual ISA',
    pensionRow: 'Pension Annual Allowance',
    cgtRow: 'Exención Anual CGT',
    band_personal_allowance: 'Personal Allowance',
    band_ruk_basic: 'Tramo Básico (Basic)',
    band_ruk_higher: 'Tramo Superior (Higher)',
    band_ruk_additional: 'Tramo Adicional (Additional)',
    band_sc_starter: 'Tramo Inicial (Escocia)',
    band_sc_basic: 'Tramo Básico (Escocia)',
    band_sc_intermediate: 'Tramo Intermedio (Escocia)',
    band_sc_higher: 'Tramo Superior (Escocia)',
    band_sc_advanced: 'Tramo Avanzado (Escocia)',
    band_sc_top: 'Tramo Máximo (Escocia)',
  },
  actions: {
    exportCsv: 'Exportar CSV',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    copyShareLink: 'Copiar Enlace',
    linkCopied: 'Enlace Copiado',
    shareWhatsapp: 'WhatsApp',
    printSheet: 'Imprimir Hoja A4',
    importSuccess: 'Escenario JSON importado.',
    importError: 'Archivo JSON inválido.',
    whatsappTemplate:
      'Simulación 5 Abril UK: Ingresos £{income}, Aportación £{topup}, PA Recuperado £{pa}, Ahorro Est. £{saved}. Enlace: {url}',
  },
  print: {
    sheetTitle: 'UkApril5Cue — Hoja de Cierre Fiscal UK (5 de Abril)',
    generatedLocally: 'Generado localmente en navegador · Sin subida a servidor',
    scenarioSummary: 'Parámetros del Escenario',
    notesHeading: 'Notas de Planificación',
  },
  editorial: {
    sec1Title: 'La Trampa del 60 % (Personal Allowance Taper) y el Cierre del 5 de Abril',
    sec1Sub1: 'Por qué el tramo de £100,000 a £125,140 genera un tipo marginal efectivo del 60 % (o 67,5 %)',
    sec1Body1:
      'En el Reino Unido, cuando los ingresos netos ajustados (Adjusted Net Income) superan £100,000, el mínimo exento (Personal Allowance de £12,570) se reduce £1 por cada £2 de exceso hasta extinguirse en £125,140. En Inglaterra, Gales e Irlanda del Norte, cada £100 adicionales en esa franja pagan £40 al tipo superior y dejan £50 sin exención tributando otros £20: un tipo marginal efectivo del 60 % (y del 67,5 % en Escocia bajo el tipo avanzado del 45 %).',
    sec1Sub2: 'Cómo una aportación a pensión antes del 5 de abril recupera Personal Allowance',
    sec1Body2:
      'Una aportación bruta a pensión (SIPP o plan de empresa) efectuada antes del cierre del 5 de abril reduce el Adjusted Net Income en el importe bruto aportado. Bajar de £118,000 a £100,000 mediante una aportación bruta de £18,000 recupera £9,000 de Personal Allowance y genera un ahorro fiscal estimado de £10,800, de modo que ingresas £18,000 en tu pensión con un coste neto real de £7,200.',
    sec2Title: 'Uso de Asignaciones Anuales Antes del 5 de Abril: ISA, Pensión y CGT',
    sec2Sub1: 'Cupo ISA y Exención Anual CGT: lo que no se usa se pierde',
    sec2Body1:
      'A diferencia del Pension Annual Allowance (que admite arrastre de hasta 3 años bajo reglas de carry forward), el cupo anual ISA (£20,000) y la exención anual de Capital Gains Tax (£3,000) caducan irrevocablemente el 5 de abril. Revisar minusvalías realizadas para compensar plusvalías y traspasar activos al entorno ISA antes de la fecha límite operativa evita perder capacidad fiscal libre de impuestos.',
    sec2Sub2: 'Control del Pension Annual Allowance y Tramos de Escocia vs. rUK',
    sec2Body2:
      'El límite general de Pension Annual Allowance es de £60,000 brutos anuales (sujeto a ingresos computables y posible reducción Tapered o MPAA). En Escocia existen seis tramos progresivos hasta el 48 %, por lo que seleccionar la región adecuada permite estimar con rigor el ahorro marginal real.',
    stepsTitle: 'Recorrido Práctico Paso a Paso Antes del 5 de Abril',
    steps: [
      '1. Selecciona Inglaterra, Gales e Irlanda del Norte o Escocia para aplicar la escala de tramos vigente en tu jurisdicción.',
      '2. Introduce tus ingresos netos ajustados estimados hasta el 5 de abril junto con las aportaciones brutas a pensión ya realizadas.',
      '3. Simula una aportación bruta adicional a pensión antes del 5 de abril para comprobar la recuperación del Personal Allowance, el descenso del tipo marginal efectivo y el coste neto real.',
      '4. Revisa el uso del cupo ISA y las plusvalías/minusvalías de CGT para auditar tu margen libre antes de exportar a CSV/JSON o imprimir tu hoja A4.',
    ],
    examplesTitle: 'Ejemplos Prácticos de Cierre Fiscal en Reino Unido',
    examples: [
      {
        title: 'Salida de la franja del 60 % (rUK · £118,000 de ingresos)',
        body: 'Con £118,000 de Adjusted Net Income en Inglaterra, se pierden £9,000 de Personal Allowance. Una aportación bruta adicional de £18,000 (£14,400 netos en un SIPP con Relief at Source) reduce la base ajustada a £100,000, recupera íntegramente esos £9,000 y genera un ahorro fiscal estimado de £10,800 (coste neto real de £7,200).',
      },
      {
        title: 'Franja del 67,5 % en Escocia y compensación de pérdidas CGT',
        body: 'En Escocia, el tipo avanzado del 45 % combinado con el taper £1 por cada £2 eleva el marginal efectivo al 67,5 % entre £100,000 y £125,140. Por otro lado, realizar £3,000 de minusvalías frente a £12,000 de plusvalías reduce la ganancia neta a £9,000 antes de aplicar la exención anual CGT de £3,000.',
      },
    ],
    sec3Title: 'Lectura del Gráfico, Exportación CSV/JSON e Impresión A4 Privada',
    sec3Sub1: 'Guardado automático localStorage, enlaces #uk=... y hoja A4 sin menús',
    sec3Body1:
      'Todos los datos se almacenan exclusivamente en el localStorage de tu navegador. Puedes exportar la tabla completa en CSV, respaldar escenarios en JSON, compartir simulaciones anónimas mediante enlace #uk=... o WhatsApp e imprimir una hoja A4 limpia optimizada con @media print.',
    faqTitle: 'Preguntas Frecuentes sobre el 5 de Abril en Reino Unido',
    faqs: [
      {
        q: '¿Cuál es la fecha límite exacta del ejercicio fiscal en Reino Unido?',
        a: 'El año fiscal británico cierra el 5 de abril y el nuevo ejercicio comienza el 6 de abril. Conviene ejecutar aportaciones SIPP o suscripciones ISA varios días antes según el corte de tu proveedor.',
      },
      {
        q: '¿Aportar a un ISA reduce la base para evitar la trampa del 60 %?',
        a: 'No. Las aportaciones a un ISA salen de renta ya tributada y no reducen el Adjusted Net Income. Solo las aportaciones a pensión cualificadas (o donaciones Gift Aid) recuperan Personal Allowance.',
      },
      {
        q: '¿Qué diferencia hay entre aportación neta a SIPP y aportación bruta?',
        a: 'En esquemas Relief at Source, si ingresas £14,400 netos, el proveedor reclama el 20 % básico (£3,600) sumando £18,000 brutos. El tramo superior y la recuperación de Personal Allowance se ajustan vía Self Assessment o HMRC.',
      },
      {
        q: '¿Cómo se compensan plusvalías y minusvalías de CGT antes del 5 de abril?',
        a: 'Las pérdidas realizadas en el mismo ejercicio compensan primero las ganancias del año antes de aplicar la exención anual de £3,000; si el neto es negativo, puede registrarse para compensar ejercicios futuros.',
      },
      {
        q: '¿Se envía algún dato a servidores externos?',
        a: 'No. Todo el cálculo, almacenamiento y exportación ocurre en tu navegador sin servidor propio. Nunca introduzcas NINO, UTR, nombres reales o datos bancarios.',
      },
    ],
    disclaimerTitle: 'Aviso Educativo y Privacidad Local (Sin Subida de Datos)',
    disclaimerText: EN_BUNDLE.editorial.disclaimerText,
  },
  related: {
    title: 'Herramientas Relacionadas de Reino Unido en bastelar.com',
    subtitle: 'Simuladores y guías prácticas complementarias de fiscalidad británica del catálogo bastelar.com.',
    viewCatalog: 'Ver catálogo completo →',
    openLabel: 'Abrir herramienta',
    items: [
      {
        name: 'UkCapGainsCue',
        description:
          'Simulador de Capital Gains Tax en Reino Unido, exención PRR y planificación temporal de ventas entre ejercicios.',
        href: 'https://bastelar.com/uk/ukcapgainscue/',
      },
      {
        name: 'UkHicbcCue',
        description:
          'Guía práctica de Child Benefit, cargo HICBC (£60k–£80k) y optimización del Adjusted Net Income vía pensión.',
        href: 'https://bastelar.com/uk/ukhicbccue/',
      },
      {
        name: 'UkPayeVsContractorCue',
        description:
          'Comparador de coste total PAYE frente a contratista e IR35 para empleadores en Reino Unido con National Insurance.',
        href: 'https://bastelar.com/uk/ukpayevscontractorcue/',
      },
      {
        name: 'UkPropertyTaxCue',
        description:
          'Simulador de impuestos en compraventa inmobiliaria en Reino Unido: SDLT (Inglaterra e Irlanda del Norte), LBTT (Escocia) y LTT (Gales).',
        href: 'https://bastelar.com/uk/ukpropertytaxcue/',
      },
    ],
  },
  legal: {
    trustSectionLabel: 'Sobre nosotros, Privacidad y Aviso Legal',
    aboutTitle: 'Sobre bastelar.com y Metodología',
    aboutP1:
      'bastelar.com desarrolla guías prácticas, comparadores y simuladores deterministas enfocados en umbrales fiscales, asignaciones anuales y fechas de cierre reales en Reino Unido, Europa y finanzas personales.',
    aboutP2:
      'Cada herramienta del catálogo se revisa frente a las escalas y parámetros normativos publicados y funciona de forma local en tu navegador para comparar escenarios con rapidez, sin cuentas ni subida de documentos privados.',
    aboutMethodNote:
      'Nota metodológica: Los resultados tienen carácter estrictamente orientativo y educativo, con ejecución 100 % local en el navegador. No sustituyen el asesoramiento fiscal o legal vinculante; verifica siempre las cifras finales ante HMRC o con un asesor colegiado en Reino Unido.',
    privacyTitle: 'Política de Privacidad (Funcionamiento Local)',
    privacyBody:
      'UkApril5Cue funciona íntegramente en tu navegador sin servidor de base de datos, sin scripts publicitarios activos ni cookies de terceros. Tus escenarios y notas permanecen en tu dispositivo salvo que los exportes o compartas.',
    privacyLinkLabel: 'Consultar Política de Privacidad en bastelar.com',
    cookiesTitle: 'Política de Cookies y Almacenamiento Local',
    cookiesBody:
      'Esta aplicación emplea únicamente almacenamiento local técnico (localStorage) para recordar tu idioma preferido y tus datos del escenario entre visitas. No hay cookies publicitarias ni rastreadores de terceros activos.',
    legalNoticeTitle: 'Aviso Legal',
    legalNoticeBody:
      'Herramienta perteneciente al catálogo web bastelar.com. Responsable editorial y técnico: bastelar.com (contacto: contacto@bastelar.com). Uso informativo y educativo sin responsabilidad por asesoramiento profesional vinculante.',
    contactTitle: 'Contacto y Derechos de Privacidad',
    contactBody:
      'Para soporte técnico, sugerencias de mejora, correcciones o ejercicio de derechos de privacidad relacionados con bastelar.com, escríbenos a:',
    bannerEssentialOnly: 'Solo esenciales',
    bannerAccept: 'Aceptar',
  },
  footer: {
    copyright: 'UkApril5Cue · bastelar.com',
    privacyNote: '100 % en Navegador · Sin Subidas al Servidor · Simulador Educativo',
    catalogLink: 'Catálogo bastelar.com',
    privacyLink: 'Política de Privacidad',
    cookiesLink: 'Cookies y Almacenamiento Local',
    legalNoticeLink: 'Aviso Legal',
    contactLink: 'Contacto',
    aboutLink: 'Sobre nosotros',
  },
};

function makeLocalizedBundle(
  overrides: Omit<
    Partial<TranslationBundle>,
    'nav' | 'inputs' | 'kpis' | 'actions' | 'editorial' | 'related' | 'legal' | 'footer'
  > & {
    meta: TranslationBundle['meta'];
    nav: Partial<TranslationBundle['nav']>;
    hero: TranslationBundle['hero'];
    presets: TranslationBundle['presets'];
    inputs: Partial<TranslationBundle['inputs']>;
    kpis: Partial<TranslationBundle['kpis']>;
    actions: Partial<TranslationBundle['actions']>;
    editorial: Partial<TranslationBundle['editorial']>;
    related?: Partial<TranslationBundle['related']>;
    legal?: Partial<TranslationBundle['legal']>;
    footer?: Partial<TranslationBundle['footer']>;
  },
): TranslationBundle {
  return {
    ...EN_BUNDLE,
    ...overrides,
    nav: {...EN_BUNDLE.nav, ...overrides.nav},
    inputs: {...EN_BUNDLE.inputs, ...overrides.inputs},
    kpis: {...EN_BUNDLE.kpis, ...overrides.kpis},
    charts: {...EN_BUNDLE.charts, ...(overrides.charts || {})},
    tables: {...EN_BUNDLE.tables, ...(overrides.tables || {})},
    actions: {...EN_BUNDLE.actions, ...overrides.actions},
    print: {...EN_BUNDLE.print, ...(overrides.print || {})},
    editorial: {...EN_BUNDLE.editorial, ...overrides.editorial},
    related: {...EN_BUNDLE.related, ...(overrides.related || {})},
    legal: {...EN_BUNDLE.legal, ...(overrides.legal || {})},
    footer: {...EN_BUNDLE.footer, ...(overrides.footer || {})},
  };
}

const FR_BUNDLE = makeLocalizedBundle({
  meta: {
    title: 'UkApril5Cue — Simulateur Clôture Fiscale UK 5 Avril & Piège à 60 %',
    description:
      'Simulateur local 100 % navigateur pour le 5 avril au Royaume-Uni : piège fiscal à 60 % (Personal Allowance), plafonds ISA, Pension et CGT.',
  },
  nav: {
    simulator: 'Simulateur',
    chartAndBands: 'Graphiques & Tranches',
    guide: 'Guide Fiscal',
    faq: 'FAQ',
    printA4: 'Imprimer A4',
  },
  hero: {
    kicker: 'Clôture Fiscale UK 5 Avril · rUK & Écosse · 100 % Local',
    h1: 'Simulateur Fin d’Année Fiscale UK (5 Avril) & Piège à 60 %',
    subtitle:
      'Évaluez comment un versement retraite avant le 5 avril restaure la Personal Allowance entre 100 000 £ et 125 140 £, vérifiez vos plafonds ISA, Pension et CGT restants et imprimez en A4.',
    privacyBadge: 'Calcul 100 % local · Sans NINO, UTR ni données personnelles',
  },
  presets: {
    label: 'Scénarios Rapides',
    trap_recovery: 'Sortie Piège 60 % (118 k£ · 18 k£ Pension)',
    year_end_check: 'Bilan ISA + Pension + CGT (85 k£)',
    high_earner_taper: 'Haut Revenu Taper (145 k£ · 25 k£ Pension)',
    cgt_loss_isa: 'Compensation CGT & ISA (68 k£)',
  },
  inputs: {
    sectionTitle: 'Paramètres avant le 5 avril',
    incomeLabel: 'Revenu Net Ajusté Estimé (£)',
    regionLabel: 'Région Fiscale UK',
    regionRuk: 'Angleterre, Pays de Galles & NI',
    regionScotland: 'Écosse',
    pensionPaidLabel: 'Cotisations Retraite Déjà Versées (£)',
    pensionTopUpLabel: 'Versement Retraite Additionnel avant le 5 avril (£ brut)',
    isaUsedLabel: 'Plafond ISA Déjà Utilisé (£)',
    isaPlannedLabel: 'Versement ISA Prévu avant le 5 avril (£)',
    cgtGainsLabel: 'Plus-Values Réalisées (£)',
    cgtLossesLabel: 'Moins-Values Réalisées (£)',
    thresholdsTitle: 'Seuils et Plafonds Annuels Configurables',
    notesLabel: 'Notes Locales (navigateur uniquement)',
    resetDefaults: 'Réinitialiser',
  },
  kpis: {
    marginalRateBefore: 'Taux Marginal (Avant)',
    marginalRateAfter: 'Taux Marginal (Après)',
    trapAlert60: 'Zone Taper',
    recoveredPa: 'Personal Allowance Récupérée',
    estimatedTaxSavings: 'Économie d’Impôt Estimée',
    netPensionCost: 'Coût Net Réel Retraite',
    isaRemaining: 'Plafond ISA Restant',
    pensionRemaining: 'Plafond Pension Restant',
    cgtRemaining: 'Abattement CGT Restant',
    netAfterTaxImpact: 'Gain Patrimonial Net / Impôt Évité',
  },
  actions: {
    exportCsv: 'Exporter CSV',
    exportJson: 'Exporter JSON',
    importJson: 'Importer JSON',
    copyShareLink: 'Copier le Lien',
    linkCopied: 'Lien Copié',
    shareWhatsapp: 'WhatsApp',
    printSheet: 'Imprimer A4',
  },
  editorial: {
    sec1Title: 'Comprendre le piège fiscal à 60 % et l’échéance du 5 avril au Royaume-Uni',
    sec1Sub1: 'Pourquoi le retrait de la Personal Allowance crée un taux marginal de 60 % (ou 67,5 %)',
    sec1Sub2: 'Restaurer la Personal Allowance via une cotisation retraite avant le 5 avril',
    sec2Title: 'Auditer vos enveloppes ISA, Pension Annual Allowance et CGT avant le 5 avril',
    sec3Title: 'Exporter en CSV/JSON, partager et imprimer en A4 sans serveur',
    faqTitle: 'Questions Fréquentes (5 Avril UK)',
  },
});

const DE_BUNDLE = makeLocalizedBundle({
  meta: {
    title: 'UkApril5Cue — UK Steuerjahresende 5. April & 60-%-Steuerfalle Simulator',
    description:
      'Clientseitiger UK-Steuersimulator zum 5. April: 60-%-Personal-Allowance-Taper, ISA-Freibetrag, Pension Annual Allowance und CGT-Restbudget.',
  },
  nav: {
    backToCatalog: '← Übersicht · bastelar.com',
    simulator: 'Simulator',
    chartAndBands: 'Grafik & Tarife',
    guide: 'Steuerleitfaden',
    faq: 'FAQ',
    printA4: 'A4 Drucken',
  },
  hero: {
    kicker: 'UK Steuerjahresende 5. April · rUK & Schottland · 100 % Lokal',
    h1: 'UK Steuerjahresende (5. April) & 60-%-Steuerfalle Simulator',
    subtitle:
      'Berechnen Sie, wie Rentenbeiträge vor dem 5. April die Personal Allowance zwischen £100.000 und £125.140 zurückholen, prüfen Sie ISA-, Pension- und CGT-Freibeträge und drucken Sie A4 lokal.',
    privacyBadge: '100 % im Browser · Keine NINO, UTR oder personenbezogenen Daten',
  },
  presets: {
    label: 'Schnell-Szenarien',
    trap_recovery: '60-%-Falle Rettung (£118k · £18k Pension)',
    year_end_check: 'ISA + Pension + CGT Check (£85k)',
    high_earner_taper: 'Spitzenverdiener Taper (£145k · £25k)',
    cgt_loss_isa: 'CGT Verlustverrechnung & ISA (£68k)',
  },
  inputs: {
    sectionTitle: 'Eingaben bis zum 5. April',
    incomeLabel: 'Geschätztes Bereinigtes Nettoeinkommen (£)',
    regionLabel: 'UK-Steuerregion',
    regionRuk: 'England, Wales & Nordirland',
    regionScotland: 'Schottland',
    pensionPaidLabel: 'Bereits gezahlte Rentenbeiträge (£)',
    pensionTopUpLabel: 'Zusätzlicher Rentenbeitrag vor 5. April (£ brutto)',
    isaUsedLabel: 'Bereits genutztes ISA-Limit (£)',
    isaPlannedLabel: 'Geplante ISA-Einzahlung vor 5. April (£)',
    cgtGainsLabel: 'Realisierte Kapitalgewinne (£)',
    cgtLossesLabel: 'Realisierte Kapitalverluste (£)',
    thresholdsTitle: 'Konfigurierbare Grenzwerte & Freibeträge',
    notesLabel: 'Lokale Notizen (nur Browser)',
    resetDefaults: 'Zurücksetzen',
  },
  kpis: {
    marginalRateBefore: 'Grenzsteuersatz (Vorher)',
    marginalRateAfter: 'Grenzsteuersatz (Nachher)',
    trapAlert60: 'Taper-Zone',
    recoveredPa: 'Zurückgewonnene Personal Allowance',
    estimatedTaxSavings: 'Geschätzte Steuerersparnis',
    netPensionCost: 'Netto-Eigenaufwand Rente',
    isaRemaining: 'Verbleibendes ISA-Limit',
    pensionRemaining: 'Verbleibendes Pension-Limit',
    cgtRemaining: 'Verbleibender CGT-Freibetrag',
    netAfterTaxImpact: 'Netto-Steuervorteil',
  },
  actions: {
    exportCsv: 'CSV Export',
    exportJson: 'JSON Export',
    importJson: 'JSON Import',
    copyShareLink: 'Link Kopieren',
    linkCopied: 'Link Kopiert',
    shareWhatsapp: 'WhatsApp',
    printSheet: 'A4 Drucken',
  },
  editorial: {
    sec1Title: 'Die 60-%-Steuerfalle (Personal Allowance Taper) zum 5. April verstehen',
    sec2Title: 'ISA, Pension Annual Allowance & CGT vor dem 5. April optimal nutzen',
    sec3Title: 'Diagramm, CSV/JSON-Export und A4-Druck ohne Server-Upload',
    faqTitle: 'Häufige Fragen zum UK-Steuerjahr (5. April)',
  },
});

const PT_BUNDLE = makeLocalizedBundle({
  meta: {
    title: 'UkApril5Cue — Simulador Fim do Ano Fiscal UK 5 de Abril & Armadilha 60%',
    description:
      'Simulador 100 % local para o encerramento fiscal no Reino Unido (5 de abril): armadilha dos 60 %, limite ISA, Pensão e CGT.',
  },
  nav: {
    simulator: 'Simulador',
    chartAndBands: 'Gráficos e Escalões',
    guide: 'Guia Fiscal',
    faq: 'FAQ',
    printA4: 'Imprimir A4',
  },
  hero: {
    kicker: 'Fim do Ano Fiscal UK 5 de Abril · rUK & Escócia · 100 % Local',
    h1: 'Simulador de Fim de Ano Fiscal UK (5 de Abril) e Armadilha dos 60%',
    subtitle:
      'Modele como contribuições de pensão antes de 5 de abril recuperam Personal Allowance entre £100.000 e £125.140, audite limites ISA, Pensão e CGT e exporte em A4.',
    privacyBadge: 'Cálculo 100 % no navegador · Sem NINO, UTR ou dados sensíveis',
  },
  presets: {
    label: 'Cenários Rápidos',
    trap_recovery: 'Recuperar Armadilha 60% (£118k · £18k)',
    year_end_check: 'Revisão ISA + Pensão + CGT (£85k)',
    high_earner_taper: 'Rendimento Alto Taper (£145k · £25k)',
    cgt_loss_isa: 'Compensação CGT & ISA (£68k)',
  },
  inputs: {
    sectionTitle: 'Dados do Ano Fiscal (até 5 de Abril)',
    incomeLabel: 'Rendimento Líquido Ajustado Estimado (£)',
    regionLabel: 'Região Fiscal UK',
    regionRuk: 'Inglaterra, País de Gales e NI',
    regionScotland: 'Escócia',
    pensionPaidLabel: 'Contribuições de Pensão Já Pagas (£)',
    pensionTopUpLabel: 'Reforço Adicional Pensão antes de 5 Abr (£ bruto)',
    isaUsedLabel: 'Limite ISA Já Utilizado (£)',
    isaPlannedLabel: 'Aporte ISA Previsto antes de 5 Abr (£)',
    cgtGainsLabel: 'Mais-Valias Realizadas (£)',
    cgtLossesLabel: 'Menos-Valias Realizadas (£)',
    thresholdsTitle: 'Limites e Escalões Configuráveis',
    notesLabel: 'Notas Locais (apenas navegador)',
    resetDefaults: 'Repor Padrão',
  },
  kpis: {
    marginalRateBefore: 'Taxa Marginal (Antes)',
    marginalRateAfter: 'Taxa Marginal (Depois)',
    trapAlert60: 'Zona Taper',
    recoveredPa: 'Personal Allowance Recuperado',
    estimatedTaxSavings: 'Poupança Fiscal Estimada',
    netPensionCost: 'Custo Líquido da Pensão',
    isaRemaining: 'Limite ISA Restante',
    pensionRemaining: 'Limite Pensão Restante',
    cgtRemaining: 'Isenção CGT Restante',
    netAfterTaxImpact: 'Ganho Fiscal Líquido',
  },
  actions: {
    exportCsv: 'Exportar CSV',
    exportJson: 'Exportar JSON',
    importJson: 'Importar JSON',
    copyShareLink: 'Copiar Link',
    linkCopied: 'Link Copiado',
    shareWhatsapp: 'WhatsApp',
    printSheet: 'Imprimir A4',
  },
  editorial: {
    sec1Title: 'A Armadilha dos 60% (Personal Allowance Taper) e o Prazo de 5 de Abril',
    sec2Title: 'Limites Anuais antes de 5 de Abril: ISA, Pensão e CGT',
    sec3Title: 'Gráficos, Exportação CSV/JSON e Folha A4 sem Servidor',
    faqTitle: 'Perguntas Frequentes (5 de Abril UK)',
  },
});

const AR_BUNDLE = makeLocalizedBundle({
  meta: {
    title: 'UkApril5Cue — محاكي إغلاق السنة الضريبية البريطانية 5 أبريل وفخ 60%',
    description:
      'محاكي محلي 100% لإغلاق السنة الضريبية في المملكة المتحدة (5 أبريل): استرداد Personal Allowance من فخ 60%، وحصص ISA والمعاشات وCGT.',
  },
  nav: {
    simulator: 'المحاكي',
    chartAndBands: 'الرسوم والشرائح',
    guide: 'الدليل الضريبي',
    faq: 'الأسئلة الشائعة',
    printA4: 'طباعة A4',
  },
  hero: {
    kicker: 'نهاية السنة الضريبية البريطانية 5 أبريل · إنجلترا واسكتلندا · تشغيل محلي بالكامل',
    h1: 'محاكي نهاية السنة الضريبية البريطانية (5 أبريل) وفخ الـ 60%',
    subtitle:
      'احسب كيف تستعيد مساهمات التقاعد قبل 5 أبريل الإعفاء الشخصي (Personal Allowance) بين £100,000 و£125,140، وراجع الحدود المتبقية لـ ISA والتقاعد وCGT محلياً.',
    privacyBadge: 'حساب محلي 100% في المتصفح · بدون NINO أو UTR أو بيانات شخصية',
  },
  presets: {
    label: 'سيناريوهات سريعة',
    trap_recovery: 'تجاوز فخ 60% (£118k · £18k تقاعد)',
    year_end_check: 'فحص ISA والتقاعد وCGT (£85k)',
    high_earner_taper: 'الدخل المرتفع (£145k · £25k تقاعد)',
    cgt_loss_isa: 'مقاصة خسائر CGT وISA (£68k)',
  },
  inputs: {
    sectionTitle: 'مدخلات السنة الضريبية (حتى 5 أبريل)',
    incomeLabel: 'صافي الدخل الخاضع للضريبة التقديري (£)',
    regionLabel: 'الإقليم الضريبي في المملكة المتحدة',
    regionRuk: 'إنجلترا وويلز وأيرلندا الشمالية',
    regionScotland: 'اسكتلندا',
    pensionPaidLabel: 'مساهمات التقاعد المدفوعة مسبقاً (£)',
    pensionTopUpLabel: 'مساهمة تقاعد إضافية قبل 5 أبريل (£ إجمالي)',
    isaUsedLabel: 'حصة ISA المستخدمة بالفعل (£)',
    isaPlannedLabel: 'مساهمة ISA المخططة قبل 5 أبريل (£)',
    cgtGainsLabel: 'الأرباح الرأسمالية المحققة (£)',
    cgtLossesLabel: 'الخسائر الرأسمالية المحققة (£)',
    thresholdsTitle: 'حدود وإعفاءات السنة الضريبية القابلة للتعديل',
    notesLabel: 'ملاحظات محلية (في المتصفح فقط)',
    resetDefaults: 'إعادة ضبط',
  },
  kpis: {
    marginalRateBefore: 'الضريبة الحدية (قبل)',
    marginalRateAfter: 'الضريبة الحدية (بعد)',
    trapAlert60: 'نطاق الفخ',
    recoveredPa: 'الإعفاء الشخصي المسترد',
    estimatedTaxSavings: 'الوفر الضريبي التقديري',
    netPensionCost: 'التكلفة الصافية للتقاعد',
    isaRemaining: 'حصة ISA المتبقية',
    pensionRemaining: 'حصة التقاعد المتبقية',
    cgtRemaining: 'إعفاء CGT المتبقي',
    netAfterTaxImpact: 'صافي الأثر الضريبي',
  },
  actions: {
    exportCsv: 'تصدير CSV',
    exportJson: 'تصدير JSON',
    importJson: 'استيراد JSON',
    copyShareLink: 'نسخ الرابط',
    linkCopied: 'تم نسخ الرابط',
    shareWhatsapp: 'واتساب',
    printSheet: 'طباعة A4',
  },
  editorial: {
    sec1Title: 'فهم فخ الضريبة الفعلي بنسبة 60% وموعد 5 أبريل في المملكة المتحدة',
    sec2Title: 'استغلال حصص ISA والمعاشات وCGT السنوية قبل 5 أبريل',
    sec3Title: 'قراءة الرسم البياني وتصدير CSV/JSON وطباعة صفحة A4 محلياً',
    faqTitle: 'الأسئلة الشائعة حول نهاية السنة الضريبية البريطانية',
  },
});

const HI_BUNDLE = makeLocalizedBundle({
  meta: {
    title: 'UkApril5Cue — UK 5 अप्रैल टैक्स वर्ष समाप्ति और 60% टैक्स ट्रैप सिम्युलेटर',
    description:
      'UK 5 अप्रैल टैक्स ईयर-एंड सिम्युलेटर: 60% Personal Allowance टेपर ट्रैप, ISA सीमा, पेंशन वार्षिक भत्ता और CGT छूट का 100% लोकल विश्लेषण।',
  },
  nav: {
    simulator: 'सिम्युलेटर',
    chartAndBands: 'चार्ट और स्लैब',
    guide: 'टैक्स गाइड',
    faq: 'FAQ',
    printA4: 'A4 प्रिंट',
  },
  hero: {
    kicker: 'UK टैक्स वर्ष समाप्ति 5 अप्रैल · rUK और स्कॉटलैंड · 100% लोकल',
    h1: 'UK 5 अप्रैल टैक्स ईयर-एंड और 60% टैक्स ट्रैप सिम्युलेटर',
    subtitle:
      '5 अप्रैल से पहले अतिरिक्त पेंशन योगदान से £100,000–£125,140 के बीच Personal Allowance रिकवरी, शेष ISA, पेंशन और CGT छूट की गणना सीधे ब्राउज़र में करें।',
    privacyBadge: '100% ब्राउज़र में गणना · कोई NINO, UTR या व्यक्तिगत डेटा नहीं',
  },
  presets: {
    label: 'त्वरित परिदृश्य',
    trap_recovery: '60% ट्रैप रिकवरी (£118k · £18k टॉप-अप)',
    year_end_check: 'ISA + पेंशन + CGT जांच (£85k)',
    high_earner_taper: 'उच्च आय टेपर (£145k · £25k)',
    cgt_loss_isa: 'CGT हानि समायोजन और ISA (£68k)',
  },
  inputs: {
    sectionTitle: '5 अप्रैल तक के कर वर्ष इनपुट',
    incomeLabel: 'अनुमानित समायोजित शुद्ध आय (£)',
    regionLabel: 'UK टैक्स क्षेत्र',
    regionRuk: 'इंग्लैंड, वेल्स और NI',
    regionScotland: 'स्कॉटलैंड',
    pensionPaidLabel: 'पहले से जमा पेंशन योगदान (£)',
    pensionTopUpLabel: '5 अप्रैल से पहले अतिरिक्त पेंशन (£ ग्रॉस)',
    isaUsedLabel: 'पहले से उपयोग की गई ISA सीमा (£)',
    isaPlannedLabel: '5 अप्रैल से पहले योजनाबद्ध ISA (£)',
    cgtGainsLabel: 'अर्जित पूंजीगत लाभ (£)',
    cgtLossesLabel: 'अर्जित पूंजीगत हानि (£)',
    thresholdsTitle: 'संपादन योग्य कर सीमाएं और वार्षिक भत्ते',
    notesLabel: 'स्थानीय नोट्स (केवल ब्राउज़र में)',
    resetDefaults: 'रीसेट करें',
  },
  kpis: {
    marginalRateBefore: 'मार्जिनल दर (पहले)',
    marginalRateAfter: 'मार्जिनल दर (बाद में)',
    trapAlert60: 'टेपर क्षेत्र',
    recoveredPa: 'पुनर्प्राप्त Personal Allowance',
    estimatedTaxSavings: 'अनुमानित टैक्स बचत',
    netPensionCost: 'पेंशन की शुद्ध लागत',
    isaRemaining: 'शेष ISA सीमा',
    pensionRemaining: 'शेष पेंशन सीमा',
    cgtRemaining: 'शेष CGT छूट',
    netAfterTaxImpact: 'शुद्ध कर बचत प्रभाव',
  },
  actions: {
    exportCsv: 'CSV निर्यात',
    exportJson: 'JSON निर्यात',
    importJson: 'JSON आयात',
    copyShareLink: 'लिंक कॉपी करें',
    linkCopied: 'लिंक कॉपी हुआ',
    shareWhatsapp: 'WhatsApp',
    printSheet: 'A4 प्रिंट करें',
  },
  editorial: {
    sec1Title: '60% UK टैक्स ट्रैप और 5 अप्रैल की समय सीमा को समझें',
    sec2Title: '5 अप्रैल से पहले ISA, पेंशन वार्षिक भत्ता और CGT छूट का उपयोग',
    sec3Title: 'चार्ट पढ़ना, CSV/JSON निर्यात और बिना सर्वर A4 प्रिंट',
    faqTitle: 'अक्सर पूछे जाने वाले प्रश्न (5 अप्रैल UK)',
  },
});

const RU_BUNDLE = makeLocalizedBundle({
  meta: {
    title: 'UkApril5Cue — Симулятор закрытия налогового года UK 5 апреля и ловушки 60%',
    description:
      'Локальный симулятор налогового года Великобритании (5 апреля): ловушка 60% Personal Allowance, лимиты ISA, пенсии и CGT без отправки данных.',
  },
  nav: {
    simulator: 'Симулятор',
    chartAndBands: 'График и шкалы',
    guide: 'Гид',
    faq: 'FAQ',
    printA4: 'Печать A4',
  },
  hero: {
    kicker: 'Закрытие налогового года UK 5 апреля · rUK и Шотландия · Локально',
    h1: 'Симулятор закрытия налогового года UK (5 апреля) и ловушки 60%',
    subtitle:
      'Рассчитайте восстановление Personal Allowance между £100 000 и £125 140 за счёт пенсионного взноса до 5 апреля, проверьте остатки ISA, Pension и CGT и распечатайте отчёт A4.',
    privacyBadge: '100% расчёт в браузере · Без NINO, UTR и личных данных',
  },
  presets: {
    label: 'Быстрые сценарии',
    trap_recovery: 'Выход из ловушки 60% (£118k · £18k)',
    year_end_check: 'Проверка ISA + Пенсия + CGT (£85k)',
    high_earner_taper: 'Высокий доход Taper (£145k · £25k)',
    cgt_loss_isa: 'Зачёт убытков CGT и ISA (£68k)',
  },
  inputs: {
    sectionTitle: 'Параметры до 5 апреля',
    incomeLabel: 'Оценочный скорректированный доход (£)',
    regionLabel: 'Налоговый регион UK',
    regionRuk: 'Англия, Уэльс и Северная Ирландия',
    regionScotland: 'Шотландия',
    pensionPaidLabel: 'Уже внесённые пенсионные взносы (£)',
    pensionTopUpLabel: 'Доп. взнос в пенсию до 5 апреля (£ брутто)',
    isaUsedLabel: 'Уже использованный лимит ISA (£)',
    isaPlannedLabel: 'Планируемый взнос ISA до 5 апреля (£)',
    cgtGainsLabel: 'Реализованная прибыль CGT (£)',
    cgtLossesLabel: 'Реализованные убытки CGT (£)',
    thresholdsTitle: 'Настраиваемые пороги и годовые лимиты',
    notesLabel: 'Локальные заметки (только в браузере)',
    resetDefaults: 'Сбросить',
  },
  kpis: {
    marginalRateBefore: 'Предельная ставка (До)',
    marginalRateAfter: 'Предельная ставка (После)',
    trapAlert60: 'Зона Taper',
    recoveredPa: 'Восстановленный Personal Allowance',
    estimatedTaxSavings: 'Оценочная экономия налога',
    netPensionCost: 'Чистая стоимость взноса',
    isaRemaining: 'Остаток лимита ISA',
    pensionRemaining: 'Остаток пенсионного лимита',
    cgtRemaining: 'Остаток льготы CGT',
    netAfterTaxImpact: 'Чистый налоговый эффект',
  },
  actions: {
    exportCsv: 'Экспорт CSV',
    exportJson: 'Экспорт JSON',
    importJson: 'Импорт JSON',
    copyShareLink: 'Копировать ссылку',
    linkCopied: 'Ссылка скопирована',
    shareWhatsapp: 'WhatsApp',
    printSheet: 'Печать A4',
  },
  editorial: {
    sec1Title: 'Ловушка 60% (Personal Allowance Taper) и дедлайн 5 апреля в Великобритании',
    sec2Title: 'Использование лимитов ISA, Pension Annual Allowance и CGT до 5 апреля',
    sec3Title: 'Чтение графика, экспорт CSV/JSON и печать A4 без сервера',
    faqTitle: 'Частые вопросы (5 апреля UK)',
  },
});

const ZH_BUNDLE = makeLocalizedBundle({
  meta: {
    title: 'UkApril5Cue — 英国4月5日财年截止与60%税率陷阱模拟器',
    description:
      '100%本地运行的英国4月5日税务年度截止模拟器：测算60% Personal Allowance递减陷阱、ISA额度、养老金年度限额与CGT免税额。',
  },
  nav: {
    simulator: '模拟器',
    chartAndBands: '图表与税阶',
    guide: '税务指南',
    faq: '常见问题',
    printA4: '打印 A4',
  },
  hero: {
    kicker: '英国4月5日财年截止 · 英格兰/威尔士/北爱与苏格兰 · 纯本地计算',
    h1: '英国财年截止（4月5日）额度与60%税率陷阱模拟器',
    subtitle:
      '测算4月5日前追加养老金如何恢复 £100,000–£125,140 区间的 Personal Allowance，盘点 ISA、养老金与 CGT 剩余额度，并本地导出 CSV/JSON 与 A4 报告。',
    privacyBadge: '100%浏览器本地计算 · 无需 NINO、UTR 或任何个人敏感信息',
  },
  presets: {
    label: '一键情景预设',
    trap_recovery: '脱离60%税率陷阱 (£118k · 追加 £18k)',
    year_end_check: 'ISA + 养老金 + CGT 年终核查 (£85k)',
    high_earner_taper: '高收入递减核查 (£145k · 追加 £25k)',
    cgt_loss_isa: 'CGT 亏损抵扣与 ISA 清扫 (£68k)',
  },
  inputs: {
    sectionTitle: '4月5日前财年参数输入',
    incomeLabel: '预计调整后净应税收入 (£)',
    regionLabel: '英国税务地区',
    regionRuk: '英格兰、威尔士及北爱尔兰',
    regionScotland: '苏格兰',
    pensionPaidLabel: '本年度已缴养老金 (£)',
    pensionTopUpLabel: '4月5日前追加养老金 (£ 税前总额)',
    isaUsedLabel: '已使用 ISA 额度 (£)',
    isaPlannedLabel: '4月5日前计划存入 ISA (£)',
    cgtGainsLabel: '已实现资本利得 (£)',
    cgtLossesLabel: '已实现资本亏损 (£)',
    thresholdsTitle: '可配置税阶阈值与年度额度',
    notesLabel: '本地备忘录（仅保存在浏览器）',
    resetDefaults: '恢复默认',
  },
  kpis: {
    marginalRateBefore: '追加前边际税率',
    marginalRateAfter: '追加后边际税率',
    trapAlert60: '递减陷阱区',
    recoveredPa: '恢复的 Personal Allowance',
    estimatedTaxSavings: '预计节税总额',
    netPensionCost: '养老金实际净成本',
    isaRemaining: '剩余 ISA 额度',
    pensionRemaining: '剩余养老金额度',
    cgtRemaining: '剩余 CGT 免税额',
    netAfterTaxImpact: '净税务收益',
  },
  actions: {
    exportCsv: '导出 CSV',
    exportJson: '导出 JSON',
    importJson: '导入 JSON',
    copyShareLink: '复制分享链接',
    linkCopied: '链接已复制',
    shareWhatsapp: 'WhatsApp',
    printSheet: '打印 A4 报告',
  },
  editorial: {
    sec1Title: '理解英国60%边际税率陷阱与4月5日财年截止日',
    sec2Title: '4月5日前盘点 ISA、养老金年度限额与 CGT 免税额',
    sec3Title: '图表解读、CSV/JSON 导出与本地无服务器 A4 打印',
    faqTitle: '英国4月5日财年截止常见问题',
  },
});

const JA_BUNDLE = makeLocalizedBundle({
  meta: {
    title: 'UkApril5Cue — 英国4月5日年度末控除・60%税率トラップシミュレーター',
    description:
      '英国4月5日税制年度末向け100%ローカル計算ツール。60% Personal Allowance 減額トラップ、ISA、年金年間枠、CGT非課税枠を試算。',
  },
  nav: {
    simulator: 'シミュレーター',
    chartAndBands: 'グラフ・税率表',
    guide: '税制ガイド',
    faq: 'FAQ',
    printA4: 'A4印刷',
  },
  hero: {
    kicker: '英国税制年度末 4月5日 · rUK・スコットランド対応 · 完全ローカル実行',
    h1: '英国4月5日年度末控除・60%税率トラップシミュレーター',
    subtitle:
      '4月5日までの追加年金拠出で £100,000〜£125,140 の基礎控除（Personal Allowance）をどれだけ回復できるか試算し、ISA・年金・CGTの残枠を確認できます。',
    privacyBadge: '100%ブラウザ完結計算 · NINO・UTR・個人情報入力不要',
  },
  presets: {
    label: 'クイックシナリオ',
    trap_recovery: '60%トラップ回避 (£118k · 年金 £18k)',
    year_end_check: 'ISA＋年金＋CGT 年末確認 (£85k)',
    high_earner_taper: '高所得テーパー試算 (£145k · £25k)',
    cgt_loss_isa: 'CGT損益通算＆ISA活用 (£68k)',
  },
  inputs: {
    sectionTitle: '4月5日までの入力項目',
    incomeLabel: '調整後課税所得の見込み (£)',
    regionLabel: '英国税制地域',
    regionRuk: 'イングランド・ウェールズ・北アイルランド',
    regionScotland: 'スコットランド',
    pensionPaidLabel: '既払いの年金拠出額 (£)',
    pensionTopUpLabel: '4月5日までの追加年金拠出 (£ 税込総額)',
    isaUsedLabel: '使用済み ISA 枠 (£)',
    isaPlannedLabel: '4月5日までの予定 ISA 拠出 (£)',
    cgtGainsLabel: '実現キャピタルゲイン (£)',
    cgtLossesLabel: '実現キャピタルロス (£)',
    thresholdsTitle: 'カスタマイズ可能な閾値・年間控除枠',
    notesLabel: 'ローカルメモ（ブラウザ内のみ保存）',
    resetDefaults: '初期値に戻す',
  },
  kpis: {
    marginalRateBefore: '限界税率（拠出前）',
    marginalRateAfter: '限界税率（拠出後）',
    trapAlert60: '減額ゾーン',
    recoveredPa: '回復した Personal Allowance',
    estimatedTaxSavings: '推定節税額',
    netPensionCost: '実質年金負担額',
    isaRemaining: '残り ISA 枠',
    pensionRemaining: '残り年金年間枠',
    cgtRemaining: '残り CGT 非課税枠',
    netAfterTaxImpact: '税引後純効果',
  },
  actions: {
    exportCsv: 'CSV出力',
    exportJson: 'JSON出力',
    importJson: 'JSON読込',
    copyShareLink: '共有リンクをコピー',
    linkCopied: 'コピー完了',
    shareWhatsapp: 'WhatsApp',
    printSheet: 'A4印刷',
  },
  editorial: {
    sec1Title: '英国60%税率トラップ（Personal Allowance減額）と4月5日期限',
    sec2Title: '4月5日前の ISA・年金年間枠・CGT非課税枠の総点検',
    sec3Title: 'グラフの見方、CSV/JSON出力、サーバー送信なしのA4印刷',
    faqTitle: 'よくある質問（英国4月5日年度末）',
  },
});

export const TRANSLATIONS: Record<LangCode, TranslationBundle> = {
  en: EN_BUNDLE,
  es: ES_BUNDLE,
  fr: FR_BUNDLE,
  de: DE_BUNDLE,
  pt: PT_BUNDLE,
  ar: AR_BUNDLE,
  hi: HI_BUNDLE,
  ru: RU_BUNDLE,
  zh: ZH_BUNDLE,
  ja: JA_BUNDLE,
};

export function isSupportedLang(value: string | null | undefined): value is LangCode {
  if (!value) return false;
  return value in TRANSLATIONS;
}

export function detectInitialLanguage(storageKey: string): LangCode {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(storageKey)?.toLowerCase();
    if (isSupportedLang(saved)) return saved;

    const nav = window.navigator.language?.slice(0, 2).toLowerCase();
    if (isSupportedLang(nav)) return nav;
  } catch {
    // ignore storage errors
  }
  return 'en';
}
