"use client";

import { useState } from "react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const GOLD_FAQS: ReadonlyArray<FaqItem> = [
  {
    id: "how-to-buy",
    question: "How do I buy gold with GoldCitizens?",
    answer:
      "Choose your preferred gold bullion and complete your purchase through your GoldCitizens account. Your investment gives you access to physical gold ownership with transparent pricing and a straightforward buying experience.",
  },
  {
    id: "small-amount",
    question: "Can I start with a small amount?",
    answer:
      "Yes. You can begin with what you can, buy physical gold in quantities and weights that suit your goals and budget, and build your collection gradually over time.",
  },
  {
    id: "fine-gold-9999",
    question: "What does 999.9 fine gold mean?",
    answer:
      "999.9 fine gold refers to high-purity, investment-grade gold bullion (99.99% pure) sourced from trusted, LBMA-certified refiners meeting globally recognised quality and purity standards.",
  },
  {
    id: "storage",
    question: "How is my gold stored?",
    answer:
      "Your gold is transported through secure, insured arrangements and stored in professionally managed, high-security vault facilities with insurance cover and clear ownership records for your holdings.",
  },
  {
    id: "business-gold",
    question: "Can businesses buy gold?",
    answer:
      "Yes. GoldCitizens offers Business Accounts for organisations looking to build and manage physical gold reserves alongside supported currencies as part of a broader treasury strategy.",
  },
  {
    id: "sell-gold",
    question: "Can I sell my gold in the future?",
    answer:
      "Yes. You can monitor your precious metals portfolio from your GoldCitizens account, sell when you choose, or request delivery of your physical gold.",
  },
  {
    id: "fixed-prices",
    question: "Are gold prices fixed?",
    answer:
      "No. Precious metal prices rise and fall with live market movements. GoldCitizens displays clear, regularly updated real-time market pricing so you can view current values with full transparency.",
  },
  {
    id: "fees",
    question: "What fees apply?",
    answer:
      "Any applicable pricing, product or storage fees are clearly shown before you complete a purchase or manage your holdings in your GoldCitizens account.",
  },
];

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

export default function BuyGoldFaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="buy-gold-faq"
      className="gold-faq-section"
      aria-labelledby="buy-gold-faq-heading"
    >
      <div className="gold-faq-inner">
        <div className="gold-faq-intro">
          <p className="gold-faq-eyebrow">FREQUENTLY ASKED QUESTIONS</p>
          <h2 id="buy-gold-faq-heading" className="gold-faq-heading">
            Common Questions About Buying Gold.
          </h2>
          <p className="gold-faq-desc">
            Get clear answers to some of the most common questions about buying
            and owning physical gold.
          </p>
        </div>

        <div className="gold-faq-list" role="list">
          {GOLD_FAQS.map((item) => {
            const isOpen = openId === item.id;
            const triggerId = `gold-faq-trigger-${item.id}`;
            const panelId = `gold-faq-panel-${item.id}`;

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
