"use client";

import { useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      className="gold-faq-chevron"
      data-open={open}
      viewBox="0 0 14 8"
      width="14"
      height="8"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 1.25L7 6.75L13 1.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function BuyGoldFaqSection({
  variant = "gold",
}: {
  variant?: "gold" | "silver";
}) {
  const { t } = useLanguage();
  const copy = variant === "silver" ? t.buySilver.faq : t.buyGold.faq;
  const sectionId = variant === "silver" ? "buy-silver-faq" : "buy-gold-faq";
  const headingId = `${sectionId}-heading`;
  const idPrefix = variant === "silver" ? "silver-faq" : "gold-faq";
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id={sectionId}
      className="gold-faq-section"
      aria-labelledby={headingId}
    >
      <div className="gold-faq-inner">
        <div className="gold-faq-intro">
          <p className="gold-faq-eyebrow">{copy.eyebrow}</p>
          <h2 id={headingId} className="gold-faq-heading">
            {copy.heading}
          </h2>
          <p className="gold-faq-desc">
            {copy.description}
          </p>
        </div>

        <div className="gold-faq-list" role="list">
          {copy.items.map((item) => {
            const isOpen = openId === item.id;
            const triggerId = `${idPrefix}-trigger-${item.id}`;
            const panelId = `${idPrefix}-panel-${item.id}`;

            return (
              <div
                key={item.id}
                className="gold-faq-item"
                data-open={isOpen}
                role="listitem"
              >
                <button
                  id={triggerId}
                  type="button"
                  className="gold-faq-trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                >
                  <span className="gold-faq-question">{item.question}</span>
                  <ChevronDown open={isOpen} />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="gold-faq-collapse"
                  data-open={isOpen}
                  aria-hidden={!isOpen}
                >
                  <div className="gold-faq-panel">
                    <p className="gold-faq-answer">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
