import {LangCode, TranslationBundle} from '../i18n/translations';
import {sanitizeInputs, UkApril5Inputs, UkApril5Results} from './ukApril5Engine';

export const STORAGE_KEY_INPUTS = 'ukapril5cue_state_v1';
export const STORAGE_KEY_LANG = 'ukapril5cue_lang_v1';

export function formatGbp(amount: number, decimals = 0): string {
  const sign = amount < 0 ? '-' : '';
  const abs = Math.abs(amount);
  const formatted = new Intl.NumberFormat('en-GB', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(abs);
  return `${sign}£${formatted}`;
}

export function formatPct(rate: number, decimals = 1): string {
  return `${rate.toFixed(decimals)}%`;
}

function toBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function fromBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeInputsToHash(inputs: UkApril5Inputs): string {
  return `#uk=${toBase64Url(JSON.stringify(inputs))}`;
}

export function decodeInputsFromHash(hash: string): UkApril5Inputs | null {
  if (!hash || !hash.includes('uk=')) return null;
  try {
    const clean = hash.startsWith('#') ? hash.slice(1) : hash;
    const match = clean.match(/(?:^|&)uk=([^&]+)/);
    if (!match || !match[1]) return null;
    const decoded = fromBase64Url(match[1]);
    const parsed = JSON.parse(decoded) as Partial<UkApril5Inputs>;
    if (!parsed || typeof parsed !== 'object') return null;
    return sanitizeInputs(parsed);
  } catch {
    return null;
  }
}

export function loadSavedInputs(): UkApril5Inputs | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_INPUTS);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<UkApril5Inputs>;
    if (!parsed || typeof parsed !== 'object') return null;
    return sanitizeInputs(parsed);
  } catch {
    return null;
  }
}

export function saveInputsLocally(inputs: UkApril5Inputs): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY_INPUTS, JSON.stringify(inputs));
  } catch {
    // ignore quota errors
  }
}

export function buildShareUrl(inputs: UkApril5Inputs, lang: LangCode): string {
  if (typeof window === 'undefined') return encodeInputsToHash(inputs);
  const url = new URL(window.location.href);
  if (lang === 'en') {
    url.searchParams.delete('lang');
  } else {
    url.searchParams.set('lang', lang);
  }
  url.hash = encodeInputsToHash(inputs);
  return url.toString();
}

