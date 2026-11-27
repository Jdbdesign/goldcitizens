import {
  MARKET_CACHE_TTL_SECONDS,
  MARKET_REFRESH_INTERVAL_MS,
} from "./constants";
import { GoldpriceProvider } from "./providers/goldprice";
import type {
  MarketDataProvider,
  MarketSnapshot,
  MetalInstrumentId,
  MetalQuote,
  MetalSymbol,
  RawMetalQuote,
  TrendDirection,
} from "./types";

export { MARKET_CACHE_TTL_SECONDS, MARKET_REFRESH_INTERVAL_MS };
const FAILURE_RETRY_COOLDOWN_MS = 5 * 60 * 1000;
// Only mark status as LIVE when provider timestamp is genuinely near-real-time (<= 5 min).
const LIVE_FRESHNESS_MAX_AGE_MS = 5 * 60 * 1000;

const INSTRUMENTS: ReadonlyArray<{
  id: MetalInstrumentId;
  symbol: MetalSymbol;
  label: string;
}> = [
  { id: "gold", symbol: "XAU", label: "Gold" },
  { id: "silver", symbol: "XAG", label: "Silver" },
  { id: "platinum", symbol: "XPT", label: "Platinum" },
];

interface MarketCacheState {
  lastValidSnapshot: MarketSnapshot | null;
  lastSuccessAtMs: number;
  lastFailureAtMs: number;
  inFlight: Promise<MarketSnapshot> | null;
}

declare global {
  var __goldCitizensMarketCache: MarketCacheState | undefined;
}

function getCacheState(): MarketCacheState {
  if (!globalThis.__goldCitizensMarketCache) {
    globalThis.__goldCitizensMarketCache = {
      lastValidSnapshot: null,
      lastSuccessAtMs: 0,
      lastFailureAtMs: 0,
      inFlight: null,
    };
  }
  return globalThis.__goldCitizensMarketCache;
}

function getActiveProvider(): MarketDataProvider {
  return new GoldpriceProvider();
}

function deriveDirection(changePercent24h: number | null, change24h: number | null): TrendDirection {
  const delta = changePercent24h ?? change24h;
  if (delta === null || Math.abs(delta) < 0.005) return "flat";
  return delta > 0 ? "up" : "down";
}

function normalizeQuote(
  id: MetalInstrumentId,
  label: string,
  raw: RawMetalQuote | undefined,
): MetalQuote | null {
  if (!raw) return null;
  return {
    ...raw,
    id,
    label,
    currency: "GBP",
    unit: "toz",
    direction: deriveDirection(raw.changePercent24h, raw.change24h),
  };
}

function createUnavailableSnapshot(
  provider: MarketDataProvider,
  message: string,
): MarketSnapshot {
  return {
    status: "unavailable",
    provider: provider.name,
    attribution: provider.attribution,
    currency: "GBP",
    unit: "toz",
    updatedAt: null,
    nextRefreshAt: null,
    cacheTtlSeconds: MARKET_CACHE_TTL_SECONDS,
    message,
    metals: {
      gold: null,
      silver: null,
      platinum: null,
    },
  };
}

function markSnapshotDelayed(snapshot: MarketSnapshot, message: string): MarketSnapshot {
  return {
    ...snapshot,
    status: "delayed",
    message,
  };
}

function isTimestampLive(updatedAt: string | null, nowMs: number): boolean {
  if (!updatedAt) return false;
  const parsed = Date.parse(updatedAt);
  if (!Number.isFinite(parsed)) return false;
  return nowMs - parsed <= LIVE_FRESHNESS_MAX_AGE_MS;
}

export async function getMarketSnapshot(): Promise<MarketSnapshot> {
  const provider = getActiveProvider();
  const cache = getCacheState();
  const now = Date.now();

  if (!provider.isConfigured()) {
    if (cache.lastValidSnapshot) {
      return markSnapshotDelayed(
        cache.lastValidSnapshot,
        "Market feed delayed — API key unavailable.",
      );
    }
    return createUnavailableSnapshot(
      provider,
      "Live market feed awaiting server API key configuration.",
    );
  }

  if (
    cache.lastValidSnapshot &&
    now - cache.lastSuccessAtMs < MARKET_REFRESH_INTERVAL_MS
  ) {
    const live =
      cache.lastValidSnapshot.status === "live" &&
      isTimestampLive(cache.lastValidSnapshot.updatedAt, now);
    if (live) {
      return cache.lastValidSnapshot;
    }
    return markSnapshotDelayed(
      cache.lastValidSnapshot,
      cache.lastValidSnapshot.message ??
        "Delayed spot prices (goldprice.dev Free tier, cached every 30 min).",
    );
  }

  if (
    cache.lastValidSnapshot &&
    now - cache.lastFailureAtMs < FAILURE_RETRY_COOLDOWN_MS
  ) {
    return markSnapshotDelayed(
      cache.lastValidSnapshot,
      "Market feed temporarily delayed; displaying last cached prices.",
    );
  }

  if (cache.inFlight) {
    return cache.inFlight;
  }

  cache.inFlight = (async () => {
    try {
      const symbols = INSTRUMENTS.map((item) => item.symbol);
      const result = await provider.fetchSpotPrices(symbols, "GBP", "toz");
      const fetchedNow = Date.now();

      const metals: Record<MetalInstrumentId, MetalQuote | null> = {
        gold: normalizeQuote("gold", "Gold", result.quotes.XAU),
        silver: normalizeQuote("silver", "Silver", result.quotes.XAG),
        platinum: normalizeQuote("platinum", "Platinum", result.quotes.XPT),
      };

      const validQuotes = Object.values(metals).filter((q): q is MetalQuote => q !== null);
      const hasAnyStale = validQuotes.some((q) => q.stale);
      const updatedAt = validQuotes[0]?.timestamp ?? result.fetchedAt;
      const live = !hasAnyStale && isTimestampLive(updatedAt, fetchedNow);

      const snapshot: MarketSnapshot = {
        status: live ? "live" : "delayed",
        provider: provider.name,
        attribution: provider.attribution,
        currency: "GBP",
        unit: "toz",
        updatedAt,
        nextRefreshAt: new Date(fetchedNow + MARKET_REFRESH_INTERVAL_MS).toISOString(),
        cacheTtlSeconds: MARKET_CACHE_TTL_SECONDS,
        message: live
          ? null
          : "Spot prices delayed ~15 min (goldprice.dev Free tier); refreshed every 30 min.",
        metals,
      };

      cache.lastValidSnapshot = snapshot;
      cache.lastSuccessAtMs = fetchedNow;
      cache.lastFailureAtMs = 0;
      return snapshot;
    } catch (err) {
      cache.lastFailureAtMs = Date.now();
      console.warn(
        "[market] goldprice.dev fetch failed:",
        err instanceof Error ? err.message : "unknown error",
      );
      if (cache.lastValidSnapshot) {
        return markSnapshotDelayed(
          cache.lastValidSnapshot,
          "Market feed temporarily unavailable; showing last cached prices.",
        );
      }
      return createUnavailableSnapshot(
        provider,
        "Live market feed is temporarily unavailable.",
      );
    } finally {
      cache.inFlight = null;
    }
  })();

  return cache.inFlight;
}
