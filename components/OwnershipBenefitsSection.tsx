"use client";

import type { ReactNode } from "react";
import { ScrollRevealBox } from "@/components/ScrollRevealObserver";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Translations } from "@/lib/i18n/types";

type BenefitId = keyof Translations["ownership"]["benefits"];

interface OwnershipBenefitConfig {
  id: BenefitId;
  icon: ReactNode;
}

function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 36 36" width="38" height="38" fill="none" aria-hidden="true">
      <path
        d="M18 4.2 6.8 8.7v8.2c0 6.8 4.7 12.6 11.2 14.4 6.5-1.8 11.2-7.6 11.2-14.4V8.7L18 4.2Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="m13.2 17.6 3.3 3.3 6.5-6.6"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GrowthBarsIcon() {
  return (
    <svg viewBox="0 0 36 36" width="38" height="38" fill="none" aria-hidden="true">
      <rect
        x="5.5"
        y="14"
        width="6.2"
        height="16.5"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="2.05"
      />
      <rect
        x="14.9"
        y="6.2"
        width="6.2"
        height="24.3"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="2.05"
      />
      <rect
        x="24.3"
        y="10.8"
        width="6.2"
        height="19.7"
        rx="1.2"
        stroke="currentColor"
        strokeWidth="2.05"
      />
      <path
        d="M16.6 6.2a1.4 1.4 0 1 1 2.8 0"
        stroke="currentColor"
        strokeWidth="2.05"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StackedLayersIcon() {
  return (
    <svg viewBox="0 0 36 36" width="38" height="38" fill="none" aria-hidden="true">
      <path
        d="m18 5.2 11.5 6.4L18 18 6.5 11.6 18 5.2Z"
        stroke="currentColor"
        strokeWidth="2.05"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 18 18 24.4 29.5 18"
        stroke="currentColor"
        strokeWidth="2.05"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 24.4 18 30.8l11.5-6.4"
        stroke="currentColor"
        strokeWidth="2.05"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg viewBox="0 0 36 36" width="38" height="38" fill="none" aria-hidden="true">
      <circle
        cx="18"
        cy="18"
        r="12.5"
        stroke="currentColor"
        strokeWidth="2.05"
      />
      <ellipse
        cx="18"
        cy="18"
        rx="5.8"
        ry="12.5"
        stroke="currentColor"
        strokeWidth="1.95"
      />
      <path
        d="M5.5 18h25M8.1 11.6a20.5 20.5 0 0 0 19.8 0M8.1 24.4a20.5 20.5 0 0 1 19.8 0"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}

const OWNERSHIP_BENEFITS: ReadonlyArray<OwnershipBenefitConfig> = [
  { id: "preserve-wealth", icon: <ShieldCheckIcon /> },
  { id: "long-term-value", icon: <GrowthBarsIcon /> },
  { id: "save-with-purpose", icon: <StackedLayersIcon /> },
  { id: "global-flexibility", icon: <GlobeIcon /> },
];

export default function OwnershipBenefitsSection() {
  const { t } = useLanguage();

  return (
    <section
      id="more-than-ownership"
      className="ownership-section"
      aria-labelledby="ownership-heading"
    >
      <div className="ownership-card">
        <ScrollRevealBox>
          <div className="ownership-grid">
            <div className="ownership-intro">
              <p className="ownership-eyebrow">{t.ownership.eyebrow}</p>
              <h2 id="ownership-heading" className="ownership-heading">
                {t.ownership.headingLine1}
                <br />
                {t.ownership.headingLine2}
              </h2>
              <p className="ownership-desc">{t.ownership.description}</p>
            </div>

            <ul
              className="ownership-benefits"
              aria-label={t.ownership.benefitsAria}
            >
              {OWNERSHIP_BENEFITS.map((item) => {
                const copy = t.ownership.benefits[item.id];
                return (
                  <li key={item.id} className="ownership-benefit">
                    <span className="ownership-icon" aria-hidden="true">
                      {item.icon}
                    </span>
                    <h3 className="ownership-benefit-title">{copy.title}</h3>
                    <p className="ownership-benefit-desc">{copy.description}</p>
                  </li>
                );
              })}
            </ul>
          </div>
        </ScrollRevealBox>
      </div>
    </section>
  );
}
