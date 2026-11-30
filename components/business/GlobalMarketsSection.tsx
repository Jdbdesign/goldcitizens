import Image from "next/image";
import { ScrollRevealBox } from "@/components/ScrollRevealObserver";

interface MarketLocation {
  id: string;
  label: string;
}

const BUSINESS_MARKETS: ReadonlyArray<MarketLocation> = [
  { id: "uae", label: "UAE" },
  { id: "canada", label: "Canada" },
  { id: "nigeria", label: "Nigeria" },
  { id: "uk", label: "UK" },
  { id: "usa", label: "USA" },
];

function LocationPinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 21s-6-5.2-6-10.4a6 6 0 1 1 12 0C18 15.8 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="12"
        cy="10.5"
        r="2.25"
        stroke="currentColor"
        strokeWidth="1.9"
      />
    </svg>
  );
}

export default function GlobalMarketsSection() {
  return (
    <section
      id="global-markets"
      className="global-markets"
      aria-labelledby="global-markets-heading"
    >
      <div className="global-markets-media" aria-hidden="true">
        <Image
          src="/images/business-global-network.png"
          alt="Illuminated golden globe showing international business routes across the Americas, Europe, Africa, Asia, and the Middle East"
          fill
          sizes="(max-width: 639px) 220vw, (max-width: 1023px) 170vw, 100vw"
          quality={95}
          className="global-markets-img"
        />
      </div>

      <div className="global-markets-inner">
        <div className="global-markets-copy">
          <ScrollRevealBox>
            <p className="global-markets-eyebrow">
              A GLOBAL PARTNER FOR GROWTH
            </p>
            <h2 id="global-markets-heading" className="global-markets-heading">
              Operate Across Markets
              <br />
              with Confidence
            </h2>
            <p className="global-markets-desc">
              Access precious metals and multi-currency capabilities across key
              business markets worldwide.
            </p>
            <ul
              className="global-markets-pins"
              aria-label="Key business markets"
            >
              {BUSINESS_MARKETS.map((market) => (
                <li key={market.id} className="global-markets-pin">
                  <span className="global-markets-pin-icon">
                    <LocationPinIcon />
                  </span>
                  <span className="global-markets-pin-label">
                    {market.label}
                  </span>
                </li>
              ))}
            </ul>
          </ScrollRevealBox>
        </div>
      </div>
    </section>
  );
}
