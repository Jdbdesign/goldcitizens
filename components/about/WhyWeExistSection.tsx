"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import silverBarsImg from "@/public/images/about-why-exist-silver.png";

export default function WhyWeExistSection() {
  const { t } = useLanguage();
  const copy = t.about.whyExist;

  return (
    <section
      id="why-we-exist"
      className="about-exist-section"
      aria-labelledby="about-why-exist-heading"
    >
      <div className="about-exist-inner">
        <div className="about-exist-media">
          <Image
            src={silverBarsImg}
            alt={copy.imageAlt}
            fill
            sizes="(min-width: 1024px) 44vw, (min-width: 768px) 45vw, 94vw"
            className="about-exist-img"
          />
        </div>

        <div className="about-exist-copy">
          <div className="about-exist-eyebrow-row">
            <p className="about-exist-eyebrow">{copy.eyebrow}</p>
            <span className="about-exist-eyebrow-line" aria-hidden="true" />
          </div>

          <h2 id="about-why-exist-heading" className="about-exist-heading">
            {copy.heading}
          </h2>

          <p className="about-exist-p1">{copy.paragraph1}</p>

          <p className="about-exist-p2">
            <strong className="about-exist-lead">{copy.leadBold}</strong>
            {copy.bodyTail}
          </p>
        </div>
      </div>
    </section>
  );
}
