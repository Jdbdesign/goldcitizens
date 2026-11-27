import { connection } from "next/server";
import { getMarketSnapshot } from "./service";

const GOLDPRICE_BASE_URL = "https://api.goldprice.dev/v1";
const HISTORY_CACHE_TTL_MS = 4 * 60 * 60 * 1000;
const FAILURE_COOLDOWN_MS = 10 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 4500;

export interface GoldHistoryPoint {
  date: string;
  priceGbp: number;
  highGbp: number | null;
  lowGbp: number | null;
}

export interface GoldHistoryPayload {
  status: "available" | "delayed" | "unavailable";
  currency: "GBP";
  unit: "toz";
  currentPriceGbp: number | null;
  updatedAt: string | null;
  points: GoldHistoryPoint[];
  message: string | null;
}

interface BarEntry {
  bar_start?: unknown;
  close?: unknown;
  high?: unknown;
  low?: unknown;
}

interface BarsResponse {
  bars?: unknown;
}

interface ConvertResponse {
  rate?: unknown;
  result?: unknown;
}

interface HistoryCacheState {
  lastValid: GoldHistoryPayload | null;
  lastSuccessAtMs: number;
  lastFailureAtMs: number;
  inFlight: Promise<GoldHistoryPayload> | null;
}

declare global {
  var __goldCitizensHistoryCache: HistoryCacheState | undefined;
}

function getHistoryCache(): HistoryCacheState {
  if (!globalThis.__goldCitizensHistoryCache) {
    globalThis.__goldCitizensHistoryCache = {
      lastValid: null,
      lastSuccessAtMs: 0,
      lastFailureAtMs: 0,
      inFlight: null,
    };
  }
  return globalThis.__goldCitizensHistoryCache;
}

function toPositiveNumber(val: unknown): number | null {
  const n = typeof val === "number" ? val : typeof val === "string" ? Number(val) : NaN;
  return Number.isFinite(n) && n > 0 ? n : null;
}

