import { NextResponse } from "next/server";
import { getAssetComparisonData } from "@/lib/market/comparison";

export async function GET() {
  const payload = await getAssetComparisonData();

  return NextResponse.json(payload, {
    status: 200,
    headers: {
      "Cache-Control":
        payload.status === "unavailable"
          ? "no-store"
          : "public, max-age=900, s-maxage=21600, stale-while-revalidate=86400",
    },
  });
}
