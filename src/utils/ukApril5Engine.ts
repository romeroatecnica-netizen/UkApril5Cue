export type TaxRegion = 'ruk_standard' | 'scotland';

export interface TaxBandDefinition {
  id: string;
  labelKey: string;
  ratePct: number;
  width: number | null; // null means unlimited top band
}

export interface UkApril5Inputs {
  estimatedTaxableIncome: number; // Estimated Adjusted Net Income up to 5 April before additional top-up (£)
  taxRegion: TaxRegion;
  taperStart: number; // Default £100,000
  personalAllowanceBase: number; // Default £12,570
  isaAnnualAllowance: number; // Default £20,000
  pensionAnnualAllowance: number; // Default £60,000
  cgtAnnualExemptAmount: number; // Default £3,000
  pensionAlreadyPaid: number; // Existing gross pension contributions in tax year (£)
  pensionAdditionalTopUp: number; // Planned gross pension top-up before 5 April (£)
  isaAlreadyUsed: number; // Existing ISA subscriptions in tax year (£)
  isaAdditionalPlanned: number; // Planned ISA contribution before 5 April (£)
  capitalGainsRealized: number; // Realized gains in tax year (£)
  capitalLossesRealized: number; // Realized losses in tax year (£)
  notes: string;
}

export interface TaxBandBreakdownRow {
  id: string;
  labelKey: string;
  ratePct: number;
  bandFrom: number;
  bandTo: number | null;
  taxableBefore: number;
  taxBefore: number;
  taxableAfter: number;
  taxAfter: number;
}

export interface AllowanceSummaryRow {
  id: 'isa' | 'pension' | 'cgt';
  annualLimit: number;
  usedExisting: number;
  plannedOrOffset: number;
  totalUsed: number;
  remaining: number;
  overLimit: number;
  utilizationPct: number;
}

export interface UkApril5Results {
  baselineAni: number;
  afterTopUpAni: number;
  taperEnd: number;
  personalAllowanceBefore: number;
  personalAllowanceAfter: number;
  recoveredPersonalAllowance: number;
  inTaperZoneBefore: boolean;
  inTaperZoneAfter: boolean;
  taperTrapEffectiveRatePct: number;
  marginalRateBeforePct: number;
  marginalRateAfterPct: number;
  incomeTaxBefore: number;
  incomeTaxAfter: number;
  estimatedIncomeTaxSavings: number;
  netPensionCostAfterRelief: number;
  basicRateReliefInsidePension: number;
  selfAssessmentOrHigherRelief: number;
  netCapitalGain: number;
  taxableCapitalGainBefore: number;
  taxableCapitalGainAfter: number;
  cgtDueBefore: number;
  cgtDueAfter: number;
  estimatedCgtSavings: number;
  lossesCarriedForward: number;
  totalEstimatedTaxSavings: number;
  netAfterTaxWealthImpact: number;
  bandBreakdown: TaxBandBreakdownRow[];
  allowances: AllowanceSummaryRow[];
  isaRemaining: number;
  isaOverLimit: number;
  pensionRemaining: number;
  pensionOverLimit: number;
  cgtRemaining: number;
  effectiveMarginalCurve: Array<{income: number; ratePct: number}>;
}

export const DEFAULT_UK_APRIL5_INPUTS: UkApril5Inputs = {
  estimatedTaxableIncome: 118000,
  taxRegion: 'ruk_standard',
  taperStart: 100000,
  personalAllowanceBase: 12570,
  isaAnnualAllowance: 20000,
  pensionAnnualAllowance: 60000,
  cgtAnnualExemptAmount: 3000,
  pensionAlreadyPaid: 6000,
  pensionAdditionalTopUp: 18000,
  isaAlreadyUsed: 10000,
  isaAdditionalPlanned: 10000,
  capitalGainsRealized: 2200,
  capitalLossesRealized: 0,
  notes: '',
};

export interface PresetScenario {
  id: 'trap_recovery' | 'year_end_check' | 'high_earner_taper' | 'cgt_loss_isa';
  inputs: UkApril5Inputs;
}

