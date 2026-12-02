"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import aboutHeroBullionImg from "@/public/images/about-hero-bullion.png";

function GoldStackIcon() {
  return (
    <svg
      className="about-hero-panel-icon"
      viewBox="0 0 64 64"
      width="48"
      height="48"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M32 10L53 20.5L32 31L11 20.5L32 10Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 31.5L32 42L53 31.5"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 42.5L32 53L53 42.5"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SilverBullionIcon() {
  return (
    <svg
      className="about-hero-panel-icon"
      viewBox="0 0 64 64"
      width="48"
      height="48"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="32" cy="9.5" r="2.2" fill="currentColor" />
      <path
        d="M21 31L24.5 18.5C24.8 17.6 25.6 17 26.5 17H37.5C38.4 17 39.2 17.6 39.5 18.5L43 31"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.5 51L14.2 33.5C14.5 32.6 15.3 32 16.2 32H28.8C29.8 32 30.6 32.7 30.8 33.6L32 39.2V51H9.5Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M32 51V39.2L33.2 33.6C33.4 32.7 34.2 32 35.2 32H47.8C48.7 32 49.5 32.6 49.8 33.5L54.5 51H32Z"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function AboutHero() {
  const { t } = useLanguage();
  const hero = t.about.hero;

  return (
    <section className="about-hero" aria-labelledby="about-hero-heading">
      <div className="about-hero-stage">
        <div className="about-hero-media" aria-hidden="true">
          <Image
            src={aboutHeroBullionImg}
            alt=""
            fill
            preload
            sizes="100vw"
            className="about-hero-bg"
          />
        </div>

        <div className="about-hero-inner">
          <div className="about-hero-copy">
            <div className="about-hero-eyebrow-row">
              <p className="about-hero-eyebrow">{hero.eyebrow}</p>
              <span className="about-hero-eyebrow-line" aria-hidden="true" />
            </div>

            <h1 id="about-hero-heading" className="about-hero-heading">
              {hero.heading}
            </h1>

            <p className="about-hero-desc">{hero.description}</p>
          </div>
        </div>
      </div>

      <div className="about-hero-panel-wrap">
        <div
          className="about-hero-panel"
          role="region"
          aria-label={hero.panelAria}
        >
          <div className="about-hero-panel-item">
            <span className="about-hero-panel-icon-wrap" aria-hidden="true">
              <GoldStackIcon />
            </span>
            <div className="about-hero-panel-copy">
              <h2 className="about-hero-panel-title">
                {hero.metals.gold.title}
              </h2>
              <p className="about-hero-panel-desc">
                {hero.metals.gold.description}
              </p>
            </div>
          </div>

          <span className="about-hero-panel-divider" aria-hidden="true" />

          <div className="about-hero-panel-item">
            <span className="about-hero-panel-icon-wrap" aria-hidden="true">
              <SilverBullionIcon />
            </span>
            <div className="about-hero-panel-copy">
              <h2 className="about-hero-panel-title">
                {hero.metals.silver.title}
              </h2>
              <p className="about-hero-panel-desc">
                {hero.metals.silver.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
