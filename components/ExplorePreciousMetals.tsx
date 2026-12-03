"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import goldBarImg from "@/public/images/gold-bar.png";
import platinumBarImg from "@/public/images/platinum-bar.png";
import silverBarImg from "@/public/images/silver-bar.png";

type MetalId = "gold" | "silver" | "platinum";

interface MetalConfig {
  id: MetalId;
  href: string;
  image: StaticImageData;
}

const METALS: ReadonlyArray<MetalConfig> = [
  { id: "gold", href: "/gold", image: goldBarImg },
  { id: "silver", href: "/silver", image: silverBarImg },
  { id: "platinum", href: "/platinum", image: platinumBarImg },
];

export default function ExplorePreciousMetals() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<MetalId | null>(null);
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const handleToggle = (id: MetalId) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="explore-precious-metals"
      className="metals-section"
      aria-labelledby="explore-metals-heading"
    >
      <div className="metals-inner">
        <header className="metals-header">
          <h2 id="explore-metals-heading" className="metals-heading">
            {t.metalsShowcase.heading}
          </h2>
          <p className="metals-subtitle">{t.metalsShowcase.subtitle}</p>
        </header>

        <div className="metals-grid">
          {METALS.map((metal) => {
            const isActive = activeId === metal.id;
            const isDimmed = activeId !== null && activeId !== metal.id;
            const panelId = `metal-info-${metal.id}`;
            const copy = t.metalsShowcase.items[metal.id];

            return (
              <article
                key={metal.id}
                className="metal-showcase"
                data-metal={metal.id}
                data-active={isActive}
                data-dimmed={isDimmed}
                onMouseEnter={() => {
                  if (canHover) setActiveId(metal.id);
                }}
                onMouseLeave={() => {
                  if (canHover) setActiveId(null);
                }}
                onFocus={(e) => {
                  if (e.target.matches(":focus-visible")) setActiveId(metal.id);
                }}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setActiveId((prev) => (prev === metal.id ? null : prev));
                  }
                }}
              >
                <button
                  type="button"
                  className="metal-trigger"
                  aria-expanded={isActive}
                  aria-controls={panelId}
                  aria-label={`${copy.name}: ${copy.title}`}
                  onClick={(e) => {
                    if (!canHover || e.detail === 0) handleToggle(metal.id);
                  }}
                >
                  <span className="metal-name">{copy.name}</span>

                  <span className="metal-stage">
                    <span className={`metal-glow metal-glow-${metal.id}`} aria-hidden="true" />
                    <Image
                      src={metal.image}
                      alt={copy.alt}
                      className="metal-img"
                      sizes="(max-width: 767px) 240px, (max-width: 1023px) 220px, 290px"
                    />
                  </span>
                </button>

                <div
                  id={panelId}
                  className="metal-info-card"
                  aria-hidden={!isActive}
                >
                  <div className="metal-info-collapse">
                    <div className="metal-info-body">
                      <h3 className="metal-card-title">{copy.title}</h3>
                      <p className="metal-card-desc">{copy.description}</p>
                      <Link
                        href={metal.href}
                        prefetch={false}
                        tabIndex={isActive ? 0 : -1}
                        className="btn btn-sm metal-card-cta"
                      >
                        <span className="btn-label">{copy.cta}</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
