"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Translations } from "@/lib/i18n/types";
import { AUTH_NAV_ITEMS } from "@/lib/navigation";
import bullBearImg from "@/public/images/how-bull-bear.png";
import step1BuyImg from "@/public/images/how-step-1-buy.png";
import step2VaultImg from "@/public/images/how-step-2-vault.png";
import step3DashboardImg from "@/public/images/how-step-3-dashboard.png";

type StepId = keyof Translations["howItWorks"]["steps"];

const HOW_STEPS: ReadonlyArray<{ id: StepId; image: StaticImageData }> = [
  { id: "01", image: step1BuyImg },
  { id: "02", image: step2VaultImg },
  { id: "03", image: step3DashboardImg },
];

export default function HowItWorksSection({
  variant = "gold",
}: {
  variant?: "gold" | "silver";
}) {
  const { t } = useLanguage();
  const sectionCopy = variant === "silver" ? t.buySilver.howItWorks : t.howItWorks;
  const sectionRef = useRef<HTMLElement>(null);
  const stepRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [revealed, setRevealed] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const id = window.requestAnimationFrame(() => {
        setRevealed([true, true, true]);
      });
      return () => window.cancelAnimationFrame(id);
    }

    const stepNodes = stepRefs.current;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const idx = Number((entry.target as HTMLElement).dataset.stepIndex);
          if (!Number.isNaN(idx)) {
            setRevealed((prev) => {
              if (prev[idx]) return prev;
              const next = [...prev];
              next[idx] = true;
              return next;
            });
          }
        }
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" },
    );

    stepNodes.forEach((node) => {
      if (node) io.observe(node);
    });

    let rafId = 0;
    const updateActiveFromScroll = () => {
      rafId = 0;
      const focalY = window.innerHeight * 0.44;
      let bestIdx = 0;
      let bestDist = Number.POSITIVE_INFINITY;

      stepRefs.current.forEach((node, idx) => {
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const center = rect.top + rect.height * 0.45;
        const dist = Math.abs(center - focalY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateActiveFromScroll);
    };

    updateActiveFromScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="how-section"
      aria-labelledby="how-it-works-heading"
    >
      <div className="how-ambient" aria-hidden="true" />

      <div className="how-inner">
        <div className="how-layout">
          {/* Left Column — Sticky Get Started Panel */}
          <aside className="how-left-col" aria-label={sectionCopy.promoAria}>
            <div className="how-promo-card">
              <Image
                src={bullBearImg}
                alt={sectionCopy.promoAlt}
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 32vw, (min-width: 768px) 88vw, 94vw"
                className="how-promo-bg"
              />
              <div className="how-promo-scrim" aria-hidden="true" />
              <div className="how-promo-glow" aria-hidden="true" />

              <div className="how-promo-copy">
                <span className="how-eyebrow">{sectionCopy.promoEyebrow}</span>
                <h3 className="how-promo-heading">{sectionCopy.promoHeading}</h3>
                <p className="how-promo-desc">{sectionCopy.promoDescription}</p>
              </div>

              <div className="how-promo-footer">
                <Link
                  href={AUTH_NAV_ITEMS.openAccount.href}
                  prefetch={AUTH_NAV_ITEMS.openAccount.implemented ? undefined : false}
                  className="btn btn-sm how-cta"
                >
                  <span className="btn-label">{sectionCopy.promoCta}</span>
                  <span className="btn-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </aside>

          {/* Right Column — Intro + Scroll-Driven Steps */}
          <div className="how-right-col">
            <header className="how-header">
              <span className="how-eyebrow">{sectionCopy.eyebrow}</span>
              <h2 id="how-it-works-heading" className="how-heading">
                {sectionCopy.heading}
              </h2>
              <p className="how-subtitle">{sectionCopy.subtitle}</p>
            </header>

            <ol className="how-steps">
              {HOW_STEPS.map((step, idx) => {
                const isActive = activeIndex === idx;
                const isRevealed = revealed[idx];
                const copy = sectionCopy.steps[step.id];
                return (
                  <li
                    key={step.id}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    data-step-index={idx}
                    data-active={isActive}
                    data-revealed={isRevealed}
                    className="how-step"
                  >
                    <div className="how-step-meta">
                      <span className="how-step-badge">
                        {sectionCopy.stepBadgePrefix} {copy.number}
                      </span>
                      <span className="how-step-kicker">{copy.label}</span>
                    </div>

                    <div className="how-step-copy">
                      <h3 className="how-step-title">{copy.title}</h3>
                      <p className="how-step-desc">{copy.description}</p>
                    </div>

                    <div className="how-step-media">
                      <div className="how-step-media-glow" aria-hidden="true" />
                      <Image
                        src={step.image}
                        alt={copy.alt}
                        placeholder="blur"
                        sizes="(min-width: 1024px) 52vw, 94vw"
                        className="how-step-img"
                      />
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
