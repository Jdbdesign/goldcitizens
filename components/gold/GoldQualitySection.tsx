"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import qualityGoldBarsImg from "@/public/images/quality-gold-bars.png";

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 10.5L8 14.5L16 6"
        stroke="currentColor"
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function GoldQualitySection() {
  const { t } = useLanguage();
  const copy = t.buyGold.quality;

  return (
    <section
      id="gold-quality"
      className="gold-quality-section"
      aria-labelledby="gold-quality-heading"
    >
      <div className="gold-quality-inner">
        <div className="gold-quality-media">
          <Image
            src={qualityGoldBarsImg}
            alt={copy.imageAlt}
            fill
            sizes="(max-width: 1023px) 100vw, 28vw"
            className="gold-quality-img"
          />
        </div>

        <div className="gold-quality-copy">
          <p className="gold-quality-eyebrow">{copy.eyebrow}</p>
          <h2 id="gold-quality-heading" className="gold-quality-heading">
            {copy.heading}
          </h2>
          <p className="gold-quality-desc">
            {copy.description}
          </p>
        </div>

        <div className="gold-quality-divider" aria-hidden="true" />

        <ul
          className="gold-quality-list"
          aria-label={copy.listAria}
        >
          {copy.checklist.map((item) => (
            <li key={item} className="gold-quality-item">
              <span className="gold-quality-check" aria-hidden="true">
                <CheckIcon />
              </span>
              <span className="gold-quality-item-text">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
