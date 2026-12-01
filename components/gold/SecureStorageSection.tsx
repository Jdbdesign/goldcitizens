"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import secureStorageImg from "@/public/images/secure-gold-storage-bullion.jpg";

type StorageBenefitId =
  | "secure-storage"
  | "insurance-cover"
  | "clear-documentation";

function BenefitIcon({ id }: { id: StorageBenefitId }) {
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

export default function SecureStorageSection() {
  const { t } = useLanguage();
  const copy = t.buyGold.secureStorage;
  const benefits = [
    { id: "secure-storage" as const, ...copy.benefits.secureStorage },
    { id: "insurance-cover" as const, ...copy.benefits.insuranceCover },
    { id: "clear-documentation" as const, ...copy.benefits.clearDocumentation },
  ];

  return (
    <section
      id="secure-gold-storage"
      className="secure-storage-section"
      aria-labelledby="secure-gold-storage-heading"
    >
      <div className="secure-storage-inner">
        <div className="secure-storage-media">
          <Image
            src={secureStorageImg}
            alt={copy.imageAlt}
            fill
            sizes="(max-width: 1023px) 100vw, 28vw"
            className="secure-storage-img"
          />
        </div>

        <div className="secure-storage-content">
          <p className="secure-storage-eyebrow">
            {copy.eyebrow}
          </p>
          <h2
            id="secure-gold-storage-heading"
            className="secure-storage-heading"
          >
            {copy.heading}
          </h2>
          <p className="secure-storage-desc">
            {copy.description}
          </p>

          <ul
            className="secure-storage-benefits"
            aria-label={copy.benefitsAria}
          >
            {benefits.map((benefit) => (
              <li key={benefit.id} className="secure-storage-benefit">
                <span className="secure-storage-icon" aria-hidden="true">
                  <BenefitIcon id={benefit.id} />
                </span>
                <div className="secure-storage-benefit-copy">
                  <h3 className="secure-storage-benefit-title">
                    {benefit.title}
                  </h3>
                  <p className="secure-storage-benefit-desc">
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
