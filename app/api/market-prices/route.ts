import { connection } from "next/server";
import { NextResponse } from "next/server";
import { getMarketSnapshot, MARKET_CACHE_TTL_SECONDS } from "@/lib/market/service";

export async function GET() {
  await connection();
  const snapshot = await getMarketSnapshot();

  const cacheControl =
    snapshot.status === "unavailable"
      ? "no-store"
      : `public, max-age=300, s-maxage=${MARKET_CACHE_TTL_SECONDS}, stale-while-revalidate=3600`;

  return NextResponse.json(snapshot, {
    status: 200,
    headers: {
      "Cache-Control": cacheControl,
    },
  });
}
