"use client";

import Image from "next/image";
import { ScrollRevealBox } from "@/components/ScrollRevealObserver";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Translations } from "@/lib/i18n/types";

type MarketId = keyof Translations["globalMarkets"]["markets"];

const BUSINESS_MARKETS: ReadonlyArray<MarketId> = [
  "uae",
  "canada",
  "nigeria",
  "uk",
  "usa",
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
  const { t } = useLanguage();

  return (
    <section
      id="global-markets"
      className="global-markets"
      aria-labelledby="global-markets-heading"
    >
      <div className="global-markets-media" aria-hidden="true">
        <Image
          src="/images/business-global-network.png"
          alt={t.globalMarkets.imgAlt}
          fill
          sizes="(max-width: 639px) 220vw, (max-width: 1023px) 170vw, 100vw"
          quality={95}
          className="global-markets-img"
        />
      </div>

      <div className="global-markets-inner">
        <div className="global-markets-copy">
          <ScrollRevealBox>
            <p className="global-markets-eyebrow">{t.globalMarkets.eyebrow}</p>
            <h2 id="global-markets-heading" className="global-markets-heading">
              {t.globalMarkets.headingLine1}
              <br />
              {t.globalMarkets.headingLine2}
            </h2>
            <p className="global-markets-desc">{t.globalMarkets.description}</p>
            <ul
              className="global-markets-pins"
              aria-label={t.globalMarkets.pinsAria}
            >
              {BUSINESS_MARKETS.map((id) => (
                <li key={id} className="global-markets-pin">
                  <span className="global-markets-pin-icon">
                    <LocationPinIcon />
                  </span>
                  <span className="global-markets-pin-label">
                    {t.globalMarkets.markets[id]}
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
