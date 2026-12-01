import Image from "next/image";
import whyOwnGoldNuggetsImg from "@/public/images/why-own-gold-nuggets.png";

interface GoldBenefitItem {
  id: "store-of-value" | "scarce-asset" | "wealth-diversifier";
  title: string;
  description: string;
}

const BENEFITS: ReadonlyArray<GoldBenefitItem> = [
  {
    id: "store-of-value",
    title: "A recognised store of value",
    description: "A proven history across generations.",
  },
  {
    id: "scarce-asset",
    title: "A scarce, tangible asset",
    description: "Limited supply and enduring demand.",
  },
  {
    id: "wealth-diversifier",
    title: "A diversifier for your wealth",
    description: "A complementary part of a broader strategy.",
  },
];

function BenefitIcon({ id }: { id: GoldBenefitItem["id"] }) {
  if (id === "store-of-value") {
    return (
      <svg
        viewBox="0 0 28 28"
        width="28"
        height="28"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M14 4L24 9.5L14 15L4 9.5L14 4Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 14.5L14 20L24 14.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 19.5L14 25L24 19.5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === "scarce-asset") {
    return (
      <svg
        viewBox="0 0 28 28"
        width="28"
        height="28"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M14 3.5L22.5 7V13.8C22.5 19.1 18.8 23.4 14 25C9.2 23.4 5.5 19.1 5.5 13.8V7L14 3.5Z"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M10.4 14.2L12.9 16.7L17.8 11.4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 28 28"
      width="28"
      height="28"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="4.5"
        y="17.5"
        width="4.5"
        height="6.5"
        rx="0.7"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <rect
        x="11.75"
        y="13.5"
        width="4.5"
        height="10.5"
        rx="0.7"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <rect
        x="19"
        y="9.5"
        width="4.5"
        height="14.5"
        rx="0.7"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <path
        d="M5 12.5L11.5 7.5L15 9.8L22.5 4"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M18.5 3.8H22.7V8"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WhyOwnGoldSection() {
  return (
    <section
      id="why-own-gold"
      className="why-own-gold-section"
      aria-labelledby="why-own-gold-heading"
    >
      <div className="why-own-gold-inner">
        <div className="why-own-gold-media">
          <Image
            src={whyOwnGoldNuggetsImg}
            alt="Natural golden nuggets resting on dark textured slate stone"
            fill
            sizes="(max-width: 1023px) 100vw, 30vw"
            className="why-own-gold-img"
          />
        </div>

        <div className="why-own-gold-copy">
          <p className="why-own-gold-eyebrow">WHY OWN GOLD?</p>
          <h2 id="why-own-gold-heading" className="why-own-gold-heading">
            More Than a Precious Metal.
          </h2>
          <p className="why-own-gold-desc">
            For centuries, gold has been valued around the world as a store of
            value. It is scarce, globally recognised and widely held as a way to
            diversify wealth over time. Many individuals and businesses choose
            physical gold as part of a long-term wealth strategy.
          </p>
        </div>

        <div className="why-own-gold-divider" aria-hidden="true" />

        <ul className="why-own-gold-benefits" aria-label="Key benefits of owning gold">
          {BENEFITS.map((benefit) => (
            <li key={benefit.id} className="why-own-gold-benefit">
              <span className="why-own-gold-icon" aria-hidden="true">
                <BenefitIcon id={benefit.id} />
              </span>
              <div className="why-own-gold-benefit-copy">
                <h3 className="why-own-gold-benefit-title">{benefit.title}</h3>
                <p className="why-own-gold-benefit-desc">{benefit.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
