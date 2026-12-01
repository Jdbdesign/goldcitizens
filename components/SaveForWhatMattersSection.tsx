"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ScrollRevealBox } from "@/components/ScrollRevealObserver";
import { formatLocalizedNumber } from "@/lib/i18n/config";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Translations } from "@/lib/i18n/types";
import { AUTH_NAV_ITEMS } from "@/lib/navigation";
import phoneMockupImg from "@/public/images/save-gold-goals-mockup.png";

type GoalId = keyof Translations["saveMatters"]["goals"];

interface SavingsGoalConfig {
  id: GoalId;
  percent: number;
  icon: ReactNode;
}

function HomeGoalIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M3.5 10.8 12 3.8l8.5 7M5.5 9.4V19a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V9.4"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10 20v-5.2a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V20"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function EducationGoalIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M6.2 11.4v4.7c0 1.4 2.6 2.8 5.8 2.8s5.8-1.4 5.8-2.8v-4.7M20.5 10v5.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RetirementGoalIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M12 4v1.5M4.2 12.5a7.8 7.8 0 0 1 15.6 0H4.2Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 12.5V18a2 2 0 0 1-4 0"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function FutureGoalIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M6.5 4.8h11l3 4.8L12 19.8 3.5 9.6l3-4.8Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 9.6h17M8.5 4.8 12 19.8 15.5 4.8"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CtaArrow() {
  return (
    <svg
      className="btn-arrow save-cta-arrow"
      viewBox="0 0 18 12"
      width="16"
      height="11"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 6H16"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M11.5 1.5L16 6L11.5 10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const SAVINGS_GOALS: ReadonlyArray<SavingsGoalConfig> = [
  { id: "home", percent: 72, icon: <HomeGoalIcon /> },
  { id: "education", percent: 54, icon: <EducationGoalIcon /> },
  { id: "retirement", percent: 38, icon: <RetirementGoalIcon /> },
  { id: "future", percent: 61, icon: <FutureGoalIcon /> },
];

export default function SaveForWhatMattersSection() {
  const { language, t } = useLanguage();

  return (
    <section
      id="save-for-what-matters"
      className="save-section"
      aria-labelledby="save-matters-heading"
    >
      <div className="save-inner">
        <div className="save-intro">
          <ScrollRevealBox>
            <p className="save-eyebrow">{t.saveMatters.eyebrow}</p>
            <h2 id="save-matters-heading" className="save-heading">
              {t.saveMatters.headingLine1}
              <br />
              {t.saveMatters.headingLine2}
            </h2>
            <p className="save-desc">{t.saveMatters.description}</p>
            <Link
              href={AUTH_NAV_ITEMS.openAccount.href}
              prefetch={AUTH_NAV_ITEMS.openAccount.implemented ? undefined : false}
              className="btn btn-sm save-cta"
            >
              <span className="btn-label">{t.saveMatters.cta}</span>
              <CtaArrow />
            </Link>
          </ScrollRevealBox>
        </div>

        <div className="save-divider" aria-hidden="true" />

        <ul className="save-goals" aria-label={t.saveMatters.goalsAria}>
          {SAVINGS_GOALS.map((goal) => {
            const title = t.saveMatters.goals[goal.id];
            return (
              <li key={goal.id} className="save-goal-card">
                <span className="save-goal-icon" aria-hidden="true">
                  {goal.icon}
                </span>
                <span className="save-goal-title">{title}</span>
                <span
                  className="save-goal-track"
                  role="progressbar"
                  aria-label={title}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={goal.percent}
                >
                  <span
                    className="save-goal-fill"
                    style={{ width: `${goal.percent}%` }}
                  />
                </span>
                <span className="save-goal-pct">
                  {formatLocalizedNumber(goal.percent, language.intlLocale, 0)}%
                </span>
              </li>
            );
          })}
        </ul>

        <div className="save-phone-wrap">
          <div className="save-phone">
            <Image
              src={phoneMockupImg}
              alt={t.saveMatters.phoneAlt}
              fill
              sizes="(max-width: 639px) 390vw, (max-width: 1023px) 240vw, 140vw"
              quality={95}
              className="save-phone-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
