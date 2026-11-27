import { connection } from "next/server";
import { getMarketSnapshot } from "@/lib/market/service";
import MarketTicker from "./MarketTicker";

export default async function HeaderTickerServer() {
  await connection();
  const snapshot = await getMarketSnapshot();
  return <MarketTicker initialSnapshot={snapshot} />;
}