export async function getGoldHistory(): Promise<GoldHistoryPayload> {
  await connection();
  const cache = getHistoryCache();
  const now = Date.now();
  const apiKey = process.env.GOLDPRICE_API_KEY?.trim() || null;

  const currentSnapshot = await getMarketSnapshot().catch(() => null);
  const currentPriceGbp = currentSnapshot?.metals.gold?.price ?? null;
  const currentUpdatedAt = currentSnapshot?.updatedAt ?? null;

  if (!apiKey) {
    return {
      status: "unavailable",
      currency: "GBP",
      unit: "toz",
      currentPriceGbp,
      updatedAt: currentUpdatedAt,
      points: [],
      message: "Historical gold data awaiting API key configuration.",
    };
  }

  if (cache.lastValid && now - cache.lastSuccessAtMs < HISTORY_CACHE_TTL_MS) {
    return {
      ...cache.lastValid,
      currentPriceGbp: currentPriceGbp ?? cache.lastValid.currentPriceGbp,
      updatedAt: currentUpdatedAt ?? cache.lastValid.updatedAt,
    };
  }

  if (cache.lastValid && now - cache.lastFailureAtMs < FAILURE_COOLDOWN_MS) {
    return {
      ...cache.lastValid,
      status: "delayed",
      currentPriceGbp: currentPriceGbp ?? cache.lastValid.currentPriceGbp,
      updatedAt: currentUpdatedAt ?? cache.lastValid.updatedAt,
    };
  }

  if (cache.inFlight) {
    return cache.inFlight;
  }

  cache.inFlight = (async () => {
    try {
      const toDate = new Date(now).toISOString().slice(0, 10);
      // Free tier allows up to 30 days inclusive; use 29 days prior to stay inside window.
      const fromDate = new Date(now - 29 * 86_400_000).toISOString().slice(0, 10);
      const headers = {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      };

      const [barsRes, fxRes] = await Promise.all([
        fetch(
          `${GOLDPRICE_BASE_URL}/bars?symbol=XAU-USD-SPOT&interval=1d&from=${fromDate}&to=${toDate}`,
          { headers, cache: "no-store", signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS) },
        ),
        fetch(`${GOLDPRICE_BASE_URL}/convert?from=USD&to=GBP&amount=1`, {
          headers,
          cache: "no-store",
          signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
        }),
      ]);

      if (!barsRes.ok) {
        throw new Error(`goldprice.dev bars HTTP ${barsRes.status}`);
      }

      const barsJson = (await barsRes.json()) as BarsResponse;
      if (!barsJson || !Array.isArray(barsJson.bars)) {
        throw new Error("Unexpected bars payload");
      }

      let usdToGbp: number | null = null;
      if (fxRes.ok) {
        const fxJson = (await fxRes.json()) as ConvertResponse;
        usdToGbp = toPositiveNumber(fxJson.rate ?? fxJson.result);
      }

      const parsedBars = (barsJson.bars as BarEntry[])
        .map((bar) => {
          const date = typeof bar.bar_start === "string" ? bar.bar_start.slice(0, 10) : null;
          const closeUsd = toPositiveNumber(bar.close);
          if (!date || closeUsd === null) return null;
          return {
            date,
            closeUsd,
            highUsd: toPositiveNumber(bar.high),
            lowUsd: toPositiveNumber(bar.low),
          };
        })
        .filter((b): b is NonNullable<typeof b> => b !== null)
        .sort((a, b) => a.date.localeCompare(b.date));

      if (parsedBars.length === 0) {
        throw new Error("No gold daily bars returned");
      }

      // Derive FX from current GBP/USD if convert call failed
      if (usdToGbp === null && currentPriceGbp !== null) {
        const lastUsd = parsedBars[parsedBars.length - 1].closeUsd;
        usdToGbp = currentPriceGbp / lastUsd;
      }

      if (usdToGbp === null) {
        throw new Error("Unable to resolve GBP FX rate");
      }

      const fx = usdToGbp;
      const points: GoldHistoryPoint[] = parsedBars.map((bar) => ({
        date: bar.date,
        priceGbp: Number((bar.closeUsd * fx).toFixed(2)),
        highGbp: bar.highUsd !== null ? Number((bar.highUsd * fx).toFixed(2)) : null,
        lowGbp: bar.lowUsd !== null ? Number((bar.lowUsd * fx).toFixed(2)) : null,
      }));

      // Append today's spot price if newer than the latest daily settled bar
      if (currentPriceGbp !== null && currentUpdatedAt) {
        const today = currentUpdatedAt.slice(0, 10);
        const lastDate = points[points.length - 1]?.date;
        if (lastDate && today > lastDate) {
          points.push({
            date: today,
            priceGbp: Number(currentPriceGbp.toFixed(2)),
            highGbp: null,
            lowGbp: null,
          });
        }
      }

      const payload: GoldHistoryPayload = {
        status: "available",
        currency: "GBP",
        unit: "toz",
        currentPriceGbp: currentPriceGbp ?? points[points.length - 1].priceGbp,
        updatedAt: currentUpdatedAt ?? new Date(now).toISOString(),
        points,
        message: null,
      };

      cache.lastValid = payload;
      cache.lastSuccessAtMs = Date.now();
      cache.lastFailureAtMs = 0;
      return payload;
    } catch (err) {
      cache.lastFailureAtMs = Date.now();
      console.warn(
        "[market] gold history fetch failed:",
        err instanceof Error ? err.message : "unknown error",
      );
      if (cache.lastValid) {
        return {
          ...cache.lastValid,
          status: "delayed",
          currentPriceGbp: currentPriceGbp ?? cache.lastValid.currentPriceGbp,
          updatedAt: currentUpdatedAt ?? cache.lastValid.updatedAt,
          message: "Showing last cached historical gold series.",
        };
      }
      return {
        status: "unavailable",
        currency: "GBP",
        unit: "toz",
        currentPriceGbp,
        updatedAt: currentUpdatedAt,
        points: [],
        message: "Historical gold chart is temporarily unavailable.",
      };
    } finally {
      cache.inFlight = null;
    }
  })();

  return cache.inFlight;
}
