"use client";

import type { ReactNode } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Translations } from "@/lib/i18n/types";

type AdvantageCardId = keyof Translations["strategicAdvantage"]["cards"];

interface AdvantageCardConfig {
  id: AdvantageCardId;
  icon: ReactNode;
}

function BullionBarsIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
      {/* Top bar */}
      <path d="M9.6 5.5h4.8l1 3.6H8.6l1-3.6Z" />
      {/* Middle two bars */}
      <path d="M6.4 10.2h4.7l.9 3.6H5.5l.9-3.6Zm6.5 0h4.7l.9 3.6h-6.5l.9-3.6Z" />
      {/* Bottom three bars */}
      <path d="M3.2 14.9h4.6l.8 3.6H2.4l.8-3.6Zm6.5 0h4.6l.8 3.6H8.9l.8-3.6Zm6.5 0h4.6l.8 3.6h-6.2l.8-3.6Z" />
    </svg>
  );
}

function ExchangeArrowsIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path
        d="M5 8.5h13.5m0 0-3.2-3.2m3.2 3.2-3.2 3.2M19 15.5H5.5m0 0 3.2-3.2m-3.2 3.2 3.2 3.2"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
      <path
        d="M12 3.2 4.8 6.1v5.6c0 4.5 3.1 8.4 7.2 9.5 4.1-1.1 7.2-5 7.2-9.5V6.1L12 3.2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="m9.2 12.1 2 2 3.8-4"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BoltIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
      <path d="M13.6 2.8 5.8 13.1h5.1l-1.4 8.1 8.7-10.8h-5.2l.6-7.6Z" />
    </svg>
  );
}

const ADVANTAGE_CARDS: ReadonlyArray<AdvantageCardConfig> = [
  { id: "diversify-protect", icon: <BullionBarsIcon /> },
  { id: "convert-flexibility", icon: <ExchangeArrowsIcon /> },
  { id: "secure-transparent", icon: <ShieldCheckIcon /> },
  { id: "global-business-access", icon: <BoltIcon /> },
];

export default function StrategicAdvantageSection() {
  const { t } = useLanguage();

  return (
    <section
      id="strategic-advantage"
      className="advantage-section"
      aria-labelledby="strategic-advantage-heading"
    >
      <div className="advantage-inner">
        <header className="advantage-header">
          <p className="advantage-eyebrow">{t.strategicAdvantage.eyebrow}</p>
          <h2 id="strategic-advantage-heading" className="advantage-heading">
            {t.strategicAdvantage.heading}
          </h2>
        </header>

        <div className="advantage-grid">
          {ADVANTAGE_CARDS.map((card) => {
            const copy = t.strategicAdvantage.cards[card.id];
            return (
              <article key={card.id} className="advantage-card">
                <div className="advantage-icon-ring" aria-hidden="true">
                  {card.icon}
                </div>
                <h3 className="advantage-card-title">{copy.title}</h3>
                <p className="advantage-card-desc">{copy.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
