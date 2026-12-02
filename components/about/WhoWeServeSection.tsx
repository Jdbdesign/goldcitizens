"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import whoServeBgImg from "@/public/images/about-who-serve-bg.png";

function UserOutlineIcon() {
  return (
    <svg
      className="about-serve-icon"
      viewBox="0 0 40 40"
      width="38"
      height="38"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="20"
        cy="13"
        r="6.2"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path
        d="M8.5 32.5C8.5 26.7 13.65 22.5 20 22.5C26.35 22.5 31.5 26.7 31.5 32.5C31.5 33.4 30.8 34 29.9 34H10.1C9.2 34 8.5 33.4 8.5 32.5Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BriefcaseOutlineIcon() {
  return (
    <svg
      className="about-serve-icon"
      viewBox="0 0 40 40"
      width="38"
      height="38"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14.5 11.5V9.2C14.5 7.98 15.48 7 16.7 7H23.3C24.52 7 25.5 7.98 25.5 9.2V11.5"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="5.5"
        y="11.5"
        width="29"
        height="21.5"
        rx="3.4"
        stroke="currentColor"
        strokeWidth="2.4"
      />
      <path
        d="M5.5 18.8C10.5 20.1 14.5 20.6 17.3 20.75L18.2 22.25C18.55 22.85 19.2 23.2 19.9 23.2H20.1C20.8 23.2 21.45 22.85 21.8 22.25L22.7 20.75C25.5 20.6 29.5 20.1 34.5 18.8"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CtaArrow() {
  return (
    <svg
      className="btn-arrow about-serve-arrow"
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

export default function WhoWeServeSection() {
  const { t } = useLanguage();
  const copy = t.about.whoServe;

  const cards = [
    {
      id: "individuals" as const,
      href: "/",
      icon: <UserOutlineIcon />,
      content: copy.individuals,
    },
    {
      id: "businesses" as const,
      href: "/business",
      icon: <BriefcaseOutlineIcon />,
      content: copy.businesses,
    },
  ];

  return (
    <section
      id="who-we-serve"
      className="about-serve-section"
      aria-labelledby="about-serve-heading"
    >
      <div className="about-serve-media" aria-hidden="true">
        <Image
          src={whoServeBgImg}
          alt=""
          fill
          sizes="100vw"
          className="about-serve-bg"
        />
      </div>

      <div className="about-serve-inner">
        <div className="about-serve-content">
          <header className="about-serve-header">
            <div className="about-serve-eyebrow-row">
              <p className="about-serve-eyebrow">{copy.eyebrow}</p>
              <span className="about-serve-eyebrow-line" aria-hidden="true" />
            </div>
            <h2 id="about-serve-heading" className="about-serve-heading">
              {copy.heading}
            </h2>
          </header>

          <div
            className="about-serve-cards"
            role="list"
            aria-label={copy.cardsAria}
          >
            {cards.map((card) => (
              <article
                key={card.id}
                className="about-serve-card"
                role="listitem"
              >
                <span className="about-serve-icon-wrap" aria-hidden="true">
                  {card.icon}
                </span>

                <div className="about-serve-card-body">
                  <h3 className="about-serve-card-title">
                    {card.content.heading}
                  </h3>
                  <p className="about-serve-card-desc">
                    {card.content.description}
                  </p>
                  <div className="about-serve-cta-wrap">
                    <Link
                      href={card.href}
                      className="btn btn-sm about-serve-cta"
                    >
                      <span className="btn-label">{card.content.cta}</span>
                      <CtaArrow />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
