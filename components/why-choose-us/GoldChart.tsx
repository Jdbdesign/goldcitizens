"use client";

import { useEffect, useMemo, useState } from "react";
import {
  formatLocalizedCurrency,
  formatLocalizedIntegerCurrency,
  formatLocalizedPercent,
  formatLocalizedShortDate,
} from "@/lib/i18n/config";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { GoldHistoryPayload, GoldHistoryPoint } from "@/lib/market/history";

type RangeKey = "1W" | "1M";

function buildSmoothPath(coords: Array<{ x: number; y: number }>): string {
  if (coords.length === 0) return "";
  if (coords.length === 1) return `M ${coords[0].x.toFixed(2)} ${coords[0].y.toFixed(2)}`;

  let d = `M ${coords[0].x.toFixed(2)} ${coords[0].y.toFixed(2)}`;
  for (let i = 0; i < coords.length - 1; i++) {
    const p0 = coords[i - 1] ?? coords[i];
    const p1 = coords[i];
    const p2 = coords[i + 1];
    const p3 = coords[i + 2] ?? p2;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

export default function GoldChart({
  initialHistory,
}: {
  initialHistory: GoldHistoryPayload | null;
}) {
  const { language, t } = useLanguage();
  const [history, setHistory] = useState<GoldHistoryPayload | null>(initialHistory);
  const [range, setRange] = useState<RangeKey>("1M");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  useEffect(() => {
    if (history !== null) return;
    let active = true;
    const controller = new AbortController();
    fetch("/api/market-history", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: GoldHistoryPayload | null) => {
        if (active && data) setHistory(data);
      })
      .catch(() => {
        // Fallback handled gracefully by unavailable state
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [history]);

  const visiblePoints = useMemo<GoldHistoryPoint[]>(() => {
    const pts = history?.points ?? [];
    if (pts.length === 0) return [];
    if (range === "1W") {
      return pts.slice(-7);
    }
    return pts;
  }, [history, range]);

  const chartMetrics = useMemo(() => {
    const W = 400;
    const H = 128;
    const padL = 6;
    const padR = 6;
    const padT = 10;
    const padB = 10;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;

    if (visiblePoints.length < 2) {
      return null;
    }

    const values = visiblePoints.map((p) => p.priceGbp);
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = Math.max(max - min, 1);
    const yMin = min - span * 0.12;
    const yMax = max + span * 0.12;
    const ySpan = yMax - yMin;

    const coords = visiblePoints.map((p, i) => ({
      x: padL + (i / (visiblePoints.length - 1)) * innerW,
      y: padT + (1 - (p.priceGbp - yMin) / ySpan) * innerH,
      point: p,
    }));

    const linePath = buildSmoothPath(coords);
    const areaPath = `${linePath} L ${coords[coords.length - 1].x.toFixed(2)} ${(H - padB).toFixed(2)} L ${coords[0].x.toFixed(2)} ${(H - padB).toFixed(2)} Z`;

    const firstPrice = visiblePoints[0].priceGbp;
    const lastPrice = visiblePoints[visiblePoints.length - 1].priceGbp;
    const changePct = ((lastPrice - firstPrice) / firstPrice) * 100;

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      min,
      max,
      coords,
      linePath,
      areaPath,
      changePct,
    };
  }, [visiblePoints]);

  const activePoint =
    hoverIdx !== null && visiblePoints[hoverIdx]
      ? visiblePoints[hoverIdx]
      : null;

  const displayPrice =
    activePoint?.priceGbp ?? history?.currentPriceGbp ?? visiblePoints[visiblePoints.length - 1]?.priceGbp ?? null;

  const changePct = chartMetrics?.changePct ?? null;
  const changePositive = changePct !== null && changePct >= 0;
  const localizedRange = t.whyChoose.chart.ranges[range];

  return (
    <div className="why-chart-card">
      <div className="why-chart-head">
        <div>
          <span className="why-chart-eyebrow">{t.whyChoose.chart.eyebrow}</span>
          <div className="why-chart-price-row">
            <span className="why-chart-price">
              {displayPrice !== null
                ? formatLocalizedCurrency(displayPrice, "GBP", language.intlLocale)
                : t.whyChoose.chart.unavailable}
            </span>
            {changePct !== null && !activePoint ? (
              <span
                className={`why-chart-delta ${changePositive ? "is-up" : "is-down"}`}
              >
                {formatLocalizedPercent(changePct, language.intlLocale, 2)} ({localizedRange})
              </span>
            ) : activePoint ? (
              <span className="why-chart-date-hover">
                {formatLocalizedShortDate(activePoint.date, language.intlLocale)}
              </span>
            ) : null}
          </div>
        </div>

        <div className="why-chart-ranges" role="group" aria-label={t.whyChoose.chart.intervalAria}>
          {(["1W", "1M"] as const).map((key) => (
            <button
              key={key}
              type="button"
              className="why-range-btn"
              aria-pressed={range === key}
              onClick={() => {
                setRange(key);
                setHoverIdx(null);
              }}
            >
              {t.whyChoose.chart.ranges[key]}
            </button>
          ))}
        </div>
      </div>

      {chartMetrics ? (
        <div className="why-chart-plot">
          <svg
            className="why-chart-svg"
            viewBox={`0 0 ${chartMetrics.W} ${chartMetrics.H}`}
            preserveAspectRatio="none"
            role="img"
            aria-label={`${t.whyChoose.chart.chartAriaPrefix} ${localizedRange}`}
            onMouseLeave={() => setHoverIdx(null)}
            onMouseMove={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              const idx = Math.round(ratio * (chartMetrics.coords.length - 1));
              setHoverIdx(idx);
            }}
          >
            <defs>
              <linearGradient id="gcGoldArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgb(217 164 65 / 0.3)" />
                <stop offset="100%" stopColor="rgb(217 164 65 / 0)" />
              </linearGradient>
            </defs>

            {/* Subtle horizontal grid lines */}
            {[0.2, 0.5, 0.8].map((pos) => {
              const y = chartMetrics.padT + pos * (chartMetrics.H - chartMetrics.padT - chartMetrics.padB);
              return (
                <line
                  key={pos}
                  x1={chartMetrics.padL}
                  y1={y}
                  x2={chartMetrics.W - chartMetrics.padR}
                  y2={y}
                  stroke="rgb(245 238 223 / 0.07)"
                  strokeDasharray="3 4"
                />
              );
            })}

            <path d={chartMetrics.areaPath} fill="url(#gcGoldArea)" />
            <path
              d={chartMetrics.linePath}
              fill="none"
              stroke="#D9A441"
              strokeWidth="2"
              strokeLinecap="round"
            />

            {hoverIdx !== null && chartMetrics.coords[hoverIdx] ? (
              <g>
                <line
                  x1={chartMetrics.coords[hoverIdx].x}
                  y1={chartMetrics.padT}
                  x2={chartMetrics.coords[hoverIdx].x}
                  y2={chartMetrics.H - chartMetrics.padB}
                  stroke="rgb(245 238 223 / 0.28)"
                  strokeWidth="1"
                />
                <circle
                  cx={chartMetrics.coords[hoverIdx].x}
                  cy={chartMetrics.coords[hoverIdx].y}
                  r="4"
                  fill="#F5EEDF"
                  stroke="#D9A441"
                  strokeWidth="2"
                />
              </g>
            ) : (
              <circle
                cx={chartMetrics.coords[chartMetrics.coords.length - 1].x}
                cy={chartMetrics.coords[chartMetrics.coords.length - 1].y}
                r="3.5"
                fill="#D9A441"
              />
            )}
          </svg>

          <div className="why-chart-axis">
            <span>{formatLocalizedShortDate(visiblePoints[0].date, language.intlLocale)}</span>
            <span>
              {t.whyChoose.chart.lowPrefix} {formatLocalizedIntegerCurrency(chartMetrics.min, "GBP", language.intlLocale)} · {t.whyChoose.chart.highPrefix} {formatLocalizedIntegerCurrency(chartMetrics.max, "GBP", language.intlLocale)}
            </span>
            <span>{formatLocalizedShortDate(visiblePoints[visiblePoints.length - 1].date, language.intlLocale)}</span>
          </div>
        </div>
      ) : (
        <div className="why-chart-empty">
          <span>{history?.message ?? t.whyChoose.chart.loading}</span>
        </div>
      )}
    </div>
  );
}
