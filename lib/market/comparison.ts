import { connection } from "next/server";
import { getMarketSnapshot } from "./service";

export type ComparisonAssetId = "gold" | "silver" | "platinum" | "sp500" | "bitcoin";

export interface HistoricalPoint {
  date: string; // YYYY-MM-DD
  price: number;
}

export interface ComparisonAssetSeries {
  id: ComparisonAssetId;
  name: string;
  ticker: string;
  color: string;
  unitLabel: string;
  latestDisplayPrice: number | null;
  latestDisplayCurrency: "GBP" | "USD" | "PTS";
  pointsMonthly: HistoricalPoint[];
  pointsWeekly1Y: HistoricalPoint[];
  note: string | null;
}

export interface MarketComparisonPayload {
  status: "available" | "delayed" | "unavailable";
  updatedAt: string | null;
  assets: ComparisonAssetSeries[];
  message: string | null;
}

const YAHOO_BASE = "https://query1.finance.yahoo.com/v8/finance/chart";
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const FAILURE_COOLDOWN_MS = 10 * 60 * 1000;
const TIMEOUT_MS = 4500;

interface YahooChartResponse {
  chart?: {
    result?: Array<{
      meta?: {
        regularMarketPrice?: unknown;
      };
      timestamp?: unknown;
      indicators?: {
        quote?: Array<{
          close?: unknown;
        }>;
      };
    }>;
  };
}

interface ComparisonCacheState {
  lastValid: MarketComparisonPayload | null;
  lastSuccessAtMs: number;
  lastFailureAtMs: number;
  inFlight: Promise<MarketComparisonPayload> | null;
}

declare global {
  var __goldCitizensComparisonCache: ComparisonCacheState | undefined;
}

function getCache(): ComparisonCacheState {
  if (!globalThis.__goldCitizensComparisonCache) {
    globalThis.__goldCitizensComparisonCache = {
      lastValid: null,
      lastSuccessAtMs: 0,
      lastFailureAtMs: 0,
      inFlight: null,
    };
  }
  return globalThis.__goldCitizensComparisonCache;
}

const ASSET_SPECS: ReadonlyArray<{
  id: ComparisonAssetId;
  name: string;
  ticker: string;
  yahooSymbol: string;
  color: string;
  unitLabel: string;
  displayCurrency: "GBP" | "USD" | "PTS";
  note: string | null;
}> = [
  {
    id: "gold",
    name: "Gold",
    ticker: "XAU",
    yahooSymbol: "GC=F",
    color: "#D9A441",
    unitLabel: "GBP / oz",
    displayCurrency: "GBP",
    note: null,
  },
  {
    id: "silver",
    name: "Silver",
    ticker: "XAG",
    yahooSymbol: "SI=F",
    color: "#C8CDD3",
    unitLabel: "GBP / oz",
    displayCurrency: "GBP",
    note: null,
  },
  {
    id: "platinum",
    name: "Platinum",
    ticker: "XPT",
    yahooSymbol: "PL=F",
    color: "#7B93B2",
    unitLabel: "GBP / oz",
    displayCurrency: "GBP",
    note: null,
  },
  {
    id: "sp500",
    name: "S&P 500",
    ticker: "SPX",
    yahooSymbol: "^GSPC",
    color: "#4D8CE8",
    unitLabel: "Index pts",
    displayCurrency: "PTS",
    note: null,
  },
  {
    id: "bitcoin",
    name: "Bitcoin",
    ticker: "BTC",
    yahooSymbol: "BTC-USD",
    color: "#38C172",
    unitLabel: "USD",
    displayCurrency: "USD",
    note: "Bitcoin price history begins Oct 2014",
  },
];

