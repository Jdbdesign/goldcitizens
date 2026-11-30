"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

interface FooterLinkItem {
  label: string;
  href: string;
}

const BUSINESS_FOOTER_LINK_OVERRIDES: Readonly<Record<string, string>> = {
  "Buy Gold": "#business-treasury",
  "Buy Silver": "#business-treasury",
  "Buy Platinum": "#business-treasury",
  "How to Buy": "#business-how-it-works",
  "Pricing & Live Rates": "/#market-comparison",
  "Sell Gold": "#business-how-it-works",
  "Sell Silver": "#business-how-it-works",
  "Sell Platinum": "#business-how-it-works",
  "How to Sell": "#business-how-it-works",
  "Request a Valuation": "#business-value-banner",
  "Our Story": "/#why-invest",
  "Why GoldCitizens": "#strategic-advantage",
  "Security & Storage": "#strategic-advantage",
  "News & Insights": "/#market-comparison",
  "Help Centre": "#business-how-it-works",
  FAQs: "/#why-invest",
  "Account Support": "#business-value-banner",
  "Delivery & Collection": "/#how-it-works",
  Disclaimer: "/#market-comparison",
};

interface FooterGroup {
  id: string;
  heading: string;
  links: ReadonlyArray<FooterLinkItem>;
}

const FOOTER_GROUPS: ReadonlyArray<FooterGroup> = [
  {
    id: "buying",
    heading: "Buying",
    links: [
      { label: "Buy Gold", href: "#explore-precious-metals" },
      { label: "Buy Silver", href: "#explore-precious-metals" },
      { label: "Buy Platinum", href: "#explore-precious-metals" },
      { label: "How to Buy", href: "#how-it-works" },
      { label: "Pricing & Live Rates", href: "#market-comparison" },
    ],
  },
  {
    id: "selling",
    heading: "Selling",
    links: [
      { label: "Sell Gold", href: "#how-it-works" },
      { label: "Sell Silver", href: "#how-it-works" },
      { label: "Sell Platinum", href: "#how-it-works" },
      { label: "How to Sell", href: "#how-it-works" },
      { label: "Request a Valuation", href: "#open-account" },
    ],
  },
  {
    id: "about",
    heading: "About",
    links: [
      { label: "Our Story", href: "#why-invest" },
      { label: "Why GoldCitizens", href: "#why-gold-citizens" },
      { label: "Security & Storage", href: "#how-it-works" },
      { label: "News & Insights", href: "#market-comparison" },
      { label: "Contact", href: "#site-footer" },
    ],
  },
  {
    id: "customer-care",
    heading: "Customer Care",
    links: [
      { label: "Contact Us", href: "#site-footer" },
      { label: "Help Centre", href: "#how-it-works" },
      { label: "FAQs", href: "#why-invest" },
      { label: "Account Support", href: "#open-account" },
      { label: "Delivery & Collection", href: "#how-it-works" },
    ],
  },
];

const POLICY_LINKS: ReadonlyArray<FooterLinkItem> = [
  { label: "Privacy Policy", href: "#site-footer" },
  { label: "Terms & Conditions", href: "#site-footer" },
  { label: "Cookie Policy", href: "#site-footer" },
  { label: "Environmental Policy", href: "#site-footer" },
  { label: "Modern Slavery Statement", href: "#site-footer" },
  { label: "Disclaimer", href: "#market-comparison" },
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
  const isBusinessPage = Boolean(pathname?.startsWith("/business"));
  const footerRef = useRef<HTMLElement>(null);
  const [entered, setEntered] = useState(false);

  const resolveFooterHref = (link: FooterLinkItem) => {
    if (!isBusinessPage) return link.href;
    return BUSINESS_FOOTER_LINK_OVERRIDES[link.label] ?? link.href;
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
      aria-label="Site Footer"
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
        <div className="ftr-grid">
          {/* Column 1 — Brand & Contact */}
          <div className="ftr-brand-col">
            <Link href="/" prefetch={false} className="ftr-logo">
              GoldCitizens
            </Link>
            <p className="ftr-brand-desc">
              A trusted destination to buy, sell and manage physical gold, silver and platinum.
            </p>

            <div className="ftr-contacts" aria-label="Contact details">
              <a
                href="mailto:hello@goldcitizens.com"
                className="ftr-contact-row ftr-contact-link"
              >
                <span className="ftr-contact-icon" aria-hidden="true">
                  <MailIcon />
                </span>
                <span className="ftr-contact-text">hello@goldcitizens.com</span>
              </a>
              <a
                href="tel:04402224849367"
                className="ftr-contact-row ftr-contact-link"
              >
                <span className="ftr-contact-icon" aria-hidden="true">
                  <PhoneIcon />
                </span>
                <span className="ftr-contact-text">044 - 022- CITIZENS</span>
              </a>
            </div>

            <ul className="ftr-socials" aria-label="Social media links">
              {SOCIAL_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="ftr-social-link"
                    aria-label={`GoldCitizens on ${item.label}`}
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
            return (
              <div key={group.id} className="ftr-nav-col" data-open={isOpen}>
                <div className="ftr-col-head">
                  <h3 className="ftr-col-heading">{group.heading}</h3>
                  <button
                    type="button"
                    className="ftr-col-toggle"
                    aria-expanded={isOpen}
                    aria-controls={listId}
                    onClick={() => toggleGroup(group.id)}
                  >
                    <span>{group.heading}</span>
                    <AccordionPlus open={isOpen} />
                  </button>
                  <span className="ftr-col-rule" aria-hidden="true" />
                </div>

                <div id={listId} className="ftr-col-collapse">
                  <ul className="ftr-link-list">
                    {group.links.map((link) => {
                      const resolvedHref = resolveFooterHref(link);
                      return (
                        <li key={link.label}>
                          {resolvedHref.startsWith("/#") ? (
                            <Link href={resolvedHref} prefetch={false} className="ftr-link">
                              <span>{link.label}</span>
                              <ChevronRight />
                            </Link>
                          ) : (
                            <a href={resolvedHref} className="ftr-link">
                              <span>{link.label}</span>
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
          <nav aria-label="Legal and policies" className="ftr-policy-nav">
            {POLICY_LINKS.map((item) => {
              const resolvedHref = resolveFooterHref(item);
              return resolvedHref.startsWith("/#") ? (
                <Link
                  key={item.label}
                  href={resolvedHref}
                  prefetch={false}
                  className="ftr-policy-link"
                >
                  {item.label}
                </Link>
              ) : (
                <a key={item.label} href={resolvedHref} className="ftr-policy-link">
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>

        {/* Copyright + Back to Top */}
        <div className="ftr-bottom-bar">
          <p className="ftr-copyright">
            Copyright © 2026 GoldCitizens. All rights reserved.
          </p>

          <button
            type="button"
            className="ftr-top-btn"
            aria-label="Back to top"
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
