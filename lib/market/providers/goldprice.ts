import type {
  MarketDataProvider,
  MarketProviderResult,
  MetalSymbol,
  RawMetalQuote,
} from "../types";

const GOLDPRICE_BASE_URL = "https://api.goldprice.dev/v1";
const REQUEST_TIMEOUT_MS = 12000;

interface GoldpriceSpotRow {
  symbol?: unknown;
  quote_currency?: unknown;
  unit?: unknown;
  contract_type?: unknown;
  price?: unknown;
  open_price?: unknown;
  high_price?: unknown;
  low_price?: unknown;
  prev_close_price?: unknown;
  ch?: unknown;
  chp?: unknown;
  is_stale?: unknown;
  computed_at?: unknown;
}

interface GoldpricePricesResponse {
  symbols?: unknown;
}

interface GoldpriceConvertResponse {
  from?: unknown;
  to?: unknown;
  rate?: unknown;
  result?: unknown;
  timestamp?: unknown;
}

function parsePositiveDecimal(value: unknown): number | null {
  if (typeof value === "number") {
    return Number.isFinite(value) && value > 0 ? value : null;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  }
  return null;
}

function parseSignedDecimal(value: unknown): number | null {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : null;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

export class GoldpriceProvider implements MarketDataProvider {
  readonly id = "goldprice-dev";
  readonly name = "goldprice.dev";
  readonly attribution = {
    name: "goldprice.dev",
    url: "https://goldprice.dev",
  };

  private getApiKey(): string | null {
    const key = process.env.GOLDPRICE_API_KEY?.trim();
    return key ? key : null;
  }

  isConfigured(): boolean {
    return this.getApiKey() !== null;
  }

  private async fetchJson<T>(pathWithQuery: string, apiKey: string): Promise<T> {
    const res = await fetch(`${GOLDPRICE_BASE_URL}${pathWithQuery}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        Accept: "application/json",
      },
      cache: "no-store",
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });

    if (!res.ok) {
      throw new Error(`goldprice.dev responded with HTTP ${res.status}`);
    }

    return (await res.json()) as T;
  }

  private async fetchGbpConversionRate(
    metal: "XAG" | "XPT",
    apiKey: string,
  ): Promise<number | null> {
    try {
      const payload = await this.fetchJson<GoldpriceConvertResponse>(
        `/convert?from=${metal}&to=GBP&amount=1&unit=oz`,
        apiKey,
      );
      return parsePositiveDecimal(payload.rate ?? payload.result);
    } catch {
      return null;
    }
  }

  async fetchSpotPrices(
    symbols: readonly MetalSymbol[],
    currency: "GBP",
    unit: "toz",
  ): Promise<MarketProviderResult> {
    void currency;
    void unit;

    const apiKey = this.getApiKey();
    if (!apiKey) {
      throw new Error("GOLDPRICE_API_KEY is not configured.");
    }

    const needsXag = symbols.includes("XAG");
    const needsXpt = symbols.includes("XPT");

    const [pricesPayload, xagGbpRate, xptGbpRate] = await Promise.all([
      this.fetchJson<GoldpricePricesResponse>("/prices?include=stats", apiKey),
      needsXag ? this.fetchGbpConversionRate("XAG", apiKey) : Promise.resolve(null),
      needsXpt ? this.fetchGbpConversionRate("XPT", apiKey) : Promise.resolve(null),
    ]);

    if (!pricesPayload || !Array.isArray(pricesPayload.symbols)) {
      throw new Error("goldprice.dev returned an unexpected prices payload.");
    }

    const rows = pricesPayload.symbols as GoldpriceSpotRow[];
    const findSpot = (sym: MetalSymbol, quoteCurrency: "GBP" | "USD") =>
      rows.find(
        (row) =>
          row.symbol === sym &&
          row.quote_currency === quoteCurrency &&
          row.contract_type === "spot",
      );

    const xauGbpRow = findSpot("XAU", "GBP");
    const xauUsdRow = findSpot("XAU", "USD");
    const xauGbpPrice = parsePositiveDecimal(xauGbpRow?.price);
    const xauUsdPrice = parsePositiveDecimal(xauUsdRow?.price);
    const impliedUsdToGbp =
      xauGbpPrice !== null && xauUsdPrice !== null ? xauGbpPrice / xauUsdPrice : null;

    const fallbackTimestamp = new Date().toISOString();
    const quotes: Partial<Record<MetalSymbol, RawMetalQuote>> = {};

    const buildDelta = (
      row: GoldpriceSpotRow,
      usdPrice: number | null,
      gbpPrice: number,
    ): { change24h: number | null; changePercent24h: number | null } => {
      const apiChp = parseSignedDecimal(row.chp);
      const apiCh = parseSignedDecimal(row.ch);
      if (apiChp !== null) {
        const scaledCh =
          row.quote_currency === "GBP"
            ? apiCh
            : apiCh !== null && usdPrice
              ? apiCh * (gbpPrice / usdPrice)
              : null;
        return { change24h: scaledCh, changePercent24h: apiChp };
      }

      // Some feeds (such as XPT) return open_price without ch/chp; compute real UTC-day move.
      const openPrice = parsePositiveDecimal(row.open_price);
      if (openPrice !== null && usdPrice !== null) {
        const pct = ((usdPrice - openPrice) / openPrice) * 100;
        const ch = (usdPrice - openPrice) * (gbpPrice / usdPrice);
        return { change24h: ch, changePercent24h: pct };
      }

      return { change24h: null, changePercent24h: null };
    };

    if (symbols.includes("XAU") && xauGbpRow && xauGbpPrice !== null) {
      const { change24h, changePercent24h } = buildDelta(
        xauGbpRow,
        xauGbpPrice,
        xauGbpPrice,
      );
      quotes.XAU = {
        symbol: "XAU",
        price: xauGbpPrice,
        change24h,
        changePercent24h,
        high24h: parsePositiveDecimal(xauGbpRow.high_price),
        low24h: parsePositiveDecimal(xauGbpRow.low_price),
        timestamp:
          typeof xauGbpRow.computed_at === "string" && xauGbpRow.computed_at
            ? xauGbpRow.computed_at
            : fallbackTimestamp,
        stale: xauGbpRow.is_stale === true,
      };
    }

    const addUsdConvertedMetal = (
      sym: "XAG" | "XPT",
      convertedGbpRate: number | null,
    ) => {
      const row = findSpot(sym, "USD");
      if (!row) return;
      const usdPrice = parsePositiveDecimal(row.price);
      const gbpPrice =
        convertedGbpRate ??
        (usdPrice !== null && impliedUsdToGbp !== null
          ? usdPrice * impliedUsdToGbp
          : null);
      if (gbpPrice === null) return;

      const fxScale = usdPrice !== null ? gbpPrice / usdPrice : null;
      const rawHigh = parsePositiveDecimal(row.high_price);
      const rawLow = parsePositiveDecimal(row.low_price);
      const { change24h, changePercent24h } = buildDelta(row, usdPrice, gbpPrice);

      quotes[sym] = {
        symbol: sym,
        price: gbpPrice,
        change24h,
        changePercent24h,
        high24h: rawHigh !== null && fxScale !== null ? rawHigh * fxScale : null,
        low24h: rawLow !== null && fxScale !== null ? rawLow * fxScale : null,
        timestamp:
          typeof row.computed_at === "string" && row.computed_at
            ? row.computed_at
            : fallbackTimestamp,
        stale: row.is_stale === true,
      };
    };

    if (needsXag) addUsdConvertedMetal("XAG", xagGbpRate);
    if (needsXpt) addUsdConvertedMetal("XPT", xptGbpRate);

    if (Object.keys(quotes).length === 0) {
      throw new Error("goldprice.dev returned no valid GBP metal quotes.");
    }

    const fetchedAt =
      quotes.XAU?.timestamp ??
      quotes.XAG?.timestamp ??
      quotes.XPT?.timestamp ??
      fallbackTimestamp;

    return {
      quotes,
      fetchedAt,
    };
  }
}
