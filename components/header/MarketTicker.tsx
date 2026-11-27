"use client";

import { useEffect, useRef, useState } from "react";
import { MARKET_REFRESH_INTERVAL_MS } from "@/lib/market/constants";
import type {
  MarketSnapshot,
  MetalInstrumentId,
  MetalQuote,
  TrendDirection,
} from "@/lib/market/types";

const INSTRUMENT_META: ReadonlyArray<{
  id: MetalInstrumentId;
  label: string;
  dotClass: string;
}> = [
  { id: "gold", label: "Gold", dotClass: "ticker-dot-gold" },
  { id: "silver", label: "Silver", dotClass: "ticker-dot-silver" },
  { id: "platinum", label: "Platinum", dotClass: "ticker-dot-platinum" },
];

const GBP_FORMATTER = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function formatGbpPrice(price: number): string {
  return GBP_FORMATTER.format(price);
}

function formatChangePercent(value: number | null): string {
  if (value === null || !Number.isFinite(value)) return "—";
  const sign = value > 0 ? "+" : "";
  return `${sign}${value.toFixed(2)}%`;
}

/** Deterministic UTC timestamp string so SSR and client hydration always match. */
function formatUtcTime(iso: string | null): string | null {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  const hh = String(date.getUTCHours()).padStart(2, "0");
  const mm = String(date.getUTCMinutes()).padStart(2, "0");
  return `${hh}:${mm} UTC`;
}

