"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import principlesBgImg from "@/public/images/about-principles-bg.png";

type PrincipleId = "transparency" | "accessibility" | "responsibility";

const PRINCIPLE_IDS: ReadonlyArray<PrincipleId> = [
  "transparency",
  "accessibility",
  "responsibility",
];

function PrincipleIcon({ id }: { id: PrincipleId }) {
  if (id === "transparency") {
    return (
      <svg
        className="about-principle-icon"
        viewBox="0 0 28 28"
        width="30"
        height="30"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M3 14C5.7 9 9.5 6.5 14 6.5C18.5 6.5 22.3 9 25 14C22.3 19 18.5 21.5 14 21.5C9.5 21.5 5.7 19 3 14Z"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="14"
          cy="14"
          r="3.1"
          stroke="currentColor"
          strokeWidth="2.1"
        />
      </svg>
    );
  }

  if (id === "accessibility") {
    return (
      <svg
        className="about-principle-icon"
        viewBox="0 0 28 28"
        width="30"
        height="30"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="6.2"
          y="12.6"
          width="15.6"
          height="11.2"
          rx="2.3"
          stroke="currentColor"
          strokeWidth="2.1"
        />
        <path
          d="M9.6 12.6V8.8C9.6 6.37 11.57 4.4 14 4.4C16.43 4.4 18.4 6.37 18.4 8.8V12.6"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      className="about-principle-icon"
      viewBox="0 0 28 28"
      width="30"
      height="30"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M14 4L22 7.2V13.4C22 18.4 18.6 22.7 14 24.3C9.4 22.7 6 18.4 6 13.4V7.2L14 4Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.6 14.3L13 16.7L17.6 11.9"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function OurPrinciplesSection() {
  const { t } = useLanguage();
  const copy = t.about.principles;

  return (
    <section
      id="our-principles"
      className="about-principles-section"
      aria-labelledby="about-principles-heading"
    >
      <div className="about-principles-media" aria-hidden="true">
        <Image
          src={principlesBgImg}
          alt=""
          fill
          sizes="100vw"
          className="about-principles-bg"
        />
      </div>

      <div className="about-principles-inner">
        <header className="about-principles-intro">
          <div className="about-principles-eyebrow-row">
            <p className="about-principles-eyebrow">{copy.eyebrow}</p>
            <span className="about-principles-eyebrow-line" aria-hidden="true" />
          </div>
          <h2 id="about-principles-heading" className="about-principles-heading">
            {copy.heading}
          </h2>
        </header>

        <div
          className="about-principles-grid"
          role="list"
          aria-label={copy.listAria}
        >
          {PRINCIPLE_IDS.map((id, idx) => {
            const item = copy.items[id];
            return (
              <div
                key={id}
                className="about-principles-slot"
                role="listitem"
              >
                {idx > 0 ? (
                  <span
                    className="about-principles-divider"
                    aria-hidden="true"
                  />
                ) : null}
                <article className="about-principle-item">
                  <span className="about-principle-circle" aria-hidden="true">
                    <PrincipleIcon id={id} />
                  </span>
                  <h3 className="about-principle-title">{item.title}</h3>
                  <p className="about-principle-desc">{item.description}</p>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
