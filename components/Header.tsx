import { Suspense } from "react";
import HeaderNav from "./header/HeaderNav";
import HeaderTickerServer from "./header/HeaderTickerServer";
import MarketTicker from "./header/MarketTicker";

export default function Header() {
  return (
    <header className="site-header">
      <Suspense fallback={<MarketTicker initialSnapshot={null} />}>
        <HeaderTickerServer />
      </Suspense>
      <HeaderNav />
    </header>
  );
}
