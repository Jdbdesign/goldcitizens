"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

type SentimentZone = "STRONG SELL" | "SELL" | "NEUTRAL" | "BUY" | "STRONG BUY";

// Angles in degrees relative to straight up (0° = NEUTRAL, -74° = STRONG SELL, +74° = STRONG BUY)
const WAYPOINTS: ReadonlyArray<{ angle: number; holdMs: number; moveMs: number }> = [
  { angle: 42, holdMs: 900, moveMs: 3200 },   // -> BUY
  { angle: 2, holdMs: 700, moveMs: 3000 },    // -> NEUTRAL
  { angle: -38, holdMs: 900, moveMs: 3200 },  // -> SELL
  { angle: 68, holdMs: 950, moveMs: 3600 },   // -> STRONG BUY
  { angle: 36, holdMs: 750, moveMs: 2600 },   // -> BUY
  { angle: -66, holdMs: 950, moveMs: 3600 },  // -> STRONG SELL
  { angle: 0, holdMs: 800, moveMs: 3200 },    // -> NEUTRAL
];

const ARC_START = -82;
const ARC_END = 82;
const CX = 180;
const CY = 192;
const R = 100;

function degToRad(deg: number): number {
  return ((deg - 90) * Math.PI) / 180;
}

function polarToXY(deg: number, radius: number): [number, number] {
  const rad = degToRad(deg);
  return [CX + radius * Math.cos(rad), CY + radius * Math.sin(rad)];
}

function describeArc(startDeg: number, endDeg: number, radius: number): string {
  const [sx, sy] = polarToXY(startDeg, radius);
  const [ex, ey] = polarToXY(endDeg, radius);
  const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  const sweep = endDeg >= startDeg ? 1 : 0;
  return `M ${sx.toFixed(2)} ${sy.toFixed(2)} A ${radius} ${radius} 0 ${largeArc} ${sweep} ${ex.toFixed(2)} ${ey.toFixed(2)}`;
}

function getZoneForAngle(angle: number): SentimentZone {
  if (angle < -54) return "STRONG SELL";
  if (angle < -18) return "SELL";
  if (angle <= 18) return "NEUTRAL";
  if (angle <= 54) return "BUY";
  return "STRONG BUY";
}

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

const TICKS = Array.from({ length: 17 }, (_, i) => {
  const deg = -80 + i * 10;
  const major = i % 4 === 0;
  const [x1, y1] = polarToXY(deg, R + (major ? 10 : 7));
  const [x2, y2] = polarToXY(deg, R + 2);
  return { deg, major, x1, y1, x2, y2 };
});

