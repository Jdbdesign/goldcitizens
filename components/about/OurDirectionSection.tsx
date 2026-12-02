"use client";

import Image from "next/image";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import directionGoldImg from "@/public/images/about-direction-gold.png";

export default function OurDirectionSection() {
  const { t } = useLanguage();
  const copy = t.about.ourDirection;

  return (
    <section
      id="our-direction"
      className="about-direction-section"
      aria-labelledby="about-direction-heading"
    >
      <div className="about-direction-inner">
        <div className="about-direction-copy">
          <div className="about-direction-eyebrow-row">
            <p className="about-direction-eyebrow">{copy.eyebrow}</p>
            <span className="about-direction-eyebrow-line" aria-hidden="true" />
          </div>

          <h2 id="about-direction-heading" className="about-direction-heading">
            {copy.heading}
          </h2>

          <p className="about-direction-p1">{copy.paragraph1}</p>
          <p className="about-direction-p2">{copy.paragraph2}</p>
        </div>

        <div className="about-direction-media">
          <Image
            src={directionGoldImg}
            alt={copy.imageAlt}
            fill
            sizes="(min-width: 1024px) 50vw, (min-width: 768px) 48vw, 94vw"
            className="about-direction-img"
          />
        </div>
      </div>
    </section>
  );
}
