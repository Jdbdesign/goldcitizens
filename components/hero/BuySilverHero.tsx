"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ACCOUNT_REGISTRATION_HREFS } from "@/lib/navigation";
import buySilverBullionImg from "@/public/images/buy-silver-hero-bullion.png";

function CtaArrow() {
  return (
    <svg
      className="btn-arrow silver-hero-arrow"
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

export default function BuySilverHero() {
  const { t } = useLanguage();
  const hero = t.buySilver.hero;

  return (
    <section
      className="silver-hero"
      aria-labelledby="buy-silver-hero-heading"
    >
      <div className="silver-hero-media" aria-hidden="true">
        <Image
          src={buySilverBullionImg}
          alt=""
          fill
          preload
          sizes="100vw"
          className="silver-hero-bg"
        />
      </div>

      <div className="silver-hero-inner">
        <div className="silver-hero-copy">
          <p className="silver-hero-eyebrow">{hero.eyebrow}</p>
          <h1 id="buy-silver-hero-heading" className="silver-hero-heading">
            {hero.heading}
          </h1>
          <p className="silver-hero-desc">{hero.description}</p>

          <div
            className="silver-hero-actions"
            role="group"
            aria-label={hero.actionsAria}
          >
            <Link
              href={ACCOUNT_REGISTRATION_HREFS.personal}
              prefetch={false}
              className="btn btn-sm silver-hero-cta-primary"
            >
              <span className="btn-label">{hero.primaryCta}</span>
              <CtaArrow />
            </Link>

            <Link
              href="/business"
              prefetch={false}
              className="btn btn-sm treasury-cta-secondary silver-hero-cta-secondary"
            >
              <span className="btn-label">{hero.secondaryCta}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
