"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import type { Translations } from "@/lib/i18n/types";
import { openCookieSettings } from "@/lib/cookie-consent";

type BuyingLinkId = keyof Translations["footer"]["groups"]["buying"]["links"];
type SellingLinkId = keyof Translations["footer"]["groups"]["selling"]["links"];
type AboutLinkId = keyof Translations["footer"]["groups"]["about"]["links"];
type CareLinkId = keyof Translations["footer"]["groups"]["customer-care"]["links"];
type FooterLinkId = BuyingLinkId | SellingLinkId | AboutLinkId | CareLinkId;
type PolicyId = keyof Translations["footer"]["policies"];

interface FooterLinkItem {
  id: FooterLinkId;
  href: string;
}

const BUSINESS_FOOTER_LINK_OVERRIDES: Readonly<Partial<Record<FooterLinkId | PolicyId, string>>> = {
  "buy-silver": "#business-treasury",
  "buy-platinum": "#business-treasury",
  "how-to-buy": "#business-how-it-works",
  "pricing-rates": "/#market-comparison",
  "sell-gold": "#business-how-it-works",
  "sell-silver": "#business-how-it-works",
  "sell-platinum": "#business-how-it-works",
  "how-to-sell": "#business-how-it-works",
  "request-valuation": "#business-value-banner",
  "our-story": "/#why-invest",
  "why-goldcitizens": "#strategic-advantage",
  "security-storage": "#strategic-advantage",
  "news-insights": "/#market-comparison",
  "help-centre": "#business-how-it-works",
  faqs: "/#why-invest",
  "account-support": "#business-value-banner",
  "delivery-collection": "/#how-it-works",
  disclaimer: "/#market-comparison",
};

type FooterGroupId = keyof Translations["footer"]["groups"];

const FOOTER_GROUPS: ReadonlyArray<{
  id: FooterGroupId;
  links: ReadonlyArray<FooterLinkItem>;
}> = [
  {
    id: "buying",
    links: [
      { id: "buy-gold", href: "/gold" },
      { id: "buy-silver", href: "#explore-precious-metals" },
      { id: "buy-platinum", href: "#explore-precious-metals" },
      { id: "how-to-buy", href: "#how-it-works" },
      { id: "pricing-rates", href: "#market-comparison" },
    ],
  },
  {
    id: "selling",
    links: [
      { id: "sell-gold", href: "#how-it-works" },
      { id: "sell-silver", href: "#how-it-works" },
      { id: "sell-platinum", href: "#how-it-works" },
      { id: "how-to-sell", href: "#how-it-works" },
      { id: "request-valuation", href: "#open-account" },
    ],
  },
  {
    id: "about",
    links: [
      { id: "our-story", href: "#why-invest" },
      { id: "why-goldcitizens", href: "#why-gold-citizens" },
      { id: "security-storage", href: "#how-it-works" },
      { id: "news-insights", href: "#market-comparison" },
      { id: "contact", href: "#site-footer" },
    ],
  },
  {
    id: "customer-care",
    links: [
      { id: "contact-us", href: "#site-footer" },
      { id: "help-centre", href: "#how-it-works" },
      { id: "faqs", href: "#why-invest" },
      { id: "account-support", href: "#open-account" },
      { id: "delivery-collection", href: "#how-it-works" },
    ],
  },
];

const POLICY_LINKS: ReadonlyArray<{ id: PolicyId; href: string }> = [
  { id: "privacy", href: "#site-footer" },
  { id: "terms", href: "#site-footer" },
  { id: "cookies", href: "#site-footer" },
  { id: "environmental", href: "#site-footer" },
  { id: "slavery", href: "#site-footer" },
  { id: "disclaimer", href: "#market-comparison" },
];

type SocialId = "facebook" | "instagram" | "linkedin" | "youtube" | "x";

const SOCIAL_LINKS: ReadonlyArray<{ id: SocialId; label: string; href: string }> = [
  { id: "facebook", label: "Facebook", href: "#site-footer" },
  { id: "instagram", label: "Instagram", href: "#site-footer" },
  { id: "linkedin", label: "LinkedIn", href: "#site-footer" },
  { id: "youtube", label: "YouTube", href: "#site-footer" },
  { id: "x", label: "X", href: "#site-footer" },
];