export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    id: 'trap_recovery',
    inputs: {
      ...DEFAULT_UK_APRIL5_INPUTS,
      estimatedTaxableIncome: 118000,
      pensionAlreadyPaid: 6000,
      pensionAdditionalTopUp: 18000,
      isaAlreadyUsed: 10000,
      isaAdditionalPlanned: 10000,
      capitalGainsRealized: 2200,
      capitalLossesRealized: 0,
      taxRegion: 'ruk_standard',
    },
  },
  {
    id: 'year_end_check',
    inputs: {
      ...DEFAULT_UK_APRIL5_INPUTS,
      estimatedTaxableIncome: 85000,
      pensionAlreadyPaid: 12000,
      pensionAdditionalTopUp: 5000,
      isaAlreadyUsed: 8000,
      isaAdditionalPlanned: 7000,
      capitalGainsRealized: 4500,
      capitalLossesRealized: 0,
      taxRegion: 'ruk_standard',
    },
  },
  {
    id: 'high_earner_taper',
    inputs: {
      ...DEFAULT_UK_APRIL5_INPUTS,
      estimatedTaxableIncome: 145000,
      pensionAlreadyPaid: 15000,
      pensionAdditionalTopUp: 25000,
      isaAlreadyUsed: 20000,
      isaAdditionalPlanned: 0,
      capitalGainsRealized: 6500,
      capitalLossesRealized: 1500,
      taxRegion: 'ruk_standard',
    },
  },
  {
    id: 'cgt_loss_isa',
    inputs: {
      ...DEFAULT_UK_APRIL5_INPUTS,
      estimatedTaxableIncome: 68000,
      pensionAlreadyPaid: 5000,
      pensionAdditionalTopUp: 3000,
      isaAlreadyUsed: 4000,
      isaAdditionalPlanned: 16000,
      capitalGainsRealized: 12000,
      capitalLossesRealized: 3000,
      taxRegion: 'ruk_standard',
    },
  },
];

// Band widths are widths of *taxable income above Personal Allowance*
// Standard UK (England / Wales / NI):
// - Basic (20%): £37,700
// - Higher (40%): up to £125,140 total taxable income (so when PA=0 at £125,140, Higher covers £37,700..£125,140 = £87,440)
// - Additional (45%): above £125,140 taxable income
// Scotland (2025/26 statutory widths above PA):
// - Starter (19%): £2,827
// - Basic (20%): £12,094
// - Intermediate (21%): £16,171
// - Higher (42%): £31,338
// - Advanced (45%): up to £125,140 taxable income
// - Top (48%): above £125,140 taxable income
function getRegionBands(
  region: TaxRegion,
  taperEnd: number,
): TaxBandDefinition[] {
  const safeTopThreshold = Math.max(80000, taperEnd);
  if (region === 'scotland') {
    const preAdvancedWidth = 2827 + 12094 + 16171 + 31338; // £62,430
    const advancedWidth = Math.max(0, safeTopThreshold - preAdvancedWidth);
    return [
      {id: 'sc_starter', labelKey: 'band_sc_starter', ratePct: 19, width: 2827},
      {id: 'sc_basic', labelKey: 'band_sc_basic', ratePct: 20, width: 12094},
      {id: 'sc_intermediate', labelKey: 'band_sc_intermediate', ratePct: 21, width: 16171},
      {id: 'sc_higher', labelKey: 'band_sc_higher', ratePct: 42, width: 31338},
      {id: 'sc_advanced', labelKey: 'band_sc_advanced', ratePct: 45, width: advancedWidth},
      {id: 'sc_top', labelKey: 'band_sc_top', ratePct: 48, width: null},
    ];
  }

  const basicWidth = 37700;
  const higherWidth = Math.max(0, safeTopThreshold - basicWidth);
  return [
    {id: 'ruk_basic', labelKey: 'band_ruk_basic', ratePct: 20, width: basicWidth},
    {id: 'ruk_higher', labelKey: 'band_ruk_higher', ratePct: 40, width: higherWidth},
    {id: 'ruk_additional', labelKey: 'band_ruk_additional', ratePct: 45, width: null},
  ];
}

