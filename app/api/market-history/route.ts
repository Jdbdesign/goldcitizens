import { NextResponse } from "next/server";
import { getGoldHistory } from "@/lib/market/history";

export async function GET() {
  const history = await getGoldHistory();

  return NextResponse.json(history, {
    status: 200,
    headers: {
      "Cache-Control":
        history.status === "unavailable"
          ? "no-store"
          : "public, max-age=600, s-maxage=14400, stale-while-revalidate=86400",
    },
  });
}