function TrendIndicator({ direction }: { direction: TrendDirection | null }) {
  if (!direction) {
    return (
      <span className="ticker-trend ticker-trend-unavailable" aria-hidden="true">
        —
      </span>
    );
  }

  if (direction === "up") {
    return (
      <svg
        className="ticker-trend ticker-trend-up"
        viewBox="0 0 18 12"
        width="18"
        height="12"
        fill="none"
        aria-label="24-hour trend up"
      >
        <path
          d="M1.5 9.5L6.2 5.4L9.6 7.4L15.8 2.2"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.4 2H16V5.6"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (direction === "down") {
    return (
      <svg
        className="ticker-trend ticker-trend-down"
        viewBox="0 0 18 12"
        width="18"
        height="12"
        fill="none"
        aria-label="24-hour trend down"
      >
        <path
          d="M1.5 2.5L6.2 6.6L9.6 4.6L15.8 9.8"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M12.4 10H16V6.4"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      className="ticker-trend ticker-trend-flat"
      viewBox="0 0 18 12"
      width="18"
      height="12"
      fill="none"
      aria-label="24-hour trend flat"
    >
      <path
        d="M2 6H16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function getChangeToneClass(quote: MetalQuote | null): string {
  if (!quote || quote.changePercent24h === null) return "ticker-change-flat";
  if (quote.changePercent24h > 0.005) return "ticker-change-up";
  if (quote.changePercent24h < -0.005) return "ticker-change-down";
  return "ticker-change-flat";
}

export default function MarketTicker({
  initialSnapshot,
}: {
  initialSnapshot: MarketSnapshot | null;
}) {
  const [snapshot, setSnapshot] = useState<MarketSnapshot | null>(initialSnapshot);
  const [loading, setLoading] = useState<boolean>(initialSnapshot === null);
  const [pulseKey, setPulseKey] = useState<number>(0);
  const snapshotRef = useRef<MarketSnapshot | null>(initialSnapshot);

  useEffect(() => {
    snapshotRef.current = snapshot;
  }, [snapshot]);

  useEffect(() => {
    let active = true;
    let controller: AbortController | null = null;

    const refresh = async (silentIfUnchanged = true) => {
      if (document.visibilityState !== "visible") return;
      controller?.abort();
      controller = new AbortController();

      setLoading((prev) => (snapshotRef.current ? prev : true));

      try {
        const res = await fetch("/api/market-prices", {
          method: "GET",
          signal: controller.signal,
        });
        if (!res.ok) return;
        const next = (await res.json()) as MarketSnapshot;
        if (!active) return;

        const prevUpdated = snapshotRef.current?.updatedAt ?? null;
        const prevStatus = snapshotRef.current?.status ?? null;
        if (!silentIfUnchanged || next.updatedAt !== prevUpdated || next.status !== prevStatus) {
          setSnapshot(next);
          if (prevUpdated !== null && next.updatedAt !== prevUpdated) {
            setPulseKey((k) => k + 1);
          }
        }
      } catch {
        // Keep last valid snapshot on transient client fetch errors.
      } finally {
        if (active) setLoading(false);
      }
    };

    if (snapshotRef.current === null) {
      void refresh(false);
    }

    const retryTimer =
      snapshotRef.current?.status === "unavailable"
        ? window.setTimeout(() => {
            if (snapshotRef.current?.status === "unavailable") {
              void refresh(false);
            }
          }, 6000)
        : null;

    const timer = window.setInterval(() => {
      void refresh(true);
    }, MARKET_REFRESH_INTERVAL_MS);

    const onVisibility = () => {
      if (document.visibilityState !== "visible") return;
      const nextAt = snapshotRef.current?.nextRefreshAt;
      if (!nextAt || Date.now() >= Date.parse(nextAt)) {
        void refresh(true);
      }
    };

    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      active = false;
      controller?.abort();
      if (retryTimer !== null) window.clearTimeout(retryTimer);
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  const status = snapshot?.status ?? "unavailable";
  const updatedTime = formatUtcTime(snapshot?.updatedAt ?? null);
  const hasMarketData = status === "live" || status === "delayed";
  const badgeTone = hasMarketData ? "live" : "unavailable";

  const statusLabel = hasMarketData ? "LIVE" : "UNAVAILABLE";

  const statusTitle = hasMarketData
    ? updatedTime
      ? `GBP spot prices per troy ounce (updated ${updatedTime})`
      : "GBP spot prices per troy ounce"
    : snapshot?.message ?? "Live market feed unavailable";

  return (
    <div
      className="ticker-bar"
      role="region"
      aria-label="Precious metals market ticker"
      data-loading={loading}
      data-status={badgeTone}
    >
      <div className="ticker-inner">
        <div className="ticker-track">
          <div className="ticker-list" key={pulseKey}>
            {INSTRUMENT_META.map((item) => {
              const quote = snapshot?.metals[item.id] ?? null;
              const toneClass = getChangeToneClass(quote);

              return (
                <div key={item.id} className="ticker-item">
                  <span className={`ticker-dot ${item.dotClass}`} aria-hidden="true" />
                  <span className="ticker-name">{item.label}</span>
                  {quote ? (
                    <>
                      <span className="ticker-price" title={`${item.label} GBP per troy ounce`}>
                        {formatGbpPrice(quote.price)}
                        <span className="ticker-unit">/oz</span>
                      </span>
                      <span className={`ticker-change ${toneClass}`}>
                        {formatChangePercent(quote.changePercent24h)}
                      </span>
                      <TrendIndicator direction={quote.direction} />
                    </>
                  ) : (
                    <>
                      <span className="ticker-price ticker-price-empty" aria-label={`${item.label} price unavailable`}>
                        —
                      </span>
                      <span className="ticker-change ticker-change-flat">—</span>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="ticker-meta">
          {updatedTime && snapshot?.updatedAt ? (
            <time
              className="ticker-updated"
              dateTime={snapshot.updatedAt}
              title={`Last updated ${snapshot.updatedAt}`}
            >
              {updatedTime}
            </time>
          ) : (
            <span className="ticker-updated ticker-updated-empty" title={statusTitle}>
              GBP / oz
            </span>
          )}

          <span className={`ticker-status ticker-status-${badgeTone}`} title={statusTitle}>
            <span className="ticker-status-dot" aria-hidden="true" />
            <span>{statusLabel}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