export function sanitizeInputs(raw: Partial<UkApril5Inputs>): UkApril5Inputs {
  const clampNum = (v: unknown, fallback: number, min = 0, max = 5000000) => {
    const n = typeof v === 'number' ? v : Number(v);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, n));
  };

  return {
    estimatedTaxableIncome: clampNum(
      raw.estimatedTaxableIncome,
      DEFAULT_UK_APRIL5_INPUTS.estimatedTaxableIncome,
    ),
    taxRegion: raw.taxRegion === 'scotland' ? 'scotland' : 'ruk_standard',
    taperStart: clampNum(raw.taperStart, DEFAULT_UK_APRIL5_INPUTS.taperStart, 10000, 1000000),
    personalAllowanceBase: clampNum(
      raw.personalAllowanceBase,
      DEFAULT_UK_APRIL5_INPUTS.personalAllowanceBase,
      0,
      100000,
    ),
    isaAnnualAllowance: clampNum(
      raw.isaAnnualAllowance,
      DEFAULT_UK_APRIL5_INPUTS.isaAnnualAllowance,
      0,
      200000,
    ),
    pensionAnnualAllowance: clampNum(
      raw.pensionAnnualAllowance,
      DEFAULT_UK_APRIL5_INPUTS.pensionAnnualAllowance,
      0,
      500000,
    ),
    cgtAnnualExemptAmount: clampNum(
      raw.cgtAnnualExemptAmount,
      DEFAULT_UK_APRIL5_INPUTS.cgtAnnualExemptAmount,
      0,
      100000,
    ),
    pensionAlreadyPaid: clampNum(
      raw.pensionAlreadyPaid,
      DEFAULT_UK_APRIL5_INPUTS.pensionAlreadyPaid,
      0,
      500000,
    ),
    pensionAdditionalTopUp: clampNum(
      raw.pensionAdditionalTopUp,
      DEFAULT_UK_APRIL5_INPUTS.pensionAdditionalTopUp,
      0,
      500000,
    ),
    isaAlreadyUsed: clampNum(
      raw.isaAlreadyUsed,
      DEFAULT_UK_APRIL5_INPUTS.isaAlreadyUsed,
      0,
      200000,
    ),
    isaAdditionalPlanned: clampNum(
      raw.isaAdditionalPlanned,
      DEFAULT_UK_APRIL5_INPUTS.isaAdditionalPlanned,
      0,
      200000,
    ),
    capitalGainsRealized: clampNum(
      raw.capitalGainsRealized,
      DEFAULT_UK_APRIL5_INPUTS.capitalGainsRealized,
      0,
      5000000,
    ),
    capitalLossesRealized: clampNum(
      raw.capitalLossesRealized,
      DEFAULT_UK_APRIL5_INPUTS.capitalLossesRealized,
      0,
      5000000,
    ),
    notes: typeof raw.notes === 'string' ? raw.notes.slice(0, 600) : '',
  };
}

export function computePersonalAllowance(
  ani: number,
  personalAllowanceBase: number,
  taperStart: number,
): number {
  if (ani <= taperStart) return personalAllowanceBase;
  const reduction = (ani - taperStart) * 0.5;
  return Math.max(0, personalAllowanceBase - reduction);
}

interface IncomeTaxComputation {
  personalAllowance: number;
  taxableAbovePa: number;
  totalTax: number;
  bandAmounts: Array<{id: string; labelKey: string; ratePct: number; bandFrom: number; bandTo: number | null; taxable: number; tax: number}>;
  basicOrLowerBandRemaining: number;
}

