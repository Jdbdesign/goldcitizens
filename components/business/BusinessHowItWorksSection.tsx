"use client";

import type { ReactNode } from "react";
import { ScrollRevealBox } from "@/components/ScrollRevealObserver";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Translations } from "@/lib/i18n/types";

type BusinessStepId = keyof Translations["businessHow"]["steps"];

interface BusinessStepConfig {
  id: BusinessStepId;
  icon: ReactNode;
}

function CreateAccountIcon() {
  return (
    <svg viewBox="0 0 28 28" width="28" height="28" fill="none" aria-hidden="true">
      <circle cx="11.5" cy="9.2" r="4" fill="currentColor" />
      <path
        d="M4.2 21.8c0-3.7 3.2-6.2 7.3-6.2 4.1 0 7.3 2.5 7.3 6.2H4.2Z"
        fill="currentColor"
      />
      <path
        d="M21.2 9.8v5.6M18.4 12.6H24"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BullionBarsIcon() {
  return (
    <svg viewBox="0 0 28 28" width="28" height="28" fill="currentColor" aria-hidden="true">
      {/* Top bullion bar */}
      <path d="M10.4 7.2h7.2l1.2 5.4H9.2l1.2-5.4Z" />
      {/* Bottom two bullion bars */}
      <path d="M5.4 14.4h7.4l1.2 5.8H4.2l1.2-5.8Zm9.8 0h7.4l1.2 5.8h-9.8l1.2-5.8Z" />
    </svg>
  );
}

function GrowthChartIcon() {
  return (
    <svg viewBox="0 0 28 28" width="28" height="28" fill="none" aria-hidden="true">
      <path
        d="M6.2 6.8v14.8H21"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="9.2" y="15.8" width="2.5" height="4.2" rx="0.4" fill="currentColor" />
      <rect x="13.2" y="13.4" width="2.5" height="6.6" rx="0.4" fill="currentColor" />
      <rect x="17.2" y="11" width="2.5" height="9" rx="0.4" fill="currentColor" />
      <path
        d="m8.8 14.2 4-3.6 2.8 1.6 4.9-4.9m0 0h-3.6m3.6 0v3.6"
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function StepConnectorArrow() {
  return (
    <div className="biz-how-connector" aria-hidden="true">
      <svg
        className="biz-how-arrow-horiz"
        viewBox="0 0 24 14"
        width="24"
        height="14"
        fill="none"
      >
        <path
          d="M1.5 7h20.2m0 0-5.2-5.2M21.7 7l-5.2 5.2"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        className="biz-how-arrow-vert"
        viewBox="0 0 14 24"
        width="14"
        height="24"
        fill="none"
      >
        <path
          d="M7 1.5v20.2m0 0-5.2-5.2M7 21.7l5.2-5.2"
          stroke="currentColor"
          strokeWidth="1.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

const BUSINESS_HOW_STEPS: ReadonlyArray<BusinessStepConfig> = [
  { id: "open-account", icon: <CreateAccountIcon /> },
  { id: "fund-buy", icon: <BullionBarsIcon /> },
  { id: "manage-deploy", icon: <GrowthChartIcon /> },
];

export default function BusinessHowItWorksSection() {
  const { t } = useLanguage();

  return (
    <section
      id="business-how-it-works"
      className="biz-how"
      aria-labelledby="business-how-heading"
    >
      <div className="biz-how-inner">
        <div className="biz-how-intro">
          <ScrollRevealBox>
            <p className="biz-how-eyebrow">{t.businessHow.eyebrow}</p>
            <h2 id="business-how-heading" className="biz-how-heading">
              {t.businessHow.headingLine1}
              <br />
              {t.businessHow.headingLine2}
            </h2>
            <p className="biz-how-desc">{t.businessHow.description}</p>
          </ScrollRevealBox>
        </div>

        <div className="biz-how-divider" aria-hidden="true" />

        <div className="biz-how-steps" role="list">
          {BUSINESS_HOW_STEPS.map((step, index) => {
            const copy = t.businessHow.steps[step.id];
            return (
              <div key={step.id} className="biz-how-step-slot" role="listitem">
                <article className="biz-how-step">
                  <div className="biz-how-icon-ring" aria-hidden="true">
                    {step.icon}
                  </div>
                  <h3 className="biz-how-step-title">{copy.title}</h3>
                  <p className="biz-how-step-desc">{copy.description}</p>
                </article>
                {index < BUSINESS_HOW_STEPS.length - 1 ? (
                  <StepConnectorArrow />
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