export default function MarketGauge() {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLDivElement>(null);
  const needleRef = useRef<SVGGElement>(null);
  const activeArcRef = useRef<SVGPathElement>(null);
  const angleRef = useRef<number>(40);
  const [zone, setZone] = useState<SentimentZone>("BUY");

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const applyAngle = (angle: number) => {
      angleRef.current = angle;
      if (needleRef.current) {
        needleRef.current.setAttribute("transform", `rotate(${angle.toFixed(2)} ${CX} ${CY})`);
      }
      if (activeArcRef.current) {
        const clamped = Math.max(ARC_START + 2, Math.min(ARC_END, angle));
        activeArcRef.current.setAttribute("d", describeArc(ARC_START, clamped, R));
      }
      const nextZone = getZoneForAngle(angle);
      setZone((prev) => (prev === nextZone ? prev : nextZone));
    };

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      applyAngle(40);
      return;
    }

    let inView = true;
    let pageVisible = document.visibilityState === "visible";
    let rafId: number | null = null;
    let lastTs = 0;

    let wpIndex = 0;
    let fromAngle = 0;
    let phase: "move" | "hold" = "move";
    let phaseElapsed = 0;

    applyAngle(fromAngle);

    const tick = (ts: number) => {
      if (!inView || !pageVisible) {
        rafId = null;
        return;
      }
      if (!lastTs) lastTs = ts;
      const dt = Math.min(ts - lastTs, 64);
      lastTs = ts;

      const target = WAYPOINTS[wpIndex];
      phaseElapsed += dt;

      if (phase === "move") {
        const timeProgress = Math.min(1, phaseElapsed / target.moveMs);
        const eased = easeInOutCubic(timeProgress);
        const current = fromAngle + (target.angle - fromAngle) * eased;
        applyAngle(current);
        if (timeProgress >= 1) {
          phase = "hold";
          phaseElapsed = 0;
        }
      } else {
        if (phaseElapsed >= target.holdMs) {
          fromAngle = target.angle;
          wpIndex = (wpIndex + 1) % WAYPOINTS.length;
          phase = "move";
          phaseElapsed = 0;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const syncLoop = () => {
      if (inView && pageVisible) {
        if (rafId === null) {
          lastTs = 0;
          rafId = window.requestAnimationFrame(tick);
        }
      } else if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        syncLoop();
      },
      { threshold: 0.1 },
    );
    io.observe(el);

    const onVis = () => {
      pageVisible = document.visibilityState === "visible";
      syncLoop();
    };
    document.addEventListener("visibilitychange", onVis);

    syncLoop();

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const trackPath = describeArc(ARC_START, ARC_END, R);
  const initialActivePath = describeArc(ARC_START, 40, R);
  const localizedZone = t.whyChoose.gauge.zones[zone];
  const { arcLabels } = t.whyChoose.gauge;

  return (
    <div ref={rootRef} className="why-gauge-card">
      <div className="why-gauge-head">
        <span className="why-gauge-title">{t.whyChoose.gauge.title}</span>
      </div>

      <div className="why-gauge-visual">
        <svg
          className="why-gauge-svg"
          viewBox="0 0 360 218"
          role="img"
          aria-label={`${t.whyChoose.gauge.ariaPrefix} ${localizedZone}`}
        >
          <defs>
            <linearGradient id="gcGaugeTrack" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgb(20 16 12 / 0.22)" />
              <stop offset="50%" stopColor="rgb(20 16 12 / 0.34)" />
              <stop offset="100%" stopColor="rgb(20 16 12 / 0.48)" />
            </linearGradient>
          </defs>

          {/* Subtle graduated ticks */}
          {TICKS.map((tickItem) => (
            <line
              key={tickItem.deg}
              x1={tickItem.x1}
              y1={tickItem.y1}
              x2={tickItem.x2}
              y2={tickItem.y2}
              stroke={tickItem.major ? "rgb(20 16 12 / 0.58)" : "rgb(20 16 12 / 0.24)"}
              strokeWidth={tickItem.major ? "1.6" : "1"}
              strokeLinecap="round"
            />
          ))}

          {/* Base semicircular track */}
          <path
            d={trackPath}
            fill="none"
            stroke="url(#gcGaugeTrack)"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* Active dark progress sweep up to needle */}
          <path
            ref={activeArcRef}
            d={initialActivePath}
            fill="none"
            stroke="#15110E"
            strokeWidth="12"
            strokeLinecap="round"
          />

          {/* 5 zone labels matching reference geometry */}
          <text x="12" y="182" className="why-gauge-label" textAnchor="start">
            <tspan x="12" dy="0">{arcLabels.strongSellLine1}</tspan>
            <tspan x="12" dy="12">{arcLabels.strongSellLine2}</tspan>
          </text>
          <text x="58" y="108" className="why-gauge-label" textAnchor="middle">
            {arcLabels.sell}
          </text>
          <text x={CX} y="64" className="why-gauge-label" textAnchor="middle">
            {arcLabels.neutral}
          </text>
          <text x="302" y="108" className="why-gauge-label" textAnchor="middle">
            {arcLabels.buy}
          </text>
          <text x="348" y="182" className="why-gauge-label" textAnchor="end">
            <tspan x="348" dy="0">{arcLabels.strongBuyLine1}</tspan>
            <tspan x="348" dy="12">{arcLabels.strongBuyLine2}</tspan>
          </text>

          {/* Animated needle */}
          <g ref={needleRef} transform={`rotate(40 ${CX} ${CY})`}>
            <polygon
              points={`${CX - 3.2},${CY} ${CX + 3.2},${CY} ${CX + 0.9},${CY - 98} ${CX - 0.9},${CY - 98}`}
              fill="#14110E"
            />
          </g>

          {/* Center pivot cap */}
          <circle cx={CX} cy={CY} r="13" fill="#14110E" />
          <circle cx={CX} cy={CY} r="5.5" fill="#E4B548" stroke="#14110E" strokeWidth="1.5" />
        </svg>

        <div className="why-gauge-pill" aria-live="off">
          <span className="why-gauge-pill-dot" aria-hidden="true" />
          <span>{localizedZone}</span>
        </div>
      </div>
    </div>
  );
}
