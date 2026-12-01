"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  formatLocalizedCurrency,
  formatLocalizedMonthYear,
  formatLocalizedNumber,
  formatLocalizedPercent,
  formatLocalizedShortDate,
} from "@/lib/i18n/config";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Translations } from "@/lib/i18n/types";
import type {
  ComparisonAssetId,
  ComparisonAssetSeries,
  MarketComparisonPayload,
} from "@/lib/market/comparison";

export type ComparisonRange = "1Y" | "5Y" | "10Y" | "15Y" | "20Y" | "MAX";
type ScaleMode = "log" | "linear";
type MilestoneId = keyof Translations["comparison"]["milestones"];

const RANGES: ReadonlyArray<ComparisonRange> = ["1Y", "5Y", "10Y", "15Y", "20Y", "MAX"];

const STAGGER_MS: Record<ComparisonAssetId, number> = {
  gold: 0,
  silver: 130,
  platinum: 250,
  sp500: 360,
  bitcoin: 470,
};

const MILESTONES: ReadonlyArray<{ date: MilestoneId; year: number }> = [
  { date: "2008-09-01", year: 2008 },
  { date: "2011-08-01", year: 2011 },
  { date: "2014-10-01", year: 2014 },
  { date: "2020-03-01", year: 2020 },
  { date: "2024-09-01", year: 2024 },
];

function formatAssetPrice(
  asset: ComparisonAssetSeries,
  intlLocale: string,
  t: Translations,
): string {
  if (asset.latestDisplayPrice === null) return t.comparison.unavailable;
  if (asset.latestDisplayCurrency === "GBP") {
    return formatLocalizedCurrency(asset.latestDisplayPrice, "GBP", intlLocale);
  }
  if (asset.latestDisplayCurrency === "USD") {
    return formatLocalizedCurrency(asset.latestDisplayPrice, "USD", intlLocale);
  }
  return `${formatLocalizedNumber(asset.latestDisplayPrice, intlLocale, 2)} ${t.comparison.ptsSuffix}`;
}

function getLocalizedUnitLabel(
  asset: ComparisonAssetSeries,
  t: Translations,
): string {
  if (asset.latestDisplayCurrency === "GBP") return t.comparison.unitLabels.gbpOz;
  if (asset.id === "bitcoin") return t.comparison.unitLabels.usdBtc;
  return t.comparison.unitLabels.usdIndex;
}

function formatPct(pct: number, intlLocale: string): string {
  const digits = Math.abs(pct) >= 1000 ? 0 : 1;
  return formatLocalizedPercent(pct, intlLocale, digits);
}

function formatIndex(idx: number, intlLocale: string): string {
  return formatLocalizedNumber(idx, intlLocale, idx >= 1000 ? 0 : 1);
}

function getRangeCutoffDate(range: ComparisonRange, latestIso: string): string {
  if (range === "MAX") return "2000-09-01";
  const latest = new Date(`${latestIso}T00:00:00Z`);
  const years =
    range === "1Y"
      ? 1
      : range === "5Y"
        ? 5
        : range === "10Y"
          ? 10
          : range === "15Y"
            ? 15
            : 20;
  latest.setUTCFullYear(latest.getUTCFullYear() - years);
  return latest.toISOString().slice(0, 10);
}

interface NormalizedPoint {
  date: string;
  ts: number;
  price: number;
  index: number;
  pct: number;
  x: number;
  y: number;
}

interface ComputedAssetCurve {
  asset: ComparisonAssetSeries;
  points: NormalizedPoint[];
  pathD: string;
  areaD: string;
  periodPct: number;
  highPoint: NormalizedPoint;
  lowPoint: NormalizedPoint;
  latestPoint: NormalizedPoint;
}

