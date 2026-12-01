"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ACCOUNT_REGISTRATION_HREFS } from "@/lib/navigation";
import businessIngotsImg from "@/public/images/silver-solutions-business-ingots.png";
import personalBarsImg from "@/public/images/silver-solutions-personal-bars.png";

function PersonOutlineIcon() {
  return (
    <svg
      viewBox="0 0 26 26"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="13"
        cy="8.5"
        r="4"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <path
        d="M5.5 21.5C5.5 17.6 8.85 15 13 15C17.15 15 20.5 17.6 20.5 21.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BriefcaseOutlineIcon() {
  return (
    <svg
      viewBox="0 0 26 26"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="8"
        width="19"
        height="13.5"
        rx="2.2"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <path
        d="M9.5 8V6C9.5 4.9 10.4 4 11.5 4H14.5C15.6 4 16.5 4.9 16.5 6V8"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M3.5 13.2H22.5"
        stroke="currentColor"
        strokeWidth="1.65"
      />
    </svg>
  );
}

function CtaArrow() {
  return (
    <svg
      className="btn-arrow silver-solutions-arrow"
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

export default function SilverSolutionsSection() {
  const { t } = useLanguage();
  const copy = t.buySilver.solutions;

  return (
    <section
      id="silver-solutions"
      className="silver-solutions-section"
      aria-labelledby="silver-solutions-heading"
    >
      <div className="silver-solutions-inner">
        <div className="silver-solutions-intro">
          <p className="silver-solutions-eyebrow">{copy.eyebrow}</p>
          <h2 id="silver-solutions-heading" className="silver-solutions-heading">
            {copy.heading}
          </h2>
          <p className="silver-solutions-desc">{copy.description}</p>
        </div>

        <article className="silver-solutions-card silver-solutions-card-personal">
          <div
            className="silver-solutions-media silver-solutions-media-personal"
            aria-hidden="true"
          >
            <Image
              src={personalBarsImg}
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 26vw"
              className="silver-solutions-img silver-solutions-img-personal"
            />
          </div>

          <div className="silver-solutions-card-body">
            <div className="silver-solutions-card-top">
              <div className="silver-solutions-card-label">
                <span className="silver-solutions-card-icon" aria-hidden="true">
                  <PersonOutlineIcon />
                </span>
                <span className="silver-solutions-card-eyebrow">
                  {copy.personal.eyebrow}
                </span>
              </div>

              <h3 className="silver-solutions-card-heading">
                {copy.personal.heading}
              </h3>
              <p className="silver-solutions-card-desc">
                {copy.personal.description}
              </p>
            </div>

            <div className="silver-solutions-card-action">
              <Link
                href={ACCOUNT_REGISTRATION_HREFS.personal}
                prefetch={false}
                className="btn btn-sm silver-solutions-cta"
              >
                <span className="btn-label">{copy.personal.cta}</span>
                <CtaArrow />
              </Link>
            </div>
          </div>
        </article>

        <article className="silver-solutions-card silver-solutions-card-business">
          <div
            className="silver-solutions-media silver-solutions-media-business"
            aria-hidden="true"
          >
            <Image
              src={businessIngotsImg}
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 28vw"
              className="silver-solutions-img silver-solutions-img-business"
            />
          </div>

          <div className="silver-solutions-card-body">
            <div className="silver-solutions-card-top">
              <div className="silver-solutions-card-label">
                <span className="silver-solutions-card-icon" aria-hidden="true">
                  <BriefcaseOutlineIcon />
                </span>
                <span className="silver-solutions-card-eyebrow">
                  {copy.business.eyebrow}
                </span>
              </div>

              <h3 className="silver-solutions-card-heading">
                {copy.business.heading}
              </h3>
              <p className="silver-solutions-card-desc">
                {copy.business.description}
              </p>
            </div>

            <div className="silver-solutions-card-action">
              <Link
                href={ACCOUNT_REGISTRATION_HREFS.business}
                prefetch={false}
                className="btn btn-sm silver-solutions-cta"
              >
                <span className="btn-label">{copy.business.cta}</span>
                <CtaArrow />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
