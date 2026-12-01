"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import chooseSilverBullionImg from "@/public/images/choose-silver-bullion-bars.png";

type ChooseSilverFeatureId = "silver-bars" | "silver-coins" | "lbma-quality";

function SilverFeatureIcon({ id }: { id: ChooseSilverFeatureId }) {
  if (id === "silver-bars") {
    return (
      <svg
        viewBox="0 0 36 36"
        width="36"
        height="36"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6.5 22L21 9L28 11L14 24.5L6.5 22Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d="M6.5 22L5.5 27.5L15 29.8L14 24.5"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d="M15 29.8L29.8 15.8L28 11"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === "silver-coins") {
    return (
      <svg
        viewBox="0 0 36 36"
        width="36"
        height="36"
        fill="none"
        aria-hidden="true"
      >
        <ellipse
          cx="18"
          cy="10.5"
          rx="9"
          ry="4"
          stroke="currentColor"
          strokeWidth="1.65"
        />
        <path
          d="M9 10.5V25.5C9 27.7 13.03 29.5 18 29.5C22.97 29.5 27 27.7 27 25.5V10.5"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M9 15.5C9 17.7 13.03 19.5 18 19.5C22.97 19.5 27 17.7 27 15.5"
          stroke="currentColor"
          strokeWidth="1.65"
        />
        <path
          d="M9 20.5C9 22.7 13.03 24.5 18 24.5C22.97 24.5 27 22.7 27 20.5"
          stroke="currentColor"
          strokeWidth="1.65"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 36 36"
      width="36"
      height="36"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10.5 7.5H25.5L31 15L18 29.5L5 15L10.5 7.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M5 15H31"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M10.5 7.5L14 15L18 29.5L22 15L25.5 7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ChooseSilverSection() {
  const { t } = useLanguage();
  const copy = t.buySilver.chooseSilver;
  const features = [
    { id: "silver-bars" as const, ...copy.features.silverBars },
    { id: "silver-coins" as const, ...copy.features.silverCoins },
    { id: "lbma-quality" as const, ...copy.features.lbmaQuality },
  ];

  return (
    <section
      id="choose-silver"
      className="choose-silver-section"
      aria-labelledby="choose-silver-heading"
    >
      <div className="choose-silver-inner">
        <div className="choose-silver-media">
          <Image
            src={chooseSilverBullionImg}
            alt={copy.imageAlt}
            fill
            sizes="(max-width: 1023px) 100vw, 28vw"
            className="choose-silver-img"
          />
        </div>

        <div className="choose-silver-content">
          <p className="choose-silver-eyebrow">{copy.eyebrow}</p>
          <h2 id="choose-silver-heading" className="choose-silver-heading">
            {copy.heading}
          </h2>
          <p className="choose-silver-desc">{copy.description}</p>

          <ul
            className="choose-silver-features"
            aria-label={copy.featuresAria}
          >
            {features.map((feature) => (
              <li key={feature.id} className="choose-silver-feature">
                <span className="choose-silver-icon" aria-hidden="true">
                  <SilverFeatureIcon id={feature.id} />
                </span>
                <div className="choose-silver-feature-copy">
                  <h3 className="choose-silver-feature-title">
                    {feature.title}
                  </h3>
                  <p className="choose-silver-feature-desc">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
