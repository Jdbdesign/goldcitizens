"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { AUTH_NAV_ITEMS } from "@/lib/navigation";
import canyonFrameBgImg from "@/public/images/about-final-cta-bg.png";

function CtaArrow() {
  return (
    <svg
      className="btn-arrow about-cta-arrow"
      viewBox="0 0 18 12"
      width="16"
      height="11"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 6H15.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M11 1.5L15.5 6L11 10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AboutFinalCtaSection() {
  const { t } = useLanguage();
  const copy = t.about.finalCta;

  return (
    <section
      id="about-final-cta"
      className="about-cta-section"
      aria-labelledby="about-final-cta-heading"
    >
      <div className="about-cta-media" aria-hidden="true">
        <Image
          src={canyonFrameBgImg}
          alt=""
          fill
          sizes="100vw"
          className="about-cta-bg"
        />
      </div>

      <div className="about-cta-inner">
        <h2 id="about-final-cta-heading" className="about-cta-heading">
          {copy.heading}
        </h2>

        <p className="about-cta-desc">{copy.description}</p>

        <div
          className="about-cta-actions"
          role="group"
          aria-label={copy.actionsAria}
        >
          <Link
            href="/#explore-precious-metals"
            className="btn btn-sm about-cta-primary"
          >
            <span className="btn-label">{copy.primaryCta}</span>
            <CtaArrow />
          </Link>

          <Link
            href={AUTH_NAV_ITEMS.openAccount.href}
            className="btn btn-sm treasury-cta-secondary about-cta-secondary"
          >
            <span className="btn-label">{copy.secondaryCta}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