export function buildWhatsappShareUrl(
  inputs: UkApril5Inputs,
  results: UkApril5Results,
  bundle: TranslationBundle,
  shareUrl: string,
): string {
  const message = bundle.actions.whatsappTemplate
    .replace('{income}', Math.round(inputs.estimatedTaxableIncome).toLocaleString('en-GB'))
    .replace('{topup}', Math.round(inputs.pensionAdditionalTopUp).toLocaleString('en-GB'))
    .replace('{pa}', Math.round(results.recoveredPersonalAllowance).toLocaleString('en-GB'))
    .replace('{saved}', Math.round(results.totalEstimatedTaxSavings).toLocaleString('en-GB'))
    .replace('{url}', shareUrl);

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

function escapeCsvCell(value: string | number): string {
  const text = String(value);
  if (text.includes(',') || text.includes('"') || text.includes('\n')) {
    return `"${text.replace(/"/g, '""')}"`;
  }
  return text;
}

function triggerDownload(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], {type: mimeType});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportScenarioCsv(
  inputs: UkApril5Inputs,
  results: UkApril5Results,
  bundle: TranslationBundle,
): void {
  const rows: Array<Array<string | number>> = [
    ['UkApril5Cue', 'UK 5 April Tax Year-End Simulation'],
    ['Region', inputs.taxRegion === 'scotland' ? bundle.inputs.regionScotland : bundle.inputs.regionRuk],
    ['Estimated Adjusted Net Income (£)', inputs.estimatedTaxableIncome],
    ['Pension Already Paid (£)', inputs.pensionAlreadyPaid],
    ['Additional Pension Top-Up Before 5 Apr (£)', inputs.pensionAdditionalTopUp],
    ['ISA Already Used (£)', inputs.isaAlreadyUsed],
    ['Planned ISA Before 5 Apr (£)', inputs.isaAdditionalPlanned],
    ['Realized Capital Gains (£)', inputs.capitalGainsRealized],
    ['Realized Capital Losses (£)', inputs.capitalLossesRealized],
    [],
    ['Summary Metric', 'Value'],
    [bundle.kpis.marginalRateBefore, formatPct(results.marginalRateBeforePct)],
    [bundle.kpis.marginalRateAfter, formatPct(results.marginalRateAfterPct)],
    ['Personal Allowance Before (£)', Math.round(results.personalAllowanceBefore)],
    ['Personal Allowance After (£)', Math.round(results.personalAllowanceAfter)],
    [bundle.kpis.recoveredPa, Math.round(results.recoveredPersonalAllowance)],
    ['Income Tax Before (£)', Math.round(results.incomeTaxBefore)],
    ['Income Tax After (£)', Math.round(results.incomeTaxAfter)],
    [bundle.kpis.estimatedTaxSavings, Math.round(results.totalEstimatedTaxSavings)],
    [bundle.kpis.netPensionCost, Math.round(results.netPensionCostAfterRelief)],
    [bundle.kpis.isaRemaining, Math.round(results.isaRemaining)],
    [bundle.kpis.pensionRemaining, Math.round(results.pensionRemaining)],
    [bundle.kpis.cgtRemaining, Math.round(results.cgtRemaining)],
    [],
    [
      bundle.tables.bandCol,
      bundle.tables.rateCol,
      'Taxable Before (£)',
      'Tax Before (£)',
      'Taxable After (£)',
      'Tax After (£)',
      bundle.tables.taxDiffCol,
    ],
    ...results.bandBreakdown.map((b) => [
      bundle.tables[b.labelKey as keyof TranslationBundle['tables']] || b.id,
      `${b.ratePct}%`,
      Math.round(b.taxableBefore),
      Math.round(b.taxBefore),
      Math.round(b.taxableAfter),
      Math.round(b.taxAfter),
      Math.round(b.taxBefore - b.taxAfter),
    ]),
    [],
    [
      bundle.tables.allowanceCol,
      bundle.tables.limitCol,
      bundle.tables.usedCol,
      bundle.tables.plannedCol,
      bundle.tables.remainingCol,
      bundle.tables.utilizationCol,
    ],
    ...results.allowances.map((a) => [
      a.id === 'isa'
        ? bundle.tables.isaRow
        : a.id === 'pension'
          ? bundle.tables.pensionRow
          : bundle.tables.cgtRow,
      Math.round(a.annualLimit),
      Math.round(a.usedExisting),
      Math.round(a.plannedOrOffset),
      Math.round(a.remaining),
      `${a.utilizationPct}%`,
    ]),
  ];

  const csvText = '\uFEFF' + rows.map((r) => r.map(escapeCsvCell).join(',')).join('\n');
  triggerDownload('ukapril5cue-tax-year-end.csv', csvText, 'text/csv;charset=utf-8;');
}

export function exportScenarioJson(inputs: UkApril5Inputs, results: UkApril5Results): void {
  const payload = {
    app: 'UkApril5Cue',
    version: 1,
    exportedAt: new Date().toISOString(),
    inputs,
    summary: {
      marginalRateBeforePct: results.marginalRateBeforePct,
      marginalRateAfterPct: results.marginalRateAfterPct,
      personalAllowanceBefore: Math.round(results.personalAllowanceBefore),
      personalAllowanceAfter: Math.round(results.personalAllowanceAfter),
      recoveredPersonalAllowance: Math.round(results.recoveredPersonalAllowance),
      totalEstimatedTaxSavings: Math.round(results.totalEstimatedTaxSavings),
      netPensionCostAfterRelief: Math.round(results.netPensionCostAfterRelief),
      isaRemaining: Math.round(results.isaRemaining),
      pensionRemaining: Math.round(results.pensionRemaining),
      cgtRemaining: Math.round(results.cgtRemaining),
    },
  };
  triggerDownload(
    'ukapril5cue-scenario.json',
    JSON.stringify(payload, null, 2),
    'application/json;charset=utf-8;',
  );
}

export function parseImportedScenarioJson(rawText: string): UkApril5Inputs | null {
  try {
    const parsed = JSON.parse(rawText) as {inputs?: Partial<UkApril5Inputs>} | Partial<UkApril5Inputs>;
    if (!parsed || typeof parsed !== 'object') return null;
    const candidate = 'inputs' in parsed && parsed.inputs ? parsed.inputs : (parsed as Partial<UkApril5Inputs>);
    if (typeof candidate.estimatedTaxableIncome !== 'number') return null;
    return sanitizeInputs(candidate);
  } catch {
    return null;
  }
}
