import React from 'react';
import {TranslationBundle} from '../i18n/translations';
import {formatGbp} from '../utils/exportShare';
import {UkApril5Inputs, UkApril5Results} from '../utils/ukApril5Engine';

interface MarginalRateChartProps {
  inputs: UkApril5Inputs;
  results: UkApril5Results;
  bundle: TranslationBundle;
}

export const MarginalRateChart: React.FC<MarginalRateChartProps> = ({
  inputs,
  results,
  bundle,
}) => {
  const width = 720;
  const height = 270;
  const padLeft = 52;
  const padRight = 24;
  const padTop = 26;
  const padBottom = 42;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const curve = results.effectiveMarginalCurve;
  const maxIncome = curve[curve.length - 1]?.income || 160000;
  const maxRate = 75;

  const xForIncome = (inc: number) =>
    padLeft + Math.min(1, Math.max(0, inc / maxIncome)) * plotW;
  const yForRate = (rate: number) =>
    padTop + plotH - Math.min(1, Math.max(0, rate / maxRate)) * plotH;

  // Build step path for exact piecewise marginal rate clarity
  const pathParts: string[] = [];
  curve.forEach((pt, idx) => {
    const x = xForIncome(pt.income);
    const y = yForRate(pt.ratePct);
    if (idx === 0) {
      pathParts.push(`M ${x.toFixed(1)} ${y.toFixed(1)}`);
    } else {
      const prevY = yForRate(curve[idx - 1].ratePct);
      pathParts.push(`L ${x.toFixed(1)} ${prevY.toFixed(1)} L ${x.toFixed(1)} ${y.toFixed(1)}`);
    }
  });
  const linePath = pathParts.join(' ');
  const areaPath = `${linePath} L ${xForIncome(maxIncome).toFixed(1)} ${(padTop + plotH).toFixed(1)} L ${xForIncome(0).toFixed(1)} ${(padTop + plotH).toFixed(1)} Z`;

  const taperX1 = xForIncome(inputs.taperStart);
  const taperX2 = xForIncome(results.taperEnd);
  const baselineX = xForIncome(results.baselineAni);
  const baselineY = yForRate(results.marginalRateBeforePct);
  const afterX = xForIncome(results.afterTopUpAni);
  const afterY = yForRate(results.marginalRateAfterPct);

  const yTicks = [0, 20, 40, 45, 60, 67.5];
  const xTickStep = maxIncome <= 165000 ? 25000 : 50000;
  const xTicks: number[] = [];
  for (let v = 0; v <= maxIncome; v += xTickStep) {
    xTicks.push(v);
  }

  return (
    <div className="w-full" dir="ltr">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto block"
        role="img"
        aria-label={bundle.charts.curveTitle}
      >
        <defs>
          <linearGradient id="ukMarginalFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E40AF" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1E40AF" stopOpacity="0.02" />
          </linearGradient>
        </defs>

        {/* Taper trap highlight band (£100k - £125,140) */}
        <rect
          x={taperX1}
          y={padTop}
          width={Math.max(4, taperX2 - taperX1)}
          height={plotH}
          fill="#D97706"
          fillOpacity="0.11"
        />
        <line
          x1={taperX1}
          y1={padTop}
          x2={taperX1}
          y2={padTop + plotH}
          stroke="#D97706"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1={taperX2}
          y1={padTop}
          x2={taperX2}
          y2={padTop + plotH}
          stroke="#D97706"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <text
          x={(taperX1 + taperX2) / 2}
          y={padTop + 14}
          textAnchor="middle"
          fontSize="10"
          fontWeight="600"
          fill="#B45309"
        >
          {results.taperTrapEffectiveRatePct}% {bundle.charts.taperZoneLabel}
        </text>

        {/* Horizontal gridlines */}
        {yTicks.map((tick) => {
          const y = yForRate(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 3.5}
                textAnchor="end"
                fontSize="10"
                className="font-mono-tabular"
                fill="#64748B"
              >
                {tick}%
              </text>
            </g>
          );
        })}

        {/* X Axis labels */}
        {xTicks.map((tick) => {
          const x = xForIncome(tick);
          return (
            <g key={tick}>
              <line
                x1={x}
                y1={padTop + plotH}
                x2={x}
                y2={padTop + plotH + 4}
                stroke="#CBD5E1"
                strokeWidth="1"
              />
              <text
                x={x}
                y={padTop + plotH + 18}
                textAnchor="middle"
                fontSize="10"
                className="font-mono-tabular"
                fill="#64748B"
              >
                £{Math.round(tick / 1000)}k
              </text>
            </g>
          );
        })}

        {/* Area and step line */}
        <path d={areaPath} fill="url(#ukMarginalFill)" />
        <path d={linePath} fill="none" stroke="#1E40AF" strokeWidth="2.2" />

        {/* Baseline marker */}
        <line
          x1={baselineX}
          y1={padTop}
          x2={baselineX}
          y2={padTop + plotH}
          stroke="#D97706"
          strokeWidth="1.5"
          strokeDasharray="4 2"
        />
        <circle cx={baselineX} cy={baselineY} r="5" fill="#D97706" stroke="#FFFFFF" strokeWidth="1.5" />

        {/* After top-up marker */}
        {inputs.pensionAdditionalTopUp > 0 && (
          <>
            <line
              x1={afterX}
              y1={padTop}
              x2={afterX}
              y2={padTop + plotH}
              stroke="#059669"
              strokeWidth="1.5"
            />
            <circle cx={afterX} cy={afterY} r="5" fill="#059669" stroke="#FFFFFF" strokeWidth="1.5" />
          </>
        )}

        {/* Axes baseline */}
        <line
          x1={padLeft}
          y1={padTop + plotH}
          x2={width - padRight}
          y2={padTop + plotH}
          stroke="#94A3B8"
          strokeWidth="1"
        />
        <line
          x1={padLeft}
          y1={padTop}
          x2={padLeft}
          y2={padTop + plotH}
          stroke="#94A3B8"
          strokeWidth="1"
        />
      </svg>

      {/* Legend */}
      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 rounded-sm bg-[#D97706]" />
          <span>
            {bundle.charts.baselineMarker}:{' '}
            <strong className="font-mono-tabular text-slate-900">
              {formatGbp(results.baselineAni)} ({results.marginalRateBeforePct.toFixed(1)}%)
            </strong>
          </span>
        </div>
        {inputs.pensionAdditionalTopUp > 0 && (
          <div className="flex items-center gap-2">
            <span className="inline-block w-3 h-3 rounded-sm bg-[#059669]" />
            <span>
              {bundle.charts.afterTopUpMarker}:{' '}
              <strong className="font-mono-tabular text-slate-900">
                {formatGbp(results.afterTopUpAni)} ({results.marginalRateAfterPct.toFixed(1)}%)
              </strong>
            </span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <span className="inline-block w-3 h-3 rounded-sm bg-[#D97706]/25 border border-[#D97706]" />
          <span>
            {bundle.charts.taperZoneLabel}:{' '}
            <span className="font-mono-tabular">
              {formatGbp(inputs.taperStart)}–{formatGbp(results.taperEnd)}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};
