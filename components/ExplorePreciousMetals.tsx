"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import goldBarImg from "@/public/images/gold-bar.png";
import platinumBarImg from "@/public/images/platinum-bar.png";
import silverBarImg from "@/public/images/silver-bar.png";

type MetalId = "gold" | "silver" | "platinum";

interface MetalShowcaseItem {
  id: MetalId;
  name: string;
  title: string;
  description: string;
  cta: string;
  href: string;
  image: StaticImageData;
  alt: string;
}

const METALS: ReadonlyArray<MetalShowcaseItem> = [
  {
    id: "gold",
    name: "Gold",
    title: "Buy Gold",
    description:
      "Own a piece of lasting value. Invest in physical gold with GoldCitizens, securely stored and insured. Build your wealth with an asset trusted across generations.",
    cta: "Buy Gold",
    href: "/gold",
    image: goldBarImg,
    alt: "GoldCitizens minted physical gold bar on a dark podium",
  },
  {
    id: "silver",
    name: "Silver",
    title: "Invest in Silver",
    description:
      "Discover the potential of physical silver. Add a versatile precious metal to your portfolio and build lasting value with GoldCitizens.",
    cta: "Buy Silver",
    href: "/silver",
    image: silverBarImg,
    alt: "GoldCitizens minted physical silver bar on a dark podium",
  },
  {
    id: "platinum",
    name: "Platinum",
    title: "Discover Platinum",
    description:
      "Go beyond the ordinary. Explore the rarity and industrial value of platinum and add another dimension to your precious metals portfolio.",
    cta: "Buy Platinum",
    href: "/platinum",
    image: platinumBarImg,
    alt: "GoldCitizens minted physical platinum bar on a dark podium",
  },
];

export default function ExplorePreciousMetals() {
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
            Discover Timeless Value
          </h2>
          <p className="metals-subtitle">
            Explore gold, silver and platinum. Find the metal that matches your ambitions.
          </p>
        </header>

        <div className="metals-grid">
          {METALS.map((metal) => {
            const isActive = activeId === metal.id;
            const isDimmed = activeId !== null && activeId !== metal.id;
            const panelId = `metal-info-${metal.id}`;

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
                  aria-label={`${metal.name}: ${metal.title}`}
                  onClick={(e) => {
                    if (!canHover || e.detail === 0) handleToggle(metal.id);
                  }}
                >
                  <span className="metal-name">{metal.name}</span>

                  <span className="metal-stage">
                    <span className={`metal-glow metal-glow-${metal.id}`} aria-hidden="true" />
                    <Image
                      src={metal.image}
                      alt={metal.alt}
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
                      <h3 className="metal-card-title">{metal.title}</h3>
                      <p className="metal-card-desc">{metal.description}</p>
                      <Link
                        href={metal.href}
                        prefetch={false}
                        tabIndex={isActive ? 0 : -1}
                        className="btn metal-card-cta"
                      >
                        <span className="btn-label">{metal.cta}</span>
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
