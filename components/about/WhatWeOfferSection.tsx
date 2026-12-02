"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import offerMetalsImg from "@/public/images/about-what-we-offer-metals.png";

function CtaArrow() {
  return (
    <svg
      className="btn-arrow about-offer-arrow"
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

export default function WhatWeOfferSection() {
  const { t } = useLanguage();
  const copy = t.about.whatWeOffer;

  return (
    <section
      id="what-we-offer"
      className="about-offer-section"
      aria-labelledby="about-offer-heading"
    >
      <div className="about-offer-inner">
        <div className="about-offer-media">
          <Image
            src={offerMetalsImg}
            alt={copy.imageAlt}
            fill
            sizes="(min-width: 1024px) 100vw, (min-width: 768px) 48vw, 94vw"
            className="about-offer-img"
          />
        </div>

        <div className="about-offer-copy">
          <div className="about-offer-eyebrow-row">
            <p className="about-offer-eyebrow">{copy.eyebrow}</p>
            <span className="about-offer-eyebrow-line" aria-hidden="true" />
          </div>

          <h2 id="about-offer-heading" className="about-offer-heading">
            {copy.heading}
          </h2>

          <p className="about-offer-desc">{copy.description}</p>

          <div className="about-offer-cta-wrap">
            <Link
              href="/#explore-precious-metals"
              className="btn btn-sm about-offer-cta"
            >
              <span className="btn-label">{copy.cta}</span>
              <CtaArrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