function computeIncomeTaxForAni(
  ani: number,
  region: TaxRegion,
  personalAllowanceBase: number,
  taperStart: number,
): IncomeTaxComputation {
  const safeAni = Math.max(0, ani);
  const pa = computePersonalAllowance(safeAni, personalAllowanceBase, taperStart);
  const taxableAbovePa = Math.max(0, safeAni - pa);
  const taperEnd = taperStart + 2 * personalAllowanceBase;
  const bands = getRegionBands(region, taperEnd);

  let remainingTaxable = taxableAbovePa;
  let cursor = pa;
  let totalTax = 0;
  const bandAmounts: IncomeTaxComputation['bandAmounts'] = [];

  for (const band of bands) {
    const bandFrom = cursor;
    const bandTo = band.width === null ? null : cursor + band.width;
    const slice =
      band.width === null
        ? remainingTaxable
        : Math.min(remainingTaxable, band.width);
    const tax = slice * (band.ratePct / 100);
    totalTax += tax;
    remainingTaxable = Math.max(0, remainingTaxable - slice);
    if (band.width !== null) {
      cursor += band.width;
    }
    bandAmounts.push({
      id: band.id,
      labelKey: band.labelKey,
      ratePct: band.ratePct,
      bandFrom,
      bandTo,
      taxable: slice,
      tax,
    });
  }

  // Remaining basic rate threshold for CGT 18% vs 24% assessment (rUK basic threshold = £37,700 taxable above PA)
  const ukBasicTaxableLimit = 37700;
  const basicOrLowerBandRemaining = Math.max(0, ukBasicTaxableLimit - taxableAbovePa);

  return {
    personalAllowance: pa,
    taxableAbovePa,
    totalTax,
    bandAmounts,
    basicOrLowerBandRemaining,
  };
}

export function computeEffectiveMarginalRatePct(
  ani: number,
  region: TaxRegion,
  personalAllowanceBase: number,
  taperStart: number,
  direction: 'backward' | 'forward' = 'backward',
): number {
  const delta = 50;
  if (direction === 'backward' && ani >= delta) {
    const t1 = computeIncomeTaxForAni(ani - delta, region, personalAllowanceBase, taperStart).totalTax;
    const t2 = computeIncomeTaxForAni(ani, region, personalAllowanceBase, taperStart).totalTax;
    const rate = ((t2 - t1) / delta) * 100;
    return Math.round(rate * 10) / 10;
  }
  const t1 = computeIncomeTaxForAni(ani, region, personalAllowanceBase, taperStart).totalTax;
  const t2 = computeIncomeTaxForAni(ani + delta, region, personalAllowanceBase, taperStart).totalTax;
  const rate = ((t2 - t1) / delta) * 100;
  return Math.round(rate * 10) / 10;
}

function computeCgtDue(
  taxableGain: number,
  basicBandRemaining: number,
): number {
  if (taxableGain <= 0) return 0;
  const atBasic = Math.min(taxableGain, basicBandRemaining);
  const atHigher = Math.max(0, taxableGain - atBasic);
  // UK standard CGT rates (non-residential, post-Oct 2024): 18% basic / 24% higher
  return atBasic * 0.18 + atHigher * 0.24;
}

