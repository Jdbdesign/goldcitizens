"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AUTH_NAV_ITEMS } from "@/lib/navigation";
import bullBearImg from "@/public/images/how-bull-bear.png";
import step1BuyImg from "@/public/images/how-step-1-buy.png";
import step2VaultImg from "@/public/images/how-step-2-vault.png";
import step3DashboardImg from "@/public/images/how-step-3-dashboard.png";

interface HowStepItem {
  number: string;
  label: string;
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
}

const HOW_STEPS: ReadonlyArray<HowStepItem> = [
  {
    number: "01",
    label: "Buy Physical Bullion",
    title: "Own Gold, Made Simple.",
    description:
      "Choose your preferred gold bullion and complete your purchase through your GoldCitizens account. Your investment gives you access to physical gold ownership with transparent pricing and a straightforward buying experience.",
    image: step1BuyImg,
    alt: "GoldCitizens online bullion ordering interface displaying Silver, Gold, and Platinum bars beside physical gold bars",
  },
  {
    number: "02",
    label: "Secure Vault Storage",
    title: "Secure Storage, Without the Worry",
    description:
      "Your gold is transported through secure, insured arrangements and stored in professionally managed vault facilities. Your holdings are protected while your ownership remains recorded and accessible.",
    image: step2VaultImg,
    alt: "GoldCitizens armoured transport team transferring precious metals cases into an open high-security vault stocked with gold bars",
  },
  {
    number: "03",
    label: "Manage Your Gold",
    title: "Your Gold, Your Control",
    description:
      "Keep track of your precious metals portfolio from one place. Monitor your holdings, sell when you choose or request delivery of your physical gold, all through your GoldCitizens account.",
    image: step3DashboardImg,
    alt: "GoldCitizens digital portfolio dashboard showing live holdings value, gold price chart, and buy, sell, or delivery controls",
  },
];

export default function HowItWorksSection() {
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
          <aside className="how-left-col" aria-label="Start investing with GoldCitizens">
            <div className="how-promo-card">
              <Image
                src={bullBearImg}
                alt="Sculpted golden bull and bear illustration with rising golden candlestick bars"
                fill
                placeholder="blur"
                sizes="(min-width: 1024px) 32vw, (min-width: 768px) 88vw, 94vw"
                className="how-promo-bg"
              />
              <div className="how-promo-scrim" aria-hidden="true" />
              <div className="how-promo-glow" aria-hidden="true" />

              <div className="how-promo-copy">
                <span className="how-eyebrow">YOUR WEALTH, MADE SIMPLE</span>
                <h3 className="how-promo-heading">
                  Ready to own your next opportunity?
                </h3>
                <p className="how-promo-desc">
                  Take control of your precious metals journey. Buy, secure and manage your
                  physical gold with GoldCitizens.
                </p>
              </div>

              <div className="how-promo-footer">
                <Link
                  href={AUTH_NAV_ITEMS.openAccount.href}
                  prefetch={AUTH_NAV_ITEMS.openAccount.implemented ? undefined : false}
                  className="btn how-cta"
                >
                  <span className="btn-label">Start Investing</span>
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
              <span className="how-eyebrow">HOW IT WORKS</span>
              <h2 id="how-it-works-heading" className="how-heading">
                From your first purchase to lasting ownership.
              </h2>
              <p className="how-subtitle">
                A simpler way to buy, secure and manage physical precious metals.
              </p>
            </header>

            <ol className="how-steps">
              {HOW_STEPS.map((step, idx) => {
                const isActive = activeIndex === idx;
                const isRevealed = revealed[idx];
                return (
                  <li
                    key={step.number}
                    ref={(el) => {
                      stepRefs.current[idx] = el;
                    }}
                    data-step-index={idx}
                    data-active={isActive}
                    data-revealed={isRevealed}
                    className="how-step"
                  >
                    <div className="how-step-meta">
                      <span className="how-step-badge">STEP {step.number}</span>
                      <span className="how-step-kicker">{step.label}</span>
                    </div>

                    <div className="how-step-copy">
                      <h3 className="how-step-title">{step.title}</h3>
                      <p className="how-step-desc">{step.description}</p>
                    </div>

                    <div className="how-step-media">
                      <div className="how-step-media-glow" aria-hidden="true" />
                      <Image
                        src={step.image}
                        alt={step.alt}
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