function buildSmoothPath(coords: ReadonlyArray<{ x: number; y: number }>): string {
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

const CHART_W = 960;
const CHART_H = 360;
const PAD_L = 18;
const PAD_R = 68;
const PAD_T = 24;
const PAD_B = 34;
const PLOT_W = CHART_W - PAD_L - PAD_R;
const PLOT_H = CHART_H - PAD_T - PAD_B;

export default function MarketComparison({
  initialData,
}: {
  initialData: MarketComparisonPayload | null;
}) {
  const { language, t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const uid = useId().replace(/:/g, "");

  const [data, setData] = useState<MarketComparisonPayload | null>(initialData);
  const [range, setRange] = useState<ComparisonRange>("1Y");
  const [scaleOverride, setScaleOverride] = useState<ScaleMode | null>(null);
  const [selectedId, setSelectedId] = useState<ComparisonAssetId>("gold");
  const [visibleIds, setVisibleIds] = useState<Record<ComparisonAssetId, boolean>>({
    gold: true,
    silver: true,
    platinum: true,
    sp500: true,
    bitcoin: true,
  });
  const [entered, setEntered] = useState<boolean>(false);
  const [hoverXRatio, setHoverXRatio] = useState<number | null>(null);

  useEffect(() => {
    if (data !== null) return;
    let active = true;
    fetch("/api/market-comparison")
      .then((res) => (res.ok ? res.json() : null))
      .then((payload: MarketComparisonPayload | null) => {
        if (active && payload) setData(payload);
      })
      .catch(() => {
        // Fallback handled gracefully by unavailable state
      });
    return () => {
      active = false;
    };
  }, [data]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.requestAnimationFrame(() => setEntered(true));
      return () => window.cancelAnimationFrame(id);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          io.disconnect();
        }
      },
      { threshold: 0.18 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const defaultScale: ScaleMode =
    visibleIds.bitcoin && (range === "10Y" || range === "15Y" || range === "20Y" || range === "MAX")
      ? "log"
      : "linear";
  const scaleMode: ScaleMode = scaleOverride ?? defaultScale;

  const computed = useMemo(() => {
    const assets = data?.assets ?? [];
    if (assets.length === 0) return null;

    // Determine latest date across assets
    const allDates = assets.flatMap((a) =>
      (range === "1Y" ? a.pointsWeekly1Y : a.pointsMonthly).map((p) => p.date),
    );
    if (allDates.length === 0) return null;
    allDates.sort();
    const maxDate = allDates[allDates.length - 1];
    const cutoff = getRangeCutoffDate(range, maxDate);

    // Slice each asset within [cutoff, maxDate] and normalize base = 100
    const sliced = assets
      .map((asset) => {
        const raw = range === "1Y" ? asset.pointsWeekly1Y : asset.pointsMonthly;
        const pts = raw.filter((p) => p.date >= cutoff && p.date <= maxDate);
        if (pts.length < 2) return null;
        const base = pts[0].price;
        return {
          asset,
          items: pts.map((p) => ({
            date: p.date,
            ts: Date.parse(`${p.date}T00:00:00Z`),
            price: p.price,
            index: (p.price / base) * 100,
            pct: ((p.price / base) - 1) * 100,
          })),
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    if (sliced.length === 0) return null;

    const visibleSliced = sliced.filter((s) => visibleIds[s.asset.id]);
    const activeSet = visibleSliced.length > 0 ? visibleSliced : sliced;

    const minTs = Math.min(...activeSet.flatMap((s) => s.items.map((p) => p.ts)));
    const maxTs = Math.max(...activeSet.flatMap((s) => s.items.map((p) => p.ts)));
    const tsSpan = Math.max(maxTs - minTs, 1);

    const allIdx = activeSet.flatMap((s) => s.items.map((p) => p.index));
    const rawMinIdx = Math.min(...allIdx);
    const rawMaxIdx = Math.max(...allIdx);

    const yMin = scaleMode === "log" ? Math.max(20, rawMinIdx * 0.82) : Math.max(0, rawMinIdx * 0.88);
    const yMax = rawMaxIdx * 1.12;

    const projectY = (idx: number): number => {
      if (scaleMode === "log") {
        const lMin = Math.log10(yMin);
        const lMax = Math.log10(Math.max(yMax, yMin * 1.1));
        const ratio = (Math.log10(Math.max(idx, 1)) - lMin) / Math.max(lMax - lMin, 0.001);
        return PAD_T + (1 - ratio) * PLOT_H;
      }
      const ratio = (idx - yMin) / Math.max(yMax - yMin, 1);
      return PAD_T + (1 - ratio) * PLOT_H;
    };

    const curves: ComputedAssetCurve[] = sliced.map((s) => {
      const points: NormalizedPoint[] = s.items.map((p) => ({
        ...p,
        x: PAD_L + ((p.ts - minTs) / tsSpan) * PLOT_W,
        y: projectY(p.index),
      }));

      const pathD = buildSmoothPath(points);
      const areaD = `${pathD} L ${points[points.length - 1].x.toFixed(2)} ${(PAD_T + PLOT_H).toFixed(2)} L ${points[0].x.toFixed(2)} ${(PAD_T + PLOT_H).toFixed(2)} Z`;

      let highPoint = points[0];
      let lowPoint = points[0];
      for (const pt of points) {
        if (pt.index > highPoint.index) highPoint = pt;
        if (pt.index < lowPoint.index) lowPoint = pt;
      }
      const latestPoint = points[points.length - 1];

      return {
        asset: s.asset,
        points,
        pathD,
        areaD,
        periodPct: latestPoint.pct,
        highPoint,
        lowPoint,
        latestPoint,
      };
    });

    // Generate clean Y-axis ticks
    const yTicks: Array<{ value: number; y: number; label: string }> = [];
    if (scaleMode === "log") {
      const candidates = [25, 50, 100, 200, 500, 1000, 2500, 5000, 10000, 20000, 50000];
      for (const v of candidates) {
        if (v >= yMin * 0.95 && v <= yMax * 1.02) {
          yTicks.push({
            value: v,
            y: projectY(v),
            label: v >= 1000 ? `${(v / 1000).toFixed(v % 1000 === 0 ? 0 : 1)}k` : `${v}`,
          });
        }
      }
    } else {
      const steps = 5;
      for (let i = 0; i <= steps; i++) {
        const v = yMin + ((yMax - yMin) * i) / steps;
        yTicks.push({
          value: v,
          y: projectY(v),
          label: v >= 1000 ? `${(v / 1000).toFixed(1)}k` : `${Math.round(v)}`,
        });
      }
    }

    // Generate X-axis date ticks (5 evenly spaced)
    const xTicks: Array<{ x: number; label: string }> = [];
    const xCount = 5;
    for (let i = 0; i <= xCount; i++) {
      const ts = minTs + (tsSpan * i) / xCount;
      const iso = new Date(ts).toISOString().slice(0, 10);
      xTicks.push({
        x: PAD_L + (PLOT_W * i) / xCount,
        label:
          range === "1Y"
            ? formatLocalizedMonthYear(iso, language.intlLocale)
            : String(new Date(ts).getUTCFullYear()),
      });
    }

    const visibleMilestones = MILESTONES.filter((m) => {
      const ts = Date.parse(`${m.date}T00:00:00Z`);
      return ts >= minTs && ts <= maxTs;
    }).map((m) => {
      const ts = Date.parse(`${m.date}T00:00:00Z`);
      return {
        ...m,
        ts,
        xPct: ((ts - minTs) / tsSpan) * 100,
      };
    });

    return {
      curves,
      minTs,
      maxTs,
      tsSpan,
      yTicks,
      xTicks,
      baselineY: projectY(100),
      visibleMilestones,
      startIso: new Date(minTs).toISOString().slice(0, 10),
      endIso: new Date(maxTs).toISOString().slice(0, 10),
    };
  }, [data, range, scaleMode, visibleIds, language]);

  const activeCurve = useMemo(() => {
    if (!computed) return null;
    return (
      computed.curves.find((c) => c.asset.id === selectedId) ??
      computed.curves[0] ??
      null
    );
  }, [computed, selectedId]);

  const hoverSnapshot = useMemo(() => {
    if (!computed || hoverXRatio === null) return null;
    const targetTs = computed.minTs + hoverXRatio * computed.tsSpan;
    const crosshairX = PAD_L + hoverXRatio * PLOT_W;

    const entries = computed.curves
      .filter((c) => visibleIds[c.asset.id])
      .map((curve) => {
        const pts = curve.points;
        // Skip asset if targetTs is well before its inception (e.g. BTC before Oct 2014)
        if (targetTs < pts[0].ts - 35 * 86_400_000) return null;
        let nearest = pts[0];
        let bestDist = Math.abs(pts[0].ts - targetTs);
        for (const p of pts) {
          const dist = Math.abs(p.ts - targetTs);
          if (dist < bestDist) {
            bestDist = dist;
            nearest = p;
          }
        }
        return {
          asset: curve.asset,
          point: nearest,
        };
      })
      .filter((e): e is NonNullable<typeof e> => e !== null);

    const anchorDate =
      entries.find((e) => e.asset.id === selectedId)?.point.date ??
      entries[0]?.point.date ??
      new Date(targetTs).toISOString().slice(0, 10);

    return {
      crosshairX,
      targetTs,
      anchorDate,
      entries,
    };
  }, [computed, hoverXRatio, visibleIds, selectedId]);

  const updatePointerRatio = useCallback((clientX: number) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    const svgX = ((clientX - rect.left) / rect.width) * CHART_W;
    const ratio = Math.max(0, Math.min(1, (svgX - PAD_L) / PLOT_W));
    setHoverXRatio(ratio);
  }, []);

  const toggleAssetVisibility = (id: ComparisonAssetId) => {
    setVisibleIds((prev) => {
      const activeCount = Object.values(prev).filter(Boolean).length;
      if (prev[id] && activeCount <= 1) return prev;
      return { ...prev, [id]: !prev[id] };
    });
  };

  return (
    <section
      ref={sectionRef}
      id="market-comparison"
      className="cmp-section"
      aria-labelledby="cmp-heading"
    >
      <div className="cmp-inner">
        <header className="cmp-header">
          <span className="cmp-eyebrow">{t.comparison.eyebrow}</span>
          <div className="cmp-header-row">
            <h2 id="cmp-heading" className="cmp-heading">
              {t.comparison.heading}
            </h2>
            <p className="cmp-subtitle">{t.comparison.subtitle}</p>
          </div>
        </header>

        <div className="cmp-terminal" data-entered={entered}>
          <div className="cmp-ambient" aria-hidden="true" />

          {/* Top Controls: Asset Legend + Time Ranges */}
          <div className="cmp-toolbar">
            <div className="cmp-legend" role="group" aria-label={t.comparison.assetsAria}>
              {(data?.assets ?? [
                { id: "gold", name: "Gold", ticker: "XAU", color: "#D9A441" },
                { id: "silver", name: "Silver", ticker: "XAG", color: "#C8CDD3" },
                { id: "platinum", name: "Platinum", ticker: "XPT", color: "#7B93B2" },
                { id: "sp500", name: "S&P 500", ticker: "SPX", color: "#4D8CE8" },
                { id: "bitcoin", name: "Bitcoin", ticker: "BTC", color: "#38C172" },
              ]).map((asset) => {
                const assetId = asset.id as ComparisonAssetId;
                const assetName = t.comparison.assetNames[assetId];
                const isSelected = selectedId === asset.id;
                const isVisible = visibleIds[assetId];
                return (
                  <div
                    key={asset.id}
                    className="cmp-asset-chip"
                    data-selected={isSelected}
                    data-hidden={!isVisible}
                  >
                    <button
                      type="button"
                      className="cmp-asset-select"
                      aria-pressed={isSelected}
                      onClick={() => {
                        setSelectedId(assetId);
                        if (!isVisible) {
                          setVisibleIds((p) => ({ ...p, [asset.id]: true }));
                        }
                      }}
                    >
                      <span
                        className="cmp-asset-dot"
                        style={{ backgroundColor: asset.color }}
                        aria-hidden="true"
                      />
                      <span className="cmp-asset-name">{assetName}</span>
                    </button>
                    <button
                      type="button"
                      className="cmp-asset-vis"
                      aria-label={
                        isVisible
                          ? `${t.comparison.hideAssetPrefix} ${assetName} ${t.comparison.hideLineSuffix}`
                          : `${t.comparison.showAssetPrefix} ${assetName} ${t.comparison.showLineSuffix}`
                      }
                      aria-pressed={isVisible}
                      title={
                        isVisible
                          ? `${t.comparison.hideAssetPrefix} ${assetName}`
                          : `${t.comparison.showAssetPrefix} ${assetName}`
                      }
                      onClick={() => toggleAssetVisibility(assetId)}
                    >
                      {isVisible ? "✓" : "+"}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="cmp-controls-right">
              <div className="cmp-ranges" role="group" aria-label={t.comparison.rangesAria}>
                {RANGES.map((r) => (
                  <button
                    key={r}
                    type="button"
                    className="cmp-range-btn"
                    aria-pressed={range === r}
                    onClick={() => {
                      setRange(r);
                      setHoverXRatio(null);
                    }}
                  >
                    {t.comparison.ranges[r]}
                  </button>
                ))}
              </div>

              <div className="cmp-scale" role="group" aria-label={t.comparison.scaleAria}>
                <button
                  type="button"
                  className="cmp-scale-btn"
                  aria-pressed={scaleMode === "log"}
                  onClick={() => setScaleOverride("log")}
                >
                  {t.comparison.scale.log}
                </button>
                <button
                  type="button"
                  className="cmp-scale-btn"
                  aria-pressed={scaleMode === "linear"}
                  onClick={() => setScaleOverride("linear")}
                >
                  {t.comparison.scale.linear}
                </button>
              </div>
            </div>
          </div>

          {/* Market Performance Summary Bar */}
          {activeCurve ? (
            <div className="cmp-summary" aria-live="polite">
              <div className="cmp-summary-cell">
                <span className="cmp-summary-label">{t.comparison.selectedAsset}</span>
                <span className="cmp-summary-val cmp-summary-asset">
                  <span
                    className="cmp-asset-dot"
                    style={{ backgroundColor: activeCurve.asset.color }}
                    aria-hidden="true"
                  />
                  {t.comparison.assetNames[activeCurve.asset.id]}
                  <span className="cmp-summary-ticker">{activeCurve.asset.ticker}</span>
                </span>
              </div>

              <div className="cmp-summary-cell">
                <span className="cmp-summary-label">
                  {t.comparison.latestPrice} ({getLocalizedUnitLabel(activeCurve.asset, t)})
                </span>
                <span className="cmp-summary-val">
                  {formatAssetPrice(activeCurve.asset, language.intlLocale, t)}
                </span>
              </div>

              <div className="cmp-summary-cell">
                <span className="cmp-summary-label">
                  {t.comparison.ranges[range]} {t.comparison.returnBase100Suffix}
                </span>
                <span
                  className={`cmp-summary-val ${
                    activeCurve.periodPct >= 0 ? "is-up" : "is-down"
                  }`}
                >
                  {formatPct(activeCurve.periodPct, language.intlLocale)}
                </span>
              </div>

              <div className="cmp-summary-cell">
                <span className="cmp-summary-label">{t.comparison.periodHigh}</span>
                <span className="cmp-summary-val">
                  {t.comparison.idxPrefix} {formatIndex(activeCurve.highPoint.index, language.intlLocale)}{" "}
                  <span className="cmp-summary-sub">
                    ({formatLocalizedMonthYear(activeCurve.highPoint.date, language.intlLocale)})
                  </span>
                </span>
              </div>

              <div className="cmp-summary-cell">
                <span className="cmp-summary-label">{t.comparison.periodLow}</span>
                <span className="cmp-summary-val">
                  {t.comparison.idxPrefix} {formatIndex(activeCurve.lowPoint.index, language.intlLocale)}{" "}
                  <span className="cmp-summary-sub">
                    ({formatLocalizedMonthYear(activeCurve.lowPoint.date, language.intlLocale)})
                  </span>
                </span>
              </div>
            </div>
          ) : null}

          {/* Main Interactive SVG Chart */}
          <div className="cmp-chart-wrap">
            {computed ? (
              <>
                <svg
                  ref={svgRef}
                  className="cmp-svg"
                  viewBox={`0 0 ${CHART_W} ${CHART_H}`}
                  role="img"
                  aria-label={`${t.comparison.chartAriaPrefix} ${t.comparison.ranges[range]}`}
                  onPointerMove={(e) => updatePointerRatio(e.clientX)}
                  onPointerDown={(e) => updatePointerRatio(e.clientX)}
                  onPointerLeave={(e) => {
                    if (e.pointerType !== "touch") setHoverXRatio(null);
                  }}
                  onTouchStart={(e) => {
                    if (e.touches[0]) updatePointerRatio(e.touches[0].clientX);
                  }}
                  onTouchMove={(e) => {
                    if (e.touches[0]) updatePointerRatio(e.touches[0].clientX);
                  }}
                >
                  <defs>
                    <linearGradient id={`${uid}-gold-area`} x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="rgb(217 164 65 / 0.24)" />
                      <stop offset="100%" stopColor="rgb(217 164 65 / 0)" />
                    </linearGradient>

                    <radialGradient
                      id={`${uid}-cursor-glow`}
                      cx="50%"
                      cy="50%"
                      r="50%"
                    >
                      <stop offset="0%" stopColor="rgb(217 164 65 / 0.16)" />
                      <stop offset="65%" stopColor="rgb(217 164 65 / 0.04)" />
                      <stop offset="100%" stopColor="rgb(217 164 65 / 0)" />
                    </radialGradient>

                    <filter id={`${uid}-gold-dot-glow`} x="-80%" y="-80%" width="260%" height="260%">
                      <feGaussianBlur stdDeviation="3.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>

                    {computed.curves.map((c) => (
                      <clipPath key={c.asset.id} id={`${uid}-clip-${c.asset.id}`}>
                        <rect
                          className="cmp-reveal-rect"
                          style={{
                            transitionDelay: `${STAGGER_MS[c.asset.id]}ms`,
                          }}
                          x={PAD_L - 4}
                          y={0}
                          width={entered ? PLOT_W + 12 : 0}
                          height={CHART_H}
                        />
                      </clipPath>
                    ))}
                  </defs>

                  {/* Base Grid */}
                  <g className="cmp-grid">
                    {computed.yTicks.map((t) => (
                      <g key={t.value}>
                        <line
                          x1={PAD_L}
                          y1={t.y}
                          x2={PAD_L + PLOT_W}
                          y2={t.y}
                          stroke={
                            Math.abs(t.value - 100) < 0.1
                              ? "rgb(217 164 65 / 0.24)"
                              : "rgb(245 238 223 / 0.06)"
                          }
                          strokeDasharray={Math.abs(t.value - 100) < 0.1 ? "4 4" : undefined}
                        />
                        <text
                          x={PAD_L + PLOT_W + 10}
                          y={t.y + 4}
                          className="cmp-axis-label"
                        >
                          {t.label}
                        </text>
                      </g>
                    ))}

                    {computed.xTicks.map((t, i) => (
                      <g key={`${t.label}-${i}`}>
                        <line
                          x1={t.x}
                          y1={PAD_T}
                          x2={t.x}
                          y2={PAD_T + PLOT_H}
                          stroke="rgb(245 238 223 / 0.045)"
                        />
                        <text
                          x={t.x}
                          y={CHART_H - 10}
                          textAnchor={i === 0 ? "start" : i === computed.xTicks.length - 1 ? "end" : "middle"}
                          className="cmp-axis-label"
                        >
                          {t.label}
                        </text>
                      </g>
                    ))}
                  </g>

                  {/* Subtle Grid Illumination around active cursor */}
                  {hoverSnapshot ? (
                    <rect
                      x={Math.max(PAD_L, hoverSnapshot.crosshairX - 110)}
                      y={PAD_T}
                      width={220}
                      height={PLOT_H}
                      fill={`url(#${uid}-cursor-glow)`}
                      pointerEvents="none"
                    />
                  ) : null}

                  {/* Gold Area Fill */}
                  {visibleIds.gold ? (() => {
                    const goldCurve = computed.curves.find((c) => c.asset.id === "gold");
                    return goldCurve ? (
                      <path
                        d={goldCurve.areaD}
                        fill={`url(#${uid}-gold-area)`}
                        clipPath={`url(#${uid}-clip-gold)`}
                      />
                    ) : null;
                  })() : null}

                  {/* Multi-Asset Lines (Gold rendered last for visual emphasis) */}
                  {[...computed.curves]
                    .sort((a, b) => (a.asset.id === "gold" ? 1 : b.asset.id === "gold" ? -1 : 0))
                    .map((curve) => {
                      if (!visibleIds[curve.asset.id]) return null;
                      const isGold = curve.asset.id === "gold";
                      const isSelected = selectedId === curve.asset.id;
                      return (
                        <path
                          key={curve.asset.id}
                          d={curve.pathD}
                          fill="none"
                          stroke={curve.asset.color}
                          strokeWidth={isGold ? 2.6 : isSelected ? 2.2 : 1.75}
                          strokeOpacity={isGold || isSelected ? 0.98 : 0.78}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          clipPath={`url(#${uid}-clip-${curve.asset.id})`}
                          className="cmp-line"
                        />
                      );
                    })}

                  {/* Crosshair & Active Data Dots */}
                  {hoverSnapshot ? (
                    <g pointerEvents="none">
                      <line
                        className="cmp-crosshair"
                        x1={hoverSnapshot.crosshairX}
                        y1={PAD_T}
                        x2={hoverSnapshot.crosshairX}
                        y2={PAD_T + PLOT_H}
                        stroke="rgb(245 238 223 / 0.3)"
                        strokeDasharray="3 3"
                      />
                      {hoverSnapshot.entries.map(({ asset, point }) => {
                        const isGold = asset.id === "gold";
                        return (
                          <g key={asset.id}>
                            {isGold ? (
                              <circle
                                cx={point.x}
                                cy={point.y}
                                r={9}
                                fill="rgb(217 164 65 / 0.24)"
                              />
                            ) : null}
                            <circle
                              cx={point.x}
                              cy={point.y}
                              r={isGold ? 5 : 3.8}
                              fill={asset.color}
                              stroke="#090807"
                              strokeWidth="1.6"
                              filter={isGold ? `url(#${uid}-gold-dot-glow)` : undefined}
                            />
                          </g>
                        );
                      })}
                    </g>
                  ) : null}
                </svg>

                {/* Floating Interactive Tooltip */}
                {hoverSnapshot ? (
                  <div
                    className="cmp-tooltip"
                    data-side={hoverSnapshot.crosshairX > CHART_W * 0.62 ? "left" : "right"}
                    style={{
                      left: `${(hoverSnapshot.crosshairX / CHART_W) * 100}%`,
                    }}
                    role="status"
                  >
                    <div className="cmp-tooltip-date">
                      {range === "1Y"
                        ? formatLocalizedShortDate(hoverSnapshot.anchorDate, language.intlLocale, true)
                        : formatLocalizedMonthYear(hoverSnapshot.anchorDate, language.intlLocale)}
                    </div>
                    <div className="cmp-tooltip-list">
                      {hoverSnapshot.entries.map(({ asset, point }) => (
                        <div key={asset.id} className="cmp-tooltip-row">
                          <span className="cmp-tooltip-asset">
                            <span
                              className="cmp-asset-dot"
                              style={{ backgroundColor: asset.color }}
                              aria-hidden="true"
                            />
                            {t.comparison.assetNames[asset.id]}
                          </span>
                          <span className="cmp-tooltip-idx">
                            {formatIndex(point.index, language.intlLocale)}
                          </span>
                          <span
                            className={`cmp-tooltip-pct ${
                              point.pct >= 0 ? "is-up" : "is-down"
                            }`}
                          >
                            {formatPct(point.pct, language.intlLocale)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </>
            ) : (
              <div className="cmp-empty">
                <span>
                  {data?.message ?? t.comparison.loading}
                </span>
              </div>
            )}
          </div>

          {/* Historical Timeline Strip */}
          {computed && computed.visibleMilestones.length > 0 ? (
            <div className="cmp-timeline" aria-label={t.comparison.milestonesAria}>
              {computed.visibleMilestones.map((m) => {
                const nearCursor =
                  hoverSnapshot !== null &&
                  Math.abs(hoverSnapshot.targetTs - m.ts) < computed.tsSpan * 0.08;
                return (
                  <button
                    key={m.date}
                    type="button"
                    className="cmp-milestone"
                    data-active={nearCursor}
                    onClick={() => {
                      const ratio = Math.max(
                        0,
                        Math.min(1, (m.ts - computed.minTs) / computed.tsSpan),
                      );
                      setHoverXRatio(ratio);
                    }}
                  >
                    <span className="cmp-milestone-dot" aria-hidden="true" />
                    <span>{t.comparison.milestones[m.date]}</span>
                  </button>
                );
              })}
            </div>
          ) : null}

          <p className="cmp-disclaimer">{t.comparison.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
