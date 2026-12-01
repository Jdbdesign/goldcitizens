"use client";

import Image from "next/image";
import Link from "next/link";
import { ScrollRevealBox } from "@/components/ScrollRevealObserver";
import { useLanguage } from "@/lib/i18n/LanguageContext";

/**
 * Future route destinations for Business onboarding and demo requests.
 * Kept null until dedicated routes exist so CTAs never route to 404s.
 */
const BUSINESS_ACCOUNT_HREF: string | null = null;
const REQUEST_DEMO_HREF: string | null = null;

function CtaArrow() {
  return (
    <svg
      className="btn-arrow value-banner-arrow"
      viewBox="0 0 18 12"
      width="16"
      height="11"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 6H16"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M11.5 1.5L16 6L11.5 10.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ValueBannerSection() {
  const { t } = useLanguage();

  return (
    <section
      id="business-value-banner"
      className="value-banner"
      aria-labelledby="business-value-banner-heading"
    >
      <div className="value-banner-media" aria-hidden="true">
        <Image
          src="/images/business-value-banner.png"
          alt={t.valueBanner.bgAlt}
          fill
          sizes="(max-width: 639px) 165vw, (max-width: 1023px) 140vw, 100vw"
          quality={95}
          className="value-banner-bg"
        />
      </div>

      <div className="value-banner-inner">
        <div className="value-banner-copy">
          <ScrollRevealBox>
            <h2
              id="business-value-banner-heading"
              className="value-banner-heading"
            >
              {t.valueBanner.headingLine1}
              <br />
              {t.valueBanner.headingLine2}
            </h2>
            <p className="value-banner-desc">{t.valueBanner.description}</p>

            <div className="value-banner-actions">
              {BUSINESS_ACCOUNT_HREF ? (
                <Link
                  href={BUSINESS_ACCOUNT_HREF}
                  className="btn btn-sm value-banner-cta-primary"
                >
                  <span className="btn-label">{t.valueBanner.primaryCta}</span>
                  <CtaArrow />
                </Link>
              ) : (
                <button
                  type="button"
                  className="btn btn-sm value-banner-cta-primary"
                  aria-disabled="true"
                  title={t.valueBanner.primarySoonTitle}
                >
                  <span className="btn-label">{t.valueBanner.primaryCta}</span>
                  <CtaArrow />
                </button>
              )}

              {REQUEST_DEMO_HREF ? (
                <Link
                  href={REQUEST_DEMO_HREF}
                  className="btn btn-sm value-banner-cta-secondary"
                >
                  <span className="btn-label">{t.valueBanner.secondaryCta}</span>
                </Link>
              ) : (
                <button
                  type="button"
                  className="btn btn-sm value-banner-cta-secondary"
                  aria-disabled="true"
                  title={t.valueBanner.secondarySoonTitle}
                >
                  <span className="btn-label">{t.valueBanner.secondaryCta}</span>
                </button>
              )}
            </div>
          </ScrollRevealBox>
        </div>
      </div>
    </section>
  );
}
