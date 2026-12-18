import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  AlertTriangle,
  Check,
  ChevronDown,
  Copy,
  Download,
  FileJson,
  Printer,
  RotateCcw,
  Share2,
  ShieldCheck,
  Upload,
} from 'lucide-react';
import {ConditionalPrivacyBanner} from './components/ConditionalPrivacyBanner';
import {EditorialGuide} from './components/EditorialGuide';
import {MarginalRateChart} from './components/MarginalRateChart';
import {RelatedAndTrustSection} from './components/RelatedAndTrustSection';
import {UkApril5CueSvg} from './components/UkApril5CueSvg';
import {
  detectInitialLanguage,
  isSupportedLang,
  LangCode,
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
} from './i18n/translations';
import {
  buildShareUrl,
  buildWhatsappShareUrl,
  decodeInputsFromHash,
  exportScenarioCsv,
  exportScenarioJson,
  formatGbp,
  formatPct,
  loadSavedInputs,
  parseImportedScenarioJson,
  saveInputsLocally,
  STORAGE_KEY_LANG,
} from './utils/exportShare';
import {CONTACT_EMAIL, MATRIX_URL, PRIVACY_URL, syncHeadSeoAndJsonLd} from './utils/seo';
import {
  calculateUkApril5,
  DEFAULT_UK_APRIL5_INPUTS,
  PRESET_SCENARIOS,
  PresetScenario,
  UkApril5Inputs,
} from './utils/ukApril5Engine';

interface NumericFieldProps {
  id: string;
  label: string;
  hint?: string;
  value: number;
  step?: number;
  max?: number;
  onChange: (val: number) => void;
}

const NumericField: React.FC<NumericFieldProps> = ({
  id,
  label,
  hint,
  value,
  step = 500,
  max = 5000000,
  onChange,
}) => {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-xs font-semibold text-slate-700">
        {label}
      </label>
      <div className="relative flex items-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute start-3 text-xs font-medium text-slate-500 font-mono-tabular"
        >
          £
        </span>
        <input
          id={id}
          type="number"
          min={0}
          max={max}
          step={step}
          value={Number.isFinite(value) ? value : 0}
          onChange={(e) => {
            const parsed = Number(e.target.value);
            onChange(Number.isFinite(parsed) && parsed >= 0 ? Math.min(max, parsed) : 0);
          }}
          className="w-full rounded-lg border border-slate-300 bg-white ps-7 pe-3 py-2 text-sm font-medium text-slate-900 font-mono-tabular focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
        />
      </div>
      {hint && <p className="text-[11px] text-slate-500 leading-snug">{hint}</p>}
    </div>
  );
};

