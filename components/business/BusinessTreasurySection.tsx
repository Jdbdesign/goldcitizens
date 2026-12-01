"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import bullionImg from "@/public/images/business-treasury-bullion.png";

/**
 * Future route destinations for Business onboarding and specialist contact.
 * Kept null until dedicated routes exist so buttons never route to 404s.
 */
const BUSINESS_ACCOUNT_HREF: string | null = null;
const TALK_TO_EXPERT_HREF: string | null = null;

function CtaArrow() {
  return (
    <svg
      className="btn-arrow treasury-arrow"
      viewBox="0 0 18 12"
      width="16"
      height="11"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 6H16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M11.5 1.5L16 6L11.5 10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function BusinessTreasurySection() {
  const { t } = useLanguage();

  return (
    <section
      id="business-treasury"
      className="treasury-section"
      aria-labelledby="business-treasury-heading"
    >
      <div className="treasury-media" aria-hidden="true">
        <Image
          src={bullionImg}
          alt=""
          fill
          sizes="100vw"
          quality={95}
          className="treasury-bg-img"
        />
      </div>

      <div className="treasury-inner">
        <div className="treasury-copy">
          <p className="treasury-eyebrow">{t.businessTreasury.eyebrow}</p>
          <h2 id="business-treasury-heading" className="treasury-heading">
            {t.businessTreasury.headingLine1}
            <br />
            {t.businessTreasury.headingLine2}
            <br />
            {t.businessTreasury.headingLine3}
          </h2>
          <p className="treasury-desc">{t.businessTreasury.description}</p>

          <div className="treasury-actions">
            {BUSINESS_ACCOUNT_HREF ? (
              <Link href={BUSINESS_ACCOUNT_HREF} className="btn btn-sm treasury-cta-primary">
                <span className="btn-label">{t.businessTreasury.primaryCta}</span>
                <CtaArrow />
              </Link>
            ) : (
              <button
                type="button"
                className="btn btn-sm treasury-cta-primary treasury-cta-unconfigured"
                aria-disabled="true"
                title={t.businessTreasury.primarySoonTitle}
              >
                <span className="btn-label">{t.businessTreasury.primaryCta}</span>
                <CtaArrow />
              </button>
            )}

            {TALK_TO_EXPERT_HREF ? (
              <Link href={TALK_TO_EXPERT_HREF} className="btn btn-sm treasury-cta-secondary">
                <span className="btn-label">{t.businessTreasury.secondaryCta}</span>
              </Link>
            ) : (
              <button
                type="button"
                className="btn btn-sm treasury-cta-secondary treasury-cta-unconfigured"
                aria-disabled="true"
                title={t.businessTreasury.secondarySoonTitle}
              >
                <span className="btn-label">{t.businessTreasury.secondaryCta}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
