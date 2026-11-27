/**
 * goldprice.dev Free tier allows 5,000 requests/month and 10 requests/minute.
 * One refresh fetches /v1/prices?include=stats plus XAG->GBP and XPT->GBP
 * conversions (3 requests). A 30-minute cache uses at most ~4,320 requests/month
 * even with continuous traffic, staying safely inside the monthly quota.
 */
export const MARKET_REFRESH_INTERVAL_MS = 30 * 60 * 1000;
export const MARKET_CACHE_TTL_SECONDS = MARKET_REFRESH_INTERVAL_MS / 1000;