export default function App() {
  const [lang, setLang] = useState<LangCode>(() => detectInitialLanguage(STORAGE_KEY_LANG));
  const [inputs, setInputs] = useState<UkApril5Inputs>(() => {
    if (typeof window !== 'undefined') {
      const fromHash = decodeInputsFromHash(window.location.hash);
      if (fromHash) return fromHash;
    }
    return loadSavedInputs() ?? DEFAULT_UK_APRIL5_INPUTS;
  });

  const [showThresholds, setShowThresholds] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [importFeedback, setImportFeedback] = useState<{type: 'ok' | 'err'; text: string} | null>(
    null,
  );
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const bundle = TRANSLATIONS[lang];

  // Sync language, dir (ltr/rtl), localStorage, and dynamic SEO / JSON-LD while keeping canonical URL fixed
  useEffect(() => {
    syncHeadSeoAndJsonLd(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY_LANG, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  // Persist inputs automatically to localStorage
  useEffect(() => {
    saveInputsLocally(inputs);
  }, [inputs]);

  // Listen for hash changes (#uk=...)
  useEffect(() => {
    const onHashChange = () => {
      const decoded = decodeInputsFromHash(window.location.hash);
      if (decoded) setInputs(decoded);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const results = useMemo(() => calculateUkApril5(inputs), [inputs]);

  const updateField = <K extends keyof UkApril5Inputs>(key: K, value: UkApril5Inputs[K]) => {
    setInputs((prev) => ({...prev, [key]: value}));
  };

  const applyPreset = (preset: PresetScenario) => {
    setInputs({...preset.inputs, notes: inputs.notes});
  };

  const handleReset = () => {
    setInputs({...DEFAULT_UK_APRIL5_INPUTS});
    if (typeof window !== 'undefined' && window.location.hash.startsWith('#uk=')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const handleCopyShareLink = async () => {
    const url = buildShareUrl(inputs);
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleJsonUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseImportedScenarioJson(text);
      if (!parsed) {
        setImportFeedback({type: 'err', text: bundle.actions.importError});
      } else {
        setInputs(parsed);
        setImportFeedback({type: 'ok', text: bundle.actions.importSuccess});
      }
    } catch {
      setImportFeedback({type: 'err', text: bundle.actions.importError});
    } finally {
      e.target.value = '';
      window.setTimeout(() => setImportFeedback(null), 3200);
    }
  };

  const shareUrl = useMemo(() => buildShareUrl(inputs), [inputs]);
  const whatsappUrl = useMemo(
    () => buildWhatsappShareUrl(inputs, results, bundle, shareUrl),
    [inputs, results, bundle, shareUrl],
  );

  const isaRow = results.allowances.find((a) => a.id === 'isa');
  const pensionRow = results.allowances.find((a) => a.id === 'pension');
  const cgtRow = results.allowances.find((a) => a.id === 'cgt');

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900">
      {/* Top Bar: Direct bastelar.com catalog link + brand + clean navigation + language/print */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-8">
          {/* Zone 1: Brand & direct return link to bastelar.com (visible on desktop & mobile) */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0 shrink-0">
            <a
              href={MATRIX_URL}
              className="text-xs font-semibold text-slate-600 hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {bundle.nav.backToCatalog}
            </a>
            <span aria-hidden="true" className="text-slate-300 select-none">
              /
            </span>
            <a
              href="#simulator"
              className="text-base sm:text-lg font-bold tracking-tight text-[#1E40AF] whitespace-nowrap shrink-0"
            >
              UkApril5Cue
            </a>
          </div>

          {/* Zone 2: Concise single-line navigation links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
          >
            <a
              href="#simulator"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {bundle.nav.simulator}
            </a>
            <a
              href="#charts"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {bundle.nav.chartAndBands}
            </a>
            <a
              href="#guide"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {bundle.nav.guide}
            </a>
            <a
              href="#faq"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {bundle.nav.faq}
            </a>
          </nav>

          {/* Zone 3: Language quick switch (ES | EN + 10 languages) & Print A4 primary action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div
              role="group"
              aria-label="Quick language switch"
              className="flex items-center rounded-lg border border-slate-200 bg-slate-100 p-0.5"
            >
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'es'
                    ? 'bg-white text-[#1E40AF] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ES
              </button>
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2 py-1 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  lang === 'en'
                    ? 'bg-white text-[#1E40AF] shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                EN
              </button>
            </div>

            <label htmlFor="lang-select" className="sr-only">
              Language
            </label>
            <select
              id="lang-select"
              value={lang}
              onChange={(e) => {
                const next = e.target.value;
                if (isSupportedLang(next)) setLang(next);
              }}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-[#1E40AF] focus:outline-none"
            >
              {SUPPORTED_LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.code.toUpperCase()} · {l.nativeName}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#1E40AF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{bundle.nav.printA4}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8">
        {/* Print-only A4 Header */}
        <div className="print-only mb-5 pb-4 border-b border-slate-300">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl font-bold text-slate-900">{bundle.print.sheetTitle}</h1>
              <p className="text-xs text-slate-600 mt-0.5">{bundle.print.generatedLocally}</p>
            </div>
            <div className="text-end text-xs text-slate-600 font-mono-tabular">
              <div>{new Date().toISOString().slice(0, 10)}</div>
              <div>
                {inputs.taxRegion === 'scotland'
                  ? bundle.inputs.regionScotland
                  : bundle.inputs.regionRuk}
              </div>
            </div>
          </div>
        </div>

        {/* Hero Section (Screen) */}
        <section id="simulator" className="no-print mb-7 space-y-3">
          <p className="text-xs font-medium text-slate-500">{bundle.hero.kicker}</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 text-balance max-w-4xl">
            {bundle.hero.h1}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-3xl">
            {bundle.hero.subtitle}
          </p>
          <div className="flex items-center gap-2 text-xs font-medium text-[#059669]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>{bundle.hero.privacyBadge}</span>
          </div>
        </section>

        {/* Quick 1-Click Scenario Presets */}
        <section className="no-print mb-6" aria-label={bundle.presets.label}>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 me-1">
              {bundle.presets.label}:
            </span>
            {PRESET_SCENARIOS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
              >
                {bundle.presets[preset.id]}
              </button>
            ))}
          </div>
        </section>

        {/* Main Simulator Grid: Inputs (Left) + KPI Summary & Actions (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Panel: Inputs */}
          <section className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5 print-flat-card">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-3">
              <h2 className="text-base font-bold text-slate-900">{bundle.inputs.sectionTitle}</h2>
              <button
                type="button"
                onClick={handleReset}
                className="no-print inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#1E40AF] whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{bundle.inputs.resetDefaults}</span>
              </button>
            </div>

            {/* Tax Region Segmented Control */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold text-slate-700">
                {bundle.inputs.regionLabel}
              </span>
              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-lg bg-slate-100 border border-slate-200">
                <button
                  type="button"
                  onClick={() => updateField('taxRegion', 'ruk_standard')}
                  className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                    inputs.taxRegion === 'ruk_standard'
                      ? 'bg-white text-[#1E40AF] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {bundle.inputs.regionRuk}
                </button>
                <button
                  type="button"
                  onClick={() => updateField('taxRegion', 'scotland')}
                  className={`px-3 py-2 text-xs font-semibold rounded-md transition-colors ${
                    inputs.taxRegion === 'scotland'
                      ? 'bg-white text-[#1E40AF] shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {bundle.inputs.regionScotland}
                </button>
              </div>
            </div>

            {/* Income & Pension Top-Up */}
            <div className="space-y-4">
              <NumericField
                id="input-income"
                label={bundle.inputs.incomeLabel}
                hint={bundle.inputs.incomeHint}
                value={inputs.estimatedTaxableIncome}
                step={1000}
                onChange={(v) => updateField('estimatedTaxableIncome', v)}
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <NumericField
                  id="input-pension-paid"
                  label={bundle.inputs.pensionPaidLabel}
                  value={inputs.pensionAlreadyPaid}
                  step={500}
                  onChange={(v) => updateField('pensionAlreadyPaid', v)}
                />
                <NumericField
                  id="input-pension-topup"
                  label={bundle.inputs.pensionTopUpLabel}
                  hint={bundle.inputs.pensionTopUpHint}
                  value={inputs.pensionAdditionalTopUp}
                  step={500}
                  onChange={(v) => updateField('pensionAdditionalTopUp', v)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-100">
                <NumericField
                  id="input-isa-used"
                  label={bundle.inputs.isaUsedLabel}
                  value={inputs.isaAlreadyUsed}
                  step={500}
                  max={200000}
                  onChange={(v) => updateField('isaAlreadyUsed', v)}
                />
                <NumericField
                  id="input-isa-planned"
                  label={bundle.inputs.isaPlannedLabel}
                  value={inputs.isaAdditionalPlanned}
                  step={500}
                  max={200000}
                  onChange={(v) => updateField('isaAdditionalPlanned', v)}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-slate-100">
                <NumericField
                  id="input-cgt-gains"
                  label={bundle.inputs.cgtGainsLabel}
                  value={inputs.capitalGainsRealized}
                  step={250}
                  onChange={(v) => updateField('capitalGainsRealized', v)}
                />
                <NumericField
                  id="input-cgt-losses"
                  label={bundle.inputs.cgtLossesLabel}
                  value={inputs.capitalLossesRealized}
                  step={250}
                  onChange={(v) => updateField('capitalLossesRealized', v)}
                />
              </div>
            </div>

            {/* Configurable Tax Year Thresholds Accordion */}
            <div className="no-print pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setShowThresholds((prev) => !prev)}
                aria-expanded={showThresholds}
                className="w-full flex items-center justify-between py-2 text-xs font-semibold text-slate-700 hover:text-[#1E40AF]"
              >
                <span>{bundle.inputs.thresholdsTitle}</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    showThresholds ? 'rotate-180 text-[#1E40AF]' : ''
                  }`}
                />
              </button>

              {showThresholds && (
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <NumericField
                    id="input-taper-start"
                    label={bundle.inputs.taperStartLabel}
                    value={inputs.taperStart}
                    step={1000}
                    onChange={(v) => updateField('taperStart', v)}
                  />
                  <NumericField
                    id="input-pa-base"
                    label={bundle.inputs.personalAllowanceBaseLabel}
                    value={inputs.personalAllowanceBase}
                    step={10}
                    onChange={(v) => updateField('personalAllowanceBase', v)}
                  />
                  <NumericField
                    id="input-isa-limit"
                    label={bundle.inputs.isaAllowanceLabel}
                    value={inputs.isaAnnualAllowance}
                    step={500}
                    onChange={(v) => updateField('isaAnnualAllowance', v)}
                  />
                  <NumericField
                    id="input-pension-limit"
                    label={bundle.inputs.pensionAllowanceLabel}
                    value={inputs.pensionAnnualAllowance}
                    step={1000}
                    onChange={(v) => updateField('pensionAnnualAllowance', v)}
                  />
                  <NumericField
                    id="input-cgt-limit"
                    label={bundle.inputs.cgtAllowanceLabel}
                    value={inputs.cgtAnnualExemptAmount}
                    step={500}
                    onChange={(v) => updateField('cgtAnnualExemptAmount', v)}
                  />
                </div>
              )}
            </div>

            {/* Local Notes */}
            <div className="pt-2 border-t border-slate-100 space-y-1.5">
              <label htmlFor="input-notes" className="block text-xs font-semibold text-slate-700">
                {bundle.inputs.notesLabel}
              </label>
              <textarea
                id="input-notes"
                rows={2}
                value={inputs.notes}
                placeholder={bundle.inputs.notesPlaceholder}
                onChange={(e) => updateField('notes', e.target.value)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#1E40AF] focus:outline-none focus:ring-2 focus:ring-[#1E40AF]/20"
              />
            </div>
          </section>

          {/* Right Panel: KPI Summary & Export/Share Bar */}
          <section className="lg:col-span-7 space-y-5">
            {/* Primary KPI Grid */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-5 print-flat-card print-break-inside-avoid">
              {/* Top 2 Highlight Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-5 border-b border-slate-100">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-slate-500">
                    {bundle.kpis.estimatedTaxSavings}
                  </div>
                  <div className="text-3xl font-bold text-[#059669] tabular-nums">
                    {formatGbp(results.totalEstimatedTaxSavings)}
                  </div>
                  <div className="text-xs text-slate-600 tabular-nums">
                    {bundle.kpis.netPensionCost}:{' '}
                    <strong className="text-slate-900">
                      {formatGbp(results.netPensionCostAfterRelief)}
                    </strong>
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="text-xs font-semibold text-slate-500">
                    {bundle.kpis.recoveredPa}
                  </div>
                  <div className="text-3xl font-bold text-[#1E40AF] tabular-nums">
                    +{formatGbp(results.recoveredPersonalAllowance)}
                  </div>
                  <div className="text-xs text-slate-600 tabular-nums">
                    PA: {formatGbp(results.personalAllowanceBefore)} →{' '}
                    <strong className="text-slate-900">
                      {formatGbp(results.personalAllowanceAfter)}
                    </strong>
                  </div>
                </div>
              </div>

              {/* 6-Cell Deterministic KPI Matrix */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {/* Marginal Rate Before */}
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                  <div className="text-[11px] font-medium text-slate-500">
                    {bundle.kpis.marginalRateBefore}
                  </div>
                  <div
                    className={`text-xl font-bold tabular-nums ${
                      results.inTaperZoneBefore ? 'text-[#D97706]' : 'text-slate-900'
                    }`}
                  >
                    {formatPct(results.marginalRateBeforePct)}
                  </div>
                  {results.inTaperZoneBefore && (
                    <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#B45309]">
                      <AlertTriangle className="w-3 h-3 shrink-0" />
                      <span>{bundle.kpis.trapAlert60}</span>
                    </div>
                  )}
                </div>

                {/* Marginal Rate After */}
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                  <div className="text-[11px] font-medium text-slate-500">
                    {bundle.kpis.marginalRateAfter}
                  </div>
                  <div
                    className={`text-xl font-bold tabular-nums ${
                      results.inTaperZoneAfter ? 'text-[#D97706]' : 'text-[#059669]'
                    }`}
                  >
                    {formatPct(results.marginalRateAfterPct)}
                  </div>
                  <div className="text-[11px] text-slate-500 tabular-nums">
                    ANI: {formatGbp(results.afterTopUpAni)}
                  </div>
                </div>

                {/* Net After-Tax Impact */}
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                  <div className="text-[11px] font-medium text-slate-500">
                    {bundle.kpis.netAfterTaxImpact}
                  </div>
                  <div className="text-xl font-bold text-[#059669] tabular-nums">
                    +{formatGbp(results.netAfterTaxWealthImpact)}
                  </div>
                  <div className="text-[11px] text-slate-500 tabular-nums">
                    {formatGbp(results.incomeTaxBefore)} → {formatGbp(results.incomeTaxAfter)}
                  </div>
                </div>

                {/* ISA Remaining */}
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                  <div className="text-[11px] font-medium text-slate-500">
                    {bundle.kpis.isaRemaining}
                  </div>
                  <div
                    className={`text-xl font-bold tabular-nums ${
                      results.isaOverLimit > 0
                        ? 'text-red-600'
                        : results.isaRemaining > 0
                          ? 'text-[#D97706]'
                          : 'text-[#059669]'
                    }`}
                  >
                    {formatGbp(results.isaRemaining)}
                  </div>
                  <div className="text-[11px] text-slate-500 tabular-nums">
                    {results.isaOverLimit > 0
                      ? `${bundle.kpis.overLimitWarning} ${formatGbp(results.isaOverLimit)}`
                      : `${isaRow?.utilizationPct.toFixed(0)}% / ${formatGbp(inputs.isaAnnualAllowance)}`}
                  </div>
                </div>

                {/* Pension Allowance Remaining */}
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                  <div className="text-[11px] font-medium text-slate-500">
                    {bundle.kpis.pensionRemaining}
                  </div>
                  <div
                    className={`text-xl font-bold tabular-nums ${
                      results.pensionOverLimit > 0
                        ? 'text-red-600'
                        : results.pensionRemaining > 0
                          ? 'text-[#1E40AF]'
                          : 'text-[#059669]'
                    }`}
                  >
                    {formatGbp(results.pensionRemaining)}
                  </div>
                  <div className="text-[11px] text-slate-500 tabular-nums">
                    {results.pensionOverLimit > 0
                      ? `${bundle.kpis.overLimitWarning} ${formatGbp(results.pensionOverLimit)}`
                      : `${pensionRow?.utilizationPct.toFixed(0)}% / ${formatGbp(inputs.pensionAnnualAllowance)}`}
                  </div>
                </div>

                {/* CGT Remaining */}
                <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                  <div className="text-[11px] font-medium text-slate-500">
                    {bundle.kpis.cgtRemaining}
                  </div>
                  <div
                    className={`text-xl font-bold tabular-nums ${
                      results.cgtDueAfter > 0 ? 'text-[#D97706]' : 'text-[#059669]'
                    }`}
                  >
                    {formatGbp(results.cgtRemaining)}
                  </div>
                  <div className="text-[11px] text-slate-500 tabular-nums">
                    {results.lossesCarriedForward > 0
                      ? `${bundle.kpis.lossesCarryForward}: ${formatGbp(results.lossesCarriedForward)}`
                      : `CGT: ${formatGbp(results.cgtDueAfter)} (${cgtRow?.utilizationPct.toFixed(0)}%)`}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Toolbar: Export CSV / JSON / Import / Share Link / WhatsApp / Print A4 */}
            <div className="no-print bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => exportScenarioCsv(inputs, results, bundle)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{bundle.actions.exportCsv}</span>
              </button>

              <button
                type="button"
                onClick={() => exportScenarioJson(inputs, results)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
              >
                <FileJson className="w-3.5 h-3.5" />
                <span>{bundle.actions.exportJson}</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-[#1E40AF] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{bundle.actions.importJson}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleJsonUpload}
                className="hidden"
              />

              <button
                type="button"
                onClick={handleCopyShareLink}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  copiedLink
                    ? 'border-[#059669] bg-emerald-50 text-[#059669]'
                    : 'border-amber-300 bg-amber-50 text-[#B45309] hover:bg-amber-100'
                }`}
              >
                {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedLink ? bundle.actions.linkCopied : bundle.actions.copyShareLink}</span>
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-[#059669] hover:bg-emerald-100 transition-colors whitespace-nowrap shrink-0"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{bundle.actions.shareWhatsapp}</span>
              </a>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E40AF] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#1E3A8A] transition-colors whitespace-nowrap shrink-0 ms-auto"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>{bundle.actions.printSheet}</span>
              </button>

              {importFeedback && (
                <div
                  role="status"
                  className={`w-full text-xs font-medium pt-1 ${
                    importFeedback.type === 'ok' ? 'text-[#059669]' : 'text-red-600'
                  }`}
                >
                  {importFeedback.text}
                </div>
              )}
            </div>

            {/* Static Vector Schematic: UkApril5CueSvg */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3 print-flat-card print-break-inside-avoid">
              <div>
                <h2 className="text-sm font-bold text-slate-900">{bundle.charts.schematicTitle}</h2>
                <p className="text-xs text-slate-500">{bundle.charts.schematicSubtitle}</p>
              </div>
              <UkApril5CueSvg inputs={inputs} results={results} bundle={bundle} />
            </div>
          </section>
        </div>

        {/* Visual SVG Marginal Curve + Tax Bands & Allowances Tables */}
        <section id="charts" className="mt-8 space-y-6">
          <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3 print-flat-card print-break-inside-avoid">
            <div>
              <h2 className="text-base font-bold text-slate-900">{bundle.charts.curveTitle}</h2>
              <p className="text-xs text-slate-500">{bundle.charts.curveSubtitle}</p>
            </div>
            <MarginalRateChart inputs={inputs} results={results} bundle={bundle} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Income Tax Bands Breakdown Table */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 print-flat-card print-break-inside-avoid">
              <h2 className="text-base font-bold text-slate-900">{bundle.tables.bandsTitle}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2.5 text-start font-semibold">{bundle.tables.bandCol}</th>
                      <th className="py-2.5 text-end font-semibold">{bundle.tables.rateCol}</th>
                      <th className="py-2.5 text-end font-semibold">{bundle.tables.beforeCol}</th>
                      <th className="py-2.5 text-end font-semibold">{bundle.tables.afterCol}</th>
                      <th className="py-2.5 text-end font-semibold">{bundle.tables.taxDiffCol}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {results.bandBreakdown.map((row) => {
                      const label =
                        bundle.tables[row.labelKey as keyof typeof bundle.tables] || row.id;
                      const saved = row.taxBefore - row.taxAfter;
                      return (
                        <tr key={row.id} className="hover:bg-slate-50/70">
                          <td className="py-2.5 text-start font-medium text-slate-800">{label}</td>
                          <td className="py-2.5 text-end font-mono-tabular text-slate-600">
                            {row.ratePct}%
                          </td>
                          <td className="py-2.5 text-end font-mono-tabular text-slate-700">
                            {formatGbp(row.taxableBefore)} / {formatGbp(row.taxBefore)}
                          </td>
                          <td className="py-2.5 text-end font-mono-tabular text-slate-900 font-medium">
                            {formatGbp(row.taxableAfter)} / {formatGbp(row.taxAfter)}
                          </td>
                          <td className="py-2.5 text-end font-mono-tabular font-semibold text-[#059669]">
                            {saved > 0 ? `+${formatGbp(saved)}` : formatGbp(0)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-slate-300 font-bold text-slate-900">
                      <td className="py-2.5 text-start" colSpan={2}>
                        Total Income Tax
                      </td>
                      <td className="py-2.5 text-end font-mono-tabular">
                        {formatGbp(results.incomeTaxBefore)}
                      </td>
                      <td className="py-2.5 text-end font-mono-tabular">
                        {formatGbp(results.incomeTaxAfter)}
                      </td>
                      <td className="py-2.5 text-end font-mono-tabular text-[#059669]">
                        +{formatGbp(results.estimatedIncomeTaxSavings)}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>

            {/* Annual Allowances & Headroom Table */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-4 print-flat-card print-break-inside-avoid">
              <h2 className="text-base font-bold text-slate-900">
                {bundle.tables.allowancesTitle}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-slate-500">
                      <th className="py-2.5 text-start font-semibold">
                        {bundle.tables.allowanceCol}
                      </th>
                      <th className="py-2.5 text-end font-semibold">{bundle.tables.limitCol}</th>
                      <th className="py-2.5 text-end font-semibold">
                        {bundle.tables.remainingCol}
                      </th>
                      <th className="py-2.5 text-end font-semibold">
                        {bundle.tables.utilizationCol}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {results.allowances.map((a) => {
                      const title =
                        a.id === 'isa'
                          ? bundle.tables.isaRow
                          : a.id === 'pension'
                            ? bundle.tables.pensionRow
                            : bundle.tables.cgtRow;
                      return (
                        <tr key={a.id} className="hover:bg-slate-50/70">
                          <td className="py-3 text-start font-medium text-slate-800">{title}</td>
                          <td className="py-3 text-end font-mono-tabular text-slate-600">
                            {formatGbp(a.annualLimit)}
                          </td>
                          <td
                            className={`py-3 text-end font-mono-tabular font-semibold ${
                              a.overLimit > 0
                                ? 'text-red-600'
                                : a.remaining > 0
                                  ? 'text-[#D97706]'
                                  : 'text-[#059669]'
                            }`}
                          >
                            {a.overLimit > 0 ? `-${formatGbp(a.overLimit)}` : formatGbp(a.remaining)}
                          </td>
                          <td className="py-3 text-end font-mono-tabular text-slate-700">
                            {a.utilizationPct.toFixed(0)}%
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {inputs.notes.trim().length > 0 && (
                <div className="print-only pt-3 border-t border-slate-200">
                  <div className="text-xs font-semibold text-slate-800">
                    {bundle.print.notesHeading}
                  </div>
                  <p className="text-xs text-slate-600 mt-1 whitespace-pre-wrap">{inputs.notes}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Print-only concise disclaimer */}
        <div className="print-only mt-6 pt-3 border-t border-slate-300 text-[10px] text-slate-600 leading-relaxed">
          {bundle.editorial.disclaimerText}
        </div>

        {/* Full Editorial SEO Guide & FAQ */}
        <EditorialGuide bundle={bundle} />

        {/* Related UK Tools + About, Privacy, Cookies, Legal Notice & Contact (visible in initial DOM) */}
        <RelatedAndTrustSection bundle={bundle} />
      </main>

      <footer className="no-print mt-12 border-t border-slate-200 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-6 space-y-4">
          <nav
            aria-label="Footer Legal & Catalog Links"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600"
          >
            <a
              href={MATRIX_URL}
              className="font-semibold text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {bundle.footer.catalogLink}
            </a>
            <a
              href={PRIVACY_URL}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {bundle.footer.privacyLink}
            </a>
            <a
              href="#cookies-storage"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {bundle.footer.cookiesLink}
            </a>
            <a
              href="#legal-notice"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {bundle.footer.legalNoticeLink}
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {bundle.footer.contactLink} ({CONTACT_EMAIL})
            </a>
            <a
              href="#about"
              className="hover:text-[#1E40AF] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              {bundle.footer.aboutLink}
            </a>
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-slate-500">
            <span>{bundle.footer.copyright}</span>
            <span>{bundle.footer.privacyNote}</span>
          </div>
        </div>
      </footer>

      <ConditionalPrivacyBanner bundle={bundle} />
    </div>
  );
}
