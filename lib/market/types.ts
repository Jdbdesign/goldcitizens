export type MetalSymbol = "XAU" | "XAG" | "XPT";
export type MetalInstrumentId = "gold" | "silver" | "platinum";
export type TrendDirection = "up" | "down" | "flat";
export type MarketFeedStatus = "live" | "delayed" | "unavailable";

export interface RawMetalQuote {
  symbol: MetalSymbol;
  price: number;
  change24h: number | null;
  changePercent24h: number | null;
  high24h: number | null;
  low24h: number | null;
  timestamp: string;
  stale: boolean;
}

export interface MetalQuote extends RawMetalQuote {
  id: MetalInstrumentId;
  label: string;
  currency: "GBP";
  unit: "toz";
  direction: TrendDirection;
}

export interface MarketAttribution {
  name: string;
  url: string;
}

export interface MarketSnapshot {
  status: MarketFeedStatus;
  provider: string;
  attribution: MarketAttribution;
  currency: "GBP";
  unit: "toz";
  updatedAt: string | null;
  nextRefreshAt: string | null;
  cacheTtlSeconds: number;
  message: string | null;
  metals: Record<MetalInstrumentId, MetalQuote | null>;
}

export interface MarketProviderResult {
  quotes: Partial<Record<MetalSymbol, RawMetalQuote>>;
  fetchedAt: string;
}

export interface MarketDataProvider {
  readonly id: string;
  readonly name: string;
  readonly attribution: MarketAttribution;
  isConfigured(): boolean;
  fetchSpotPrices(
    symbols: readonly MetalSymbol[],
    currency: "GBP",
    unit: "toz",
  ): Promise<MarketProviderResult>;
}
