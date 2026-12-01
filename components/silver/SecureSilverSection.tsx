"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import secureSilverBarsImg from "@/public/images/secure-silver-storage-bars.jpg";

type SecureSilverBenefitId =
  | "secure-storage"
  | "insurance-cover"
  | "transparent-records";

function SecureBenefitIcon({ id }: { id: SecureSilverBenefitId }) {
  if (id === "secure-storage") {
    return (
      <svg
        viewBox="0 0 36 36"
        width="34"
        height="34"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="7.5"
          y="15.5"
          width="21"
          height="14.5"
          rx="2.6"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path
          d="M12.5 15.5V11.5C12.5 8.46 14.96 6 18 6C21.04 6 23.5 8.46 23.5 11.5V15.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle
          cx="18"
          cy="22"
          r="1.75"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <path
          d="M18 23.8V26.2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (id === "insurance-cover") {
    return (
      <svg
        viewBox="0 0 36 36"
        width="34"
        height="34"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M18 5L28 9.2V17.4C28 24.1 23.7 29.3 18 31.3C12.3 29.3 8 24.1 8 17.4V9.2L18 5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M13.5 18.2L16.6 21.3L22.8 14.8"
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
      viewBox="0 0 36 36"
      width="34"
      height="34"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M9.5 5.5H21.2L26.5 10.8V30.5H9.5V5.5Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M21 5.5V11H26.5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M13.5 15.5H22.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M13.5 20H22.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M13.5 24.5H19"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function SecureSilverSection() {
  const { t } = useLanguage();
  const copy = t.buySilver.secureStorage;
  const benefits = [
    { id: "secure-storage" as const, ...copy.benefits.secureStorage },
    { id: "insurance-cover" as const, ...copy.benefits.insuranceCover },
    { id: "transparent-records" as const, ...copy.benefits.transparentRecords },
  ];

  return (
    <section
      id="secure-silver-storage"
      className="choose-silver-section secure-silver-section"
      aria-labelledby="secure-silver-heading"
    >
      <div className="choose-silver-inner">
        <div className="choose-silver-media">
          <Image
            src={secureSilverBarsImg}
            alt={copy.imageAlt}
            fill
            sizes="(max-width: 1023px) 100vw, 28vw"
            className="secure-silver-img"
          />
        </div>

        <div className="choose-silver-content">
          <p className="choose-silver-eyebrow">{copy.eyebrow}</p>
          <h2 id="secure-silver-heading" className="choose-silver-heading">
            {copy.heading}
          </h2>
          <p className="choose-silver-desc">{copy.description}</p>

          <ul
            className="choose-silver-features"
            aria-label={copy.benefitsAria}
          >
            {benefits.map((benefit) => (
              <li key={benefit.id} className="choose-silver-feature">
                <span className="choose-silver-icon" aria-hidden="true">
                  <SecureBenefitIcon id={benefit.id} />
                </span>
                <div className="choose-silver-feature-copy">
                  <h3 className="choose-silver-feature-title">
                    {benefit.title}
                  </h3>
                  <p className="choose-silver-feature-desc">
                    {benefit.description}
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