async function fetchYahooSeries(
  symbol: string,
  range: "max" | "1y",
  interval: "1mo" | "1wk",
): Promise<{ points: HistoricalPoint[]; regularPrice: number | null }> {
  const url = `${YAHOO_BASE}/${encodeURIComponent(symbol)}?range=${range}&interval=${interval}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0",
      Accept: "application/json",
    },
    cache: "no-store",
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!res.ok) {
    throw new Error(`Yahoo chart HTTP ${res.status} for ${symbol}`);
  }

  const json = (await res.json()) as YahooChartResponse;
  const result = json.chart?.result?.[0];
  if (!result) {
    throw new Error(`Missing chart result for ${symbol}`);
  }

  const timestamps = Array.isArray(result.timestamp) ? result.timestamp : [];
  const closes = Array.isArray(result.indicators?.quote?.[0]?.close)
    ? result.indicators.quote[0].close
    : [];

  const deduped = new Map<string, HistoricalPoint>();
  for (let i = 0; i < timestamps.length; i++) {
    const ts = timestamps[i];
    const close = closes[i];
    if (typeof ts !== "number" || typeof close !== "number" || !Number.isFinite(close) || close <= 0) {
      continue;
    }
    const iso = new Date(ts * 1000).toISOString().slice(0, 10);
    // For monthly series, normalize to month-start YYYY-MM-01 so asset dates align cleanly
    const normalizedDate = interval === "1mo" ? `${iso.slice(0, 7)}-01` : iso;
    deduped.set(normalizedDate, {
      date: normalizedDate,
      price: Number(close.toFixed(4)),
    });
  }

  const points = [...deduped.values()].sort((a, b) => a.date.localeCompare(b.date));
  const rawMeta = result.meta?.regularMarketPrice;
  const regularPrice =
    typeof rawMeta === "number" && Number.isFinite(rawMeta) && rawMeta > 0
      ? rawMeta
      : points[points.length - 1]?.price ?? null;

  return { points, regularPrice };
}

export async function getAssetComparisonData(): Promise<MarketComparisonPayload> {
  await connection();
  const cache = getCache();
  const now = Date.now();

  const liveMetals = await getMarketSnapshot().catch(() => null);

  const attachLiveSpot = (payload: MarketComparisonPayload): MarketComparisonPayload => ({
    ...payload,
    assets: payload.assets.map((asset) => {
      if (asset.id === "gold" || asset.id === "silver" || asset.id === "platinum") {
        const livePrice = liveMetals?.metals[asset.id]?.price ?? null;
        if (livePrice !== null) {
          return {
            ...asset,
            latestDisplayPrice: livePrice,
            latestDisplayCurrency: "GBP",
            unitLabel: "GBP / oz",
          };
        }
        return {
          ...asset,
          latestDisplayCurrency: "USD",
          unitLabel: "USD / oz",
        };
      }
      return asset;
    }),
  });

  if (cache.lastValid && now - cache.lastSuccessAtMs < CACHE_TTL_MS) {
    return attachLiveSpot(cache.lastValid);
  }

  if (cache.lastValid && now - cache.lastFailureAtMs < FAILURE_COOLDOWN_MS) {
    return attachLiveSpot({ ...cache.lastValid, status: "delayed" });
  }

  if (cache.inFlight) {
    return cache.inFlight;
  }

  cache.inFlight = (async () => {
    try {
      const results = await Promise.all(
        ASSET_SPECS.map(async (spec) => {
          const [monthly, weekly] = await Promise.all([
            fetchYahooSeries(spec.yahooSymbol, "max", "1mo"),
            fetchYahooSeries(spec.yahooSymbol, "1y", "1wk"),
          ]);

          return {
            id: spec.id,
            name: spec.name,
            ticker: spec.ticker,
            color: spec.color,
            unitLabel: spec.unitLabel,
            latestDisplayPrice: monthly.regularPrice,
            latestDisplayCurrency: spec.displayCurrency,
            pointsMonthly: monthly.points,
            pointsWeekly1Y: weekly.points,
            note: spec.note,
          } satisfies ComparisonAssetSeries;
        }),
      );

      const payload: MarketComparisonPayload = {
        status: "available",
        updatedAt: new Date().toISOString(),
        assets: results,
        message: null,
      };

      cache.lastValid = payload;
      cache.lastSuccessAtMs = Date.now();
      cache.lastFailureAtMs = 0;
      return attachLiveSpot(payload);
    } catch (err) {
      cache.lastFailureAtMs = Date.now();
      console.warn(
        "[market] comparison history fetch failed:",
        err instanceof Error ? err.message : "unknown error",
      );
      if (cache.lastValid) {
        return attachLiveSpot({
          ...cache.lastValid,
          status: "delayed",
          message: "Showing last cached historical performance series.",
        });
      }
      return {
        status: "unavailable",
        updatedAt: null,
        assets: [],
        message: "Historical asset comparison data is temporarily unavailable.",
      };
    } finally {
      cache.inFlight = null;
    }
  })();

  return cache.inFlight;
}
