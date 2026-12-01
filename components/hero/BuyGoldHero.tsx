"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ACCOUNT_REGISTRATION_HREFS } from "@/lib/navigation";
import buyGoldBullionImg from "@/public/images/buy-gold-hero-bullion.png";

function CtaArrow() {
  return (
    <svg
      className="btn-arrow gold-hero-arrow"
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

export default function BuyGoldHero() {
  const { t } = useLanguage();
  const hero = t.buyGold.hero;

  return (
    <section
      className="gold-hero"
      aria-labelledby="buy-gold-hero-heading"
    >
      <div className="gold-hero-media" aria-hidden="true">
        <Image
          src={buyGoldBullionImg}
          alt=""
          fill
          preload
          sizes="100vw"
          className="gold-hero-bg"
        />
      </div>

      <div className="gold-hero-inner">
        <div className="gold-hero-copy">
          <p className="gold-hero-eyebrow">{hero.eyebrow}</p>
          <h1 id="buy-gold-hero-heading" className="gold-hero-heading">
            {hero.heading}
          </h1>
          <p className="gold-hero-desc">
            {hero.description}
          </p>

          <div className="gold-hero-actions">
            <Link
              href={ACCOUNT_REGISTRATION_HREFS.personal}
              prefetch={false}
              className="btn btn-sm gold-hero-cta-primary"
            >
              <span className="btn-label">{hero.primaryCta}</span>
              <CtaArrow />
            </Link>

            <Link
              href="/business"
              prefetch={false}
              className="btn btn-sm treasury-cta-secondary gold-hero-cta-secondary"
            >
              <span className="btn-label">{hero.secondaryCta}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
