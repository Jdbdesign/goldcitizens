import type { GoldHistoryPayload } from "@/lib/market/history";
import GoldChart from "./GoldChart";
import MarketGauge from "./MarketGauge";

interface FeatureCard {
  id: string;
  slot: "left-top" | "left-bottom" | "right-top" | "right-bottom";
  title: string;
  description: string;
  icon: "clock" | "shield-check" | "trending-up" | "portfolio";
}

const FEATURES: ReadonlyArray<FeatureCard> = [
  {
    id: "market-intelligence",
    slot: "left-top",
    title: "Stay Ahead of the Market",
    description:
      "Follow gold, silver and platinum prices with regularly updated market insights and transparent pricing.",
    icon: "clock",
  },
  {
    id: "physical-ownership",
    slot: "left-bottom",
    title: "Your Metals. Your Ownership.",
    description:
      "Own physical precious metals with secure storage arrangements and transparent ownership records.",
    icon: "shield-check",
  },
  {
    id: "protect-wealth",
    slot: "right-top",
    title: "Value Beyond Currency",
    description:
      "Explore physical precious metals as a way to diversify your holdings and preserve long-term purchasing power.",
    icon: "trending-up",
  },
  {
    id: "portfolio-management",
    slot: "right-bottom",
    title: "Everything in One Place",
    description:
      "Monitor your holdings, track your investment value and manage your precious metals portfolio from one platform.",
    icon: "portfolio",
  },
];

function FeatureIcon({ icon }: { icon: FeatureCard["icon"] }) {
  switch (icon) {
    case "clock":
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M10 6v4.2l2.8 1.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "shield-check":
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
          <path
            d="M10 2.5l6 2.5v4.6c0 3.9-2.5 6.9-6 8-3.5-1.1-6-4.1-6-8V5l6-2.5z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M7.3 10.1l1.9 1.9 3.6-3.7"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "trending-up":
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
          <path
            d="M2.5 14l5.1-5.1 3.2 3.2L17.5 5.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13 5.5h4.5V10"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "portfolio":
      return (
        <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
          <rect x="2.5" y="4.5" width="15" height="11.5" rx="2" stroke="currentColor" strokeWidth="1.4" />
          <path d="M2.5 8.5h15" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="14" cy="12" r="1.1" fill="currentColor" />
        </svg>
      );
  }
}

export default function WhyChooseUs({
  initialHistory,
}: {
  initialHistory: GoldHistoryPayload | null;
}) {
  const leftCards = FEATURES.filter((f) => f.slot.startsWith("left"));
  const rightCards = FEATURES.filter((f) => f.slot.startsWith("right"));

  const renderCard = (card: FeatureCard) => (
    <article key={card.id} className="why-feature-card">
      <div className="why-feature-head">
        <h3 className="why-feature-title">{card.title}</h3>
        <span className="why-feature-icon" aria-hidden="true">
          <FeatureIcon icon={card.icon} />
        </span>
      </div>
      <p className="why-feature-desc">{card.description}</p>
    </article>
  );

  return (
    <section
      id="why-gold-citizens"
      className="why-section"
      aria-labelledby="why-gold-citizens-heading"
    >
      <div className="why-inner">
        <header className="why-header">
          <span className="why-eyebrow">WHY GOLD CITIZENS</span>
          <h2 id="why-gold-citizens-heading" className="why-heading">
            A Smarter Way to Own Precious Metals.
          </h2>
          <p className="why-subtitle">
            More than precious metals. A smarter, more transparent way to buy, manage and grow
            your physical metal holdings.
          </p>
        </header>

        <div className="why-frame">
          <div className="why-frame-glow" aria-hidden="true" />

          <div className="why-bento">
            <div className="why-col-left">{leftCards.map(renderCard)}</div>

            <div className="why-col-center">
              <MarketGauge />
              <GoldChart initialHistory={initialHistory} />
            </div>

            <div className="why-col-right">{rightCards.map(renderCard)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