export function calculateUkApril5(rawInputs: UkApril5Inputs): UkApril5Results {
  const inputs = sanitizeInputs(rawInputs);
  const {
    estimatedTaxableIncome,
    taxRegion,
    taperStart,
    personalAllowanceBase,
    isaAnnualAllowance,
    pensionAnnualAllowance,
    cgtAnnualExemptAmount,
    pensionAlreadyPaid,
    pensionAdditionalTopUp,
    isaAlreadyUsed,
    isaAdditionalPlanned,
    capitalGainsRealized,
    capitalLossesRealized,
  } = inputs;

  const taperEnd = taperStart + 2 * personalAllowanceBase;
  const baselineAni = estimatedTaxableIncome;
  const afterTopUpAni = Math.max(0, baselineAni - pensionAdditionalTopUp);

  const beforeTax = computeIncomeTaxForAni(
    baselineAni,
    taxRegion,
    personalAllowanceBase,
    taperStart,
  );
  const afterTax = computeIncomeTaxForAni(
    afterTopUpAni,
    taxRegion,
    personalAllowanceBase,
    taperStart,
  );

  const recoveredPersonalAllowance = Math.max(
    0,
    afterTax.personalAllowance - beforeTax.personalAllowance,
  );

  const inTaperZoneBefore = baselineAni > taperStart && baselineAni < taperEnd;
  const inTaperZoneAfter = afterTopUpAni > taperStart && afterTopUpAni < taperEnd;
  const taperTrapEffectiveRatePct = taxRegion === 'scotland' ? 67.5 : 60.0;

  const marginalRateBeforePct = computeEffectiveMarginalRatePct(
    baselineAni,
    taxRegion,
    personalAllowanceBase,
    taperStart,
  );
  const marginalRateAfterPct = computeEffectiveMarginalRatePct(
    afterTopUpAni,
    taxRegion,
    personalAllowanceBase,
    taperStart,
  );

  const estimatedIncomeTaxSavings = Math.max(0, beforeTax.totalTax - afterTax.totalTax);
  const basicRateReliefInsidePension = pensionAdditionalTopUp * 0.2;
  const selfAssessmentOrHigherRelief = Math.max(
    0,
    estimatedIncomeTaxSavings - basicRateReliefInsidePension,
  );
  const netPensionCostAfterRelief = Math.max(
    0,
    pensionAdditionalTopUp - estimatedIncomeTaxSavings,
  );

  // CGT calculations
  const netCapitalGain = capitalGainsRealized - capitalLossesRealized;
  const lossesCarriedForward = netCapitalGain < 0 ? Math.abs(netCapitalGain) : 0;
  const positiveNetGain = Math.max(0, netCapitalGain);
  const taxableCapitalGainBefore = Math.max(0, positiveNetGain - cgtAnnualExemptAmount);
  const taxableCapitalGainAfter = taxableCapitalGainBefore;
  const cgtDueBefore = computeCgtDue(
    taxableCapitalGainBefore,
    beforeTax.basicOrLowerBandRemaining,
  );
  const cgtDueAfter = computeCgtDue(
    taxableCapitalGainAfter,
    afterTax.basicOrLowerBandRemaining,
  );
  const estimatedCgtSavings = Math.max(0, cgtDueBefore - cgtDueAfter);

  const totalEstimatedTaxSavings = estimatedIncomeTaxSavings + estimatedCgtSavings;
  const netAfterTaxWealthImpact =
    baselineAni -
    afterTax.totalTax -
    cgtDueAfter +
    pensionAdditionalTopUp -
    pensionAdditionalTopUp +
    totalEstimatedTaxSavings;

  // Band breakdown table combining before & after
  const bandBreakdown: TaxBandBreakdownRow[] = [
    {
      id: 'personal_allowance',
      labelKey: 'band_personal_allowance',
      ratePct: 0,
      bandFrom: 0,
      bandTo: afterTax.personalAllowance,
      taxableBefore: beforeTax.personalAllowance,
      taxBefore: 0,
      taxableAfter: afterTax.personalAllowance,
      taxAfter: 0,
    },
    ...afterTax.bandAmounts.map((afterBand, idx) => {
      const beforeBand = beforeTax.bandAmounts[idx];
      return {
        id: afterBand.id,
        labelKey: afterBand.labelKey,
        ratePct: afterBand.ratePct,
        bandFrom: afterBand.bandFrom,
        bandTo: afterBand.bandTo,
        taxableBefore: beforeBand ? beforeBand.taxable : 0,
        taxBefore: beforeBand ? beforeBand.tax : 0,
        taxableAfter: afterBand.taxable,
        taxAfter: afterBand.tax,
      };
    }),
  ];

  // Allowances summary
  const isaTotalUsed = isaAlreadyUsed + isaAdditionalPlanned;
  const isaRemaining = Math.max(0, isaAnnualAllowance - isaTotalUsed);
  const isaOverLimit = Math.max(0, isaTotalUsed - isaAnnualAllowance);

  const pensionTotalUsed = pensionAlreadyPaid + pensionAdditionalTopUp;
  const pensionRemaining = Math.max(0, pensionAnnualAllowance - pensionTotalUsed);
  const pensionOverLimit = Math.max(0, pensionTotalUsed - pensionAnnualAllowance);

  const cgtUsed = Math.min(cgtAnnualExemptAmount, positiveNetGain);
  const cgtRemaining = Math.max(0, cgtAnnualExemptAmount - positiveNetGain);

  const allowances: AllowanceSummaryRow[] = [
    {
      id: 'isa',
      annualLimit: isaAnnualAllowance,
      usedExisting: isaAlreadyUsed,
      plannedOrOffset: isaAdditionalPlanned,
      totalUsed: isaTotalUsed,
      remaining: isaRemaining,
      overLimit: isaOverLimit,
      utilizationPct:
        isaAnnualAllowance > 0
          ? Math.min(100, Math.round((isaTotalUsed / isaAnnualAllowance) * 1000) / 10)
          : 0,
    },
    {
      id: 'pension',
      annualLimit: pensionAnnualAllowance,
      usedExisting: pensionAlreadyPaid,
      plannedOrOffset: pensionAdditionalTopUp,
      totalUsed: pensionTotalUsed,
      remaining: pensionRemaining,
      overLimit: pensionOverLimit,
      utilizationPct:
        pensionAnnualAllowance > 0
          ? Math.min(100, Math.round((pensionTotalUsed / pensionAnnualAllowance) * 1000) / 10)
          : 0,
    },
    {
      id: 'cgt',
      annualLimit: cgtAnnualExemptAmount,
      usedExisting: capitalGainsRealized,
      plannedOrOffset: capitalLossesRealized,
      totalUsed: cgtUsed,
      remaining: cgtRemaining,
      overLimit: taxableCapitalGainAfter,
      utilizationPct:
        cgtAnnualExemptAmount > 0
          ? Math.min(100, Math.round((cgtUsed / cgtAnnualExemptAmount) * 1000) / 10)
          : 0,
    },
  ];

  // Marginal rate curve for SVG visualization (£0 to £160,000 or max income + 15k)
  const curveMax = Math.max(155000, Math.ceil((baselineAni + 15000) / 5000) * 5000);
  const samplePoints = new Set<number>();
  for (let i = 0; i <= curveMax; i += 2500) {
    samplePoints.add(i);
  }
  samplePoints.add(Math.max(0, personalAllowanceBase - 100));
  samplePoints.add(personalAllowanceBase + 100);
  samplePoints.add(50270 - 100);
  samplePoints.add(50270 + 100);
  if (taxRegion === 'scotland') {
    samplePoints.add(75000 - 100);
    samplePoints.add(75000 + 100);
  }
  samplePoints.add(Math.max(0, taperStart - 100));
  samplePoints.add(taperStart + 100);
  samplePoints.add(Math.max(0, taperEnd - 100));
  samplePoints.add(taperEnd + 100);

  const effectiveMarginalCurve = Array.from(samplePoints)
    .filter((pt) => pt <= curveMax)
    .sort((a, b) => a - b)
    .map((income) => ({
      income,
      ratePct: computeEffectiveMarginalRatePct(
        income,
        taxRegion,
        personalAllowanceBase,
        taperStart,
      ),
    }));

  return {
    baselineAni,
    afterTopUpAni,
    taperEnd,
    personalAllowanceBefore: beforeTax.personalAllowance,
    personalAllowanceAfter: afterTax.personalAllowance,
    recoveredPersonalAllowance,
    inTaperZoneBefore,
    inTaperZoneAfter,
    taperTrapEffectiveRatePct,
    marginalRateBeforePct,
    marginalRateAfterPct,
    incomeTaxBefore: beforeTax.totalTax,
    incomeTaxAfter: afterTax.totalTax,
    estimatedIncomeTaxSavings,
    netPensionCostAfterRelief,
    basicRateReliefInsidePension,
    selfAssessmentOrHigherRelief,
    netCapitalGain,
    taxableCapitalGainBefore,
    taxableCapitalGainAfter,
    cgtDueBefore,
    cgtDueAfter,
    estimatedCgtSavings,
    lossesCarriedForward,
    totalEstimatedTaxSavings,
    netAfterTaxWealthImpact: totalEstimatedTaxSavings,
    bandBreakdown,
    allowances,
    isaRemaining,
    isaOverLimit,
    pensionRemaining,
    pensionOverLimit,
    cgtRemaining,
    effectiveMarginalCurve,
  };
}
