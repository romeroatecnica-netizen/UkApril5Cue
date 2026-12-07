import React from 'react';
import {TranslationBundle} from '../i18n/translations';
import {formatGbp} from '../utils/exportShare';
import {UkApril5Inputs, UkApril5Results} from '../utils/ukApril5Engine';

interface UkApril5CueSvgProps {
  inputs: UkApril5Inputs;
  results: UkApril5Results;
  bundle: TranslationBundle;
}

export const UkApril5CueSvg: React.FC<UkApril5CueSvgProps> = ({
  inputs,
  results,
  bundle,
}) => {
  const isaAllowance = results.allowances.find((a) => a.id === 'isa');
  const pensionAllowance = results.allowances.find((a) => a.id === 'pension');
  const cgtAllowance = results.allowances.find((a) => a.id === 'cgt');

  const paPctBefore =
    inputs.personalAllowanceBase > 0
      ? Math.round((results.personalAllowanceBefore / inputs.personalAllowanceBase) * 100)
      : 0;
  const paPctAfter =
    inputs.personalAllowanceBase > 0
      ? Math.round((results.personalAllowanceAfter / inputs.personalAllowanceBase) * 100)
      : 0;

  return (
    <div className="w-full" dir="ltr">
      <svg
        viewBox="0 0 720 236"
        className="w-full h-auto block"
        role="img"
        aria-label={bundle.charts.schematicTitle}
      >
        {/* Background schematic frame */}
        <rect x="1" y="1" width="718" height="234" rx="8" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />

        {/* Left Zone: Before vs After ANI & Personal Allowance Recovery */}
        <rect x="16" y="16" width="336" height="204" rx="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
        <text x="30" y="38" fontSize="11" fontWeight="700" fill="#0F172A">
          {bundle.charts.svgBefore} → {bundle.charts.svgAfter}
        </text>
        <text x="30" y="54" fontSize="10" fill="#64748B">
          {bundle.charts.svgTrapZone}: {formatGbp(inputs.taperStart)}–{formatGbp(results.taperEnd)}
        </text>

        {/* Before box */}
        <rect x="30" y="68" width="144" height="72" rx="5" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="1" />
        <text x="40" y="85" fontSize="10" fontWeight="600" fill="#B45309">
          {bundle.charts.svgBefore}
        </text>
        <text x="40" y="104" fontSize="13" fontWeight="700" className="font-mono-tabular" fill="#0F172A">
          {formatGbp(results.baselineAni)}
        </text>
        <text x="40" y="122" fontSize="10" className="font-mono-tabular" fill="#475569">
          PA: {formatGbp(results.personalAllowanceBefore)} ({paPctBefore}%)
        </text>
        <text x="40" y="134" fontSize="10" fontWeight="600" className="font-mono-tabular" fill="#D97706">
          {results.marginalRateBeforePct.toFixed(1)}%
        </text>

        {/* Flow arrow */}
        <line x1="178" y1="104" x2="200" y2="104" stroke="#1E40AF" strokeWidth="2" />
        <polygon points="198,99 206,104 198,109" fill="#1E40AF" />
        <text x="192" y="92" textAnchor="middle" fontSize="9" fontWeight="600" className="font-mono-tabular" fill="#1E40AF">
          -{formatGbp(inputs.pensionAdditionalTopUp)}
        </text>

        {/* After box */}
        <rect x="208" y="68" width="130" height="72" rx="5" fill="#ECFDF5" stroke="#10B981" strokeWidth="1" />
        <text x="218" y="85" fontSize="10" fontWeight="600" fill="#047857">
          {bundle.charts.svgAfter}
        </text>
        <text x="218" y="104" fontSize="13" fontWeight="700" className="font-mono-tabular" fill="#0F172A">
          {formatGbp(results.afterTopUpAni)}
        </text>
        <text x="218" y="122" fontSize="10" className="font-mono-tabular" fill="#475569">
          PA: {formatGbp(results.personalAllowanceAfter)} ({paPctAfter}%)
        </text>
        <text x="218" y="134" fontSize="10" fontWeight="600" className="font-mono-tabular" fill="#059669">
          {results.marginalRateAfterPct.toFixed(1)}%
        </text>

        {/* PA Recovery summary strip */}
        <rect x="30" y="154" width="308" height="52" rx="5" fill="#F1F5F9" stroke="#E2E8F0" strokeWidth="1" />
        <text x="42" y="174" fontSize="10" fontWeight="600" fill="#334155">
          {bundle.charts.svgPaRestored}:{' '}
          <tspan className="font-mono-tabular" fill="#059669" fontWeight="700">
            +{formatGbp(results.recoveredPersonalAllowance)}
          </tspan>
        </text>
        <text x="42" y="193" fontSize="10" fontWeight="600" fill="#334155">
          {bundle.kpis.estimatedTaxSavings}:{' '}
          <tspan className="font-mono-tabular" fill="#1E40AF" fontWeight="700">
            {formatGbp(results.totalEstimatedTaxSavings)}
          </tspan>
        </text>

        {/* Right Zone: 5 April Allowance Headroom Bars */}
        <rect x="368" y="16" width="336" height="204" rx="6" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1" />
        <text x="382" y="38" fontSize="11" fontWeight="700" fill="#0F172A">
          {bundle.charts.svgAllowancesTitle}
        </text>
        <text x="382" y="54" fontSize="10" fill="#64748B">
          ISA · Pension AA · CGT (5 April Cutoff)
        </text>

        {[
          {
            label: bundle.tables.isaRow,
            row: isaAllowance,
            y: 72,
            barColor: '#1E40AF',
          },
          {
            label: bundle.tables.pensionRow,
            row: pensionAllowance,
            y: 122,
            barColor: '#059669',
          },
          {
            label: bundle.tables.cgtRow,
            row: cgtAllowance,
            y: 172,
            barColor: '#D97706',
          },
        ].map((item) => {
          const pct = item.row ? item.row.utilizationPct : 0;
          const remaining = item.row ? item.row.remaining : 0;
          const over = item.row ? item.row.overLimit : 0;
          const barW = 304;
          const fillW = Math.min(barW, Math.round((pct / 100) * barW));
          return (
            <g key={item.label}>
              <text x="382" y={item.y} fontSize="10" fontWeight="600" fill="#1E293B">
                {item.label}
              </text>
              <text x="686" y={item.y} textAnchor="end" fontSize="10" className="font-mono-tabular" fill={over > 0 ? '#DC2626' : '#059669'}>
                {over > 0
                  ? `-${formatGbp(over)}`
                  : `${formatGbp(remaining)} ${bundle.tables.remainingCol.toLowerCase()}`}
              </text>
              <rect x="382" y={item.y + 8} width={barW} height="12" rx="4" fill="#E2E8F0" />
              <rect
                x="382"
                y={item.y + 8}
                width={fillW}
                height="12"
                rx="4"
                fill={over > 0 ? '#DC2626' : item.barColor}
              />
              <text x="382" y={item.y + 32} fontSize="9" className="font-mono-tabular" fill="#64748B">
                {pct.toFixed(0)}% / {formatGbp(item.row?.annualLimit || 0)}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
