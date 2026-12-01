"use client";

import Image, { type StaticImageData } from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Translations } from "@/lib/i18n/types";
import whyBuyBullionImg from "@/public/images/why-buy-bullion.png";
import whyBuyEasyImg from "@/public/images/why-buy-easy.png";
import whyBuyPurityImg from "@/public/images/why-buy-purity.png";
import whyBuyVaultImg from "@/public/images/why-buy-vault.png";

type InvestCardId = keyof Translations["whyInvest"]["cards"];

interface InvestCardConfig {
  id: InvestCardId;
  image: StaticImageData;
  href: string;
}

const INVEST_CARDS: ReadonlyArray<InvestCardConfig> = [
  { id: "easy-to-own", image: whyBuyEasyImg, href: "#why-gold-citizens" },
  { id: "genuine-physical-bullion", image: whyBuyBullionImg, href: "#explore-precious-metals" },
  { id: "securely-stored", image: whyBuyVaultImg, href: "#why-gold-citizens" },
  { id: "certified-purity-quality", image: whyBuyPurityImg, href: "#market-comparison" },
];

function ArrowIcon() {
  return (
    <svg
      className="invest-arrow"
      viewBox="0 0 16 12"
      width="15"
      height="11"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 6h13M9.5 1.5L14 6l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WhyInvestSection() {
  const { t } = useLanguage();

  return (
    <section
      id="why-invest"
      className="invest-section"
      aria-labelledby="why-invest-heading"
    >
      <div className="invest-inner">
        <header className="invest-header">
          <h2 id="why-invest-heading" className="invest-heading">
            {t.whyInvest.heading}
          </h2>
          <p className="invest-subtitle">{t.whyInvest.subtitle}</p>
        </header>

        <div className="invest-grid">
          {INVEST_CARDS.map((card) => {
            const copy = t.whyInvest.cards[card.id];
            return (
              <a
                key={card.id}
                href={card.href}
                className="invest-card"
                aria-label={`${copy.title} — ${t.whyInvest.cta}`}
              >
                <div className="invest-media">
                  <Image
                    src={card.image}
                    alt={copy.alt}
                    placeholder="blur"
                    sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"
                    className="invest-img"
                  />
                  <div className="invest-media-overlay" aria-hidden="true" />
                </div>

                <div className="invest-body">
                  <h3 className="invest-title">{copy.title}</h3>
                  <p className="invest-desc">{copy.description}</p>
                  <span className="invest-action">
                    <span className="invest-action-text">{t.whyInvest.cta}</span>
                    <ArrowIcon />
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
