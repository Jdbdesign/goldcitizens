"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import whySilverOreImg from "@/public/images/why-silver-ore.png";

type SilverBenefitId = "store-of-value" | "growing-demand" | "portfolio-addition";

function SilverBenefitIcon({ id }: { id: SilverBenefitId }) {
  if (id === "store-of-value") {
    return (
      <svg
        viewBox="0 0 28 28"
        width="28"
        height="28"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M14 4L24 9.5L14 15L4 9.5L14 4Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 14.5L14 20L24 14.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 19.5L14 25L24 19.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === "growing-demand") {
    return (
      <svg
        viewBox="0 0 28 28"
        width="28"
        height="28"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M14 3.5L22.5 7V13.8C22.5 19.1 18.8 23.4 14 25C9.2 23.4 5.5 19.1 5.5 13.8V7L14 3.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.4 14.2L12.9 16.7L17.8 11.4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 28 28"
      width="28"
      height="28"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="4.5"
        y="17"
        width="4.5"
        height="7"
        rx="0.9"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <rect
        x="11.75"
        y="11"
        width="4.5"
        height="13"
        rx="0.9"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <rect
        x="19"
        y="5"
        width="4.5"
        height="19"
        rx="0.9"
        stroke="currentColor"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export default function WhySilverSection() {
  const { t } = useLanguage();
  const copy = t.buySilver.whySilver;
  const benefits = [
    { id: "store-of-value" as const, ...copy.benefits.storeOfValue },
    { id: "growing-demand" as const, ...copy.benefits.growingDemand },
    { id: "portfolio-addition" as const, ...copy.benefits.portfolioAddition },
  ];

  return (
    <section
      id="why-silver"
      className="why-silver-section"
      aria-labelledby="why-silver-heading"
    >
      <div className="why-silver-inner">
        <div className="why-silver-media">
          <Image
            src={whySilverOreImg}
            alt={copy.imageAlt}
            fill
            sizes="(max-width: 1023px) 100vw, 28vw"
            className="why-silver-img"
          />
        </div>

        <div className="why-silver-copy">
          <p className="why-silver-eyebrow">{copy.eyebrow}</p>
          <h2 id="why-silver-heading" className="why-silver-heading">
            {copy.heading}
          </h2>
          <p className="why-silver-desc">{copy.description}</p>
        </div>

        <div className="why-silver-divider" aria-hidden="true" />

        <ul className="why-silver-benefits" aria-label={copy.benefitsAria}>
          {benefits.map((benefit) => (
            <li key={benefit.id} className="why-silver-benefit">
              <span className="why-silver-icon" aria-hidden="true">
                <SilverBenefitIcon id={benefit.id} />
              </span>
              <div className="why-silver-benefit-copy">
                <h3 className="why-silver-benefit-title">{benefit.title}</h3>
                <p className="why-silver-benefit-desc">{benefit.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