function ChevronRight() {
  return (
    <svg
      className="ftr-link-arrow"
      viewBox="0 0 8 12"
      width="7"
      height="11"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1.5 1.5L6 6l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AccordionPlus({ open }: { open: boolean }) {
  return (
    <svg
      className="ftr-accordion-icon"
      viewBox="0 0 12 12"
      width="12"
      height="12"
      fill="none"
      aria-hidden="true"
      data-open={open}
    >
      <path
        d="M2 6h8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        className="ftr-accordion-vert"
        d="M6 2v8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 18 14" width="15" height="12" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.3" />
      <path d="M1.8 2.2L9 7.8l7.2-5.6" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
      <path
        d="M3.2 2h2.6l1.1 3-1.5 1.1a9.5 9.5 0 004.5 4.5L11 9.1l3 1.1v2.6a1.2 1.2 0 01-1.3 1.2C6.8 13.6 2.4 9.2 2 3.3A1.2 1.2 0 013.2 2z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SocialIcon({ id }: { id: SocialId }) {
  switch (id) {
    case "facebook":
      return (
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
          <path
            d="M9.6 14V8.6h1.8l.3-2.1H9.6V5.1c0-.6.2-1 1-1h1.2V2.2c-.2 0-.9-.1-1.7-.1-1.7 0-2.8 1-2.8 2.9v1.5H5.5v2.1h1.8V14h2.3z"
            fill="currentColor"
          />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
          <rect x="2.2" y="2.2" width="11.6" height="11.6" rx="3.2" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="8" cy="8" r="2.7" stroke="currentColor" strokeWidth="1.35" />
          <circle cx="11.4" cy="4.6" r="0.75" fill="currentColor" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
          <path
            d="M4.2 6.2v6.6M4.2 3.4v.2M7.3 12.8V6.2M7.3 8.8c0-1.6 1-2.6 2.3-2.6 1.3 0 2.2.9 2.2 2.7v3.9"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
          <rect x="1.6" y="3.4" width="12.8" height="9.2" rx="2.6" stroke="currentColor" strokeWidth="1.35" />
          <path d="M6.7 6.2l3.8 1.8-3.8 1.8V6.2z" fill="currentColor" />
        </svg>
      );
    case "x":
      return (
        <svg viewBox="0 0 16 16" width="13" height="13" fill="none" aria-hidden="true">
          <path
            d="M2.6 2.5l4.4 5.9-4.5 5.1h1.5l3.7-4.2 3.1 4.2h3.1L9.2 7.2l4.1-4.7h-1.5L8.5 6.3 5.7 2.5H2.6z"
            stroke="currentColor"
            strokeWidth="1.15"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

export default function Footer() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const isBusinessPage = Boolean(pathname?.startsWith("/business"));
  const footerRef = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);

  const resolveFooterHref = (id: FooterLinkId | PolicyId, defaultHref: string) => {
    if (!isBusinessPage) return defaultHref;
    return BUSINESS_FOOTER_LINK_OVERRIDES[id] ?? defaultHref;
  };

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    buying: true,
    selling: false,
    about: false,
    "customer-care": false,
  });

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = window.requestAnimationFrame(() => setEntered(true));
      return () => window.cancelAnimationFrame(id);
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          io.disconnect();
        }
      },
      { threshold: 0.06 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggleGroup = (id: string) => {
    setOpenGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollToTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      id="site-footer"
      className="ftr-section"
      data-entered={entered}
      aria-label={t.footer.ariaLabel}
    >
      {/* Subtle luxury gold ambient & flowing light accents */}
      <div className="ftr-glow-top" aria-hidden="true" />
      <div className="ftr-glow-bottom" aria-hidden="true" />
      <svg
        className="ftr-ribbon ftr-ribbon-top"
        viewBox="0 0 640 120"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ftr-ribbon-grad-1" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgb(200 154 54 / 0)" />
            <stop offset="32%" stopColor="rgb(231 194 104 / 0.55)" />
            <stop offset="72%" stopColor="rgb(200 154 54 / 0.16)" />
            <stop offset="100%" stopColor="rgb(200 154 54 / 0)" />
          </linearGradient>
        </defs>
        <path
          d="M-20 8C110 72 260 112 620 68"
          stroke="url(#ftr-ribbon-grad-1)"
          strokeWidth="1.6"
        />
      </svg>
      <svg
        className="ftr-ribbon ftr-ribbon-bottom"
        viewBox="0 0 720 140"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ftr-ribbon-grad-2" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="rgb(200 154 54 / 0)" />
            <stop offset="48%" stopColor="rgb(200 154 54 / 0.24)" />
            <stop offset="82%" stopColor="rgb(235 198 112 / 0.58)" />
            <stop offset="100%" stopColor="rgb(200 154 54 / 0)" />
          </linearGradient>
        </defs>
        <path
          d="M20 132C240 122 470 76 740 18"
          stroke="url(#ftr-ribbon-grad-2)"
          strokeWidth="1.6"
        />
      </svg>

      <div className="ftr-inner">
        <div className="ftr-disclaimer" role="note">
          <p className="ftr-disclaimer-text">
            <strong className="ftr-disclaimer-lead">PLEASE NOTE:</strong> Precious
            metal prices may rise or fall, and the future will differ from the
            past. Physical bullion is regulated by Sale of Goods and Property
            law, not financial services rules. Nothing on GoldCitizens websites
            nor in any of its communications constitutes investment or tax
            advice. Seek professional guidance.
          </p>
        </div>

        <div className="ftr-grid">
          {/* Column 1 — Brand & Contact */}
          <div className="ftr-brand-col">
            <Link href="/" prefetch={false} className="ftr-logo">
              GoldCitizens
            </Link>
            <p className="ftr-brand-desc">{t.footer.brandDesc}</p>

            <div className="ftr-contacts" aria-label={t.footer.contactsAria}>
              <a
                href="mailto:hello@goldcitizens.com"
                className="ftr-contact-row ftr-contact-link"
              >
                <span className="ftr-contact-icon" aria-hidden="true">
                  <MailIcon />
                </span>
                <span className="ftr-contact-text" dir="ltr">
                  hello@goldcitizens.com
                </span>
              </a>
              <a
                href="tel:04402224849367"
                className="ftr-contact-row ftr-contact-link"
              >
                <span className="ftr-contact-icon" aria-hidden="true">
                  <PhoneIcon />
                </span>
                <span className="ftr-contact-text" dir="ltr">
                  {t.footer.phoneText}
                </span>
              </a>
            </div>

            <ul className="ftr-socials" aria-label={t.footer.socialsAria}>
              {SOCIAL_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="ftr-social-link"
                    aria-label={`${t.footer.socialOnPrefix} ${item.label}`}
                  >
                    <SocialIcon id={item.id} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columns 2–5 — Navigation Groups */}
          {FOOTER_GROUPS.map((group) => {
            const isOpen = Boolean(openGroups[group.id]);
            const listId = `ftr-group-${group.id}`;
            const groupTranslation = t.footer.groups[group.id];
            return (
              <div key={group.id} className="ftr-nav-col" data-open={isOpen}>
                <div className="ftr-col-head">
                  <h3 className="ftr-col-heading">{groupTranslation.heading}</h3>
                  <button
                    type="button"
                    className="ftr-col-toggle"
                    aria-expanded={isOpen}
                    aria-controls={listId}
                    onClick={() => toggleGroup(group.id)}
                  >
                    <span>{groupTranslation.heading}</span>
                    <AccordionPlus open={isOpen} />
                  </button>
                  <span className="ftr-col-rule" aria-hidden="true" />
                </div>

                <div id={listId} className="ftr-col-collapse">
                  <ul className="ftr-link-list">
                    {group.links.map((link) => {
                      const resolvedHref = resolveFooterHref(link.id, link.href);
                      const label = (groupTranslation.links as Record<string, string>)[link.id];
                      return (
                        <li key={link.id}>
                          {resolvedHref.startsWith("/") ? (
                            <Link
                              href={resolvedHref}
                              prefetch={resolvedHref === "/gold" ? undefined : false}
                              className="ftr-link"
                            >
                              <span>{label}</span>
                              <ChevronRight />
                            </Link>
                          ) : (
                            <a href={resolvedHref} className="ftr-link">
                              <span>{label}</span>
                              <ChevronRight />
                            </a>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Policy Navigation */}
        <div className="ftr-policy-bar">
          <nav aria-label={t.footer.legalAria} className="ftr-policy-nav">
            {POLICY_LINKS.map((item) => {
              const resolvedHref = resolveFooterHref(item.id, item.href);
              const label = t.footer.policies[item.id];
              if (item.id === "cookies") return (
                <button key={item.id} type="button" className="ftr-policy-link" onClick={openCookieSettings}>
                  {label}
                </button>
              );
              return resolvedHref.startsWith("/#") ? (
                <Link
                  key={item.id}
                  href={resolvedHref}
                  prefetch={false}
                  className="ftr-policy-link"
                >
                  {label}
                </Link>
              ) : (
                <a key={item.id} href={resolvedHref} className="ftr-policy-link">
                  {label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Copyright + Back to Top */}
        <div className="ftr-bottom-bar">
          <p className="ftr-copyright">{t.footer.copyright}</p>

          <button
            type="button"
            className="ftr-top-btn"
            aria-label={t.footer.backToTopAria}
            onClick={scrollToTop}
          >
            <svg viewBox="0 0 14 14" width="14" height="14" fill="none" aria-hidden="true">
              <path
                d="M7 12V2M2.5 6.5L7 2l4.5 4.5"
                stroke="currentColor"
                strokeWidth="1.45"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
