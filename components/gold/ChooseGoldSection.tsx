import Image from "next/image";
import chooseGoldBullionImg from "@/public/images/choose-gold-bullion-bar.jpg";

interface ChooseGoldFeature {
  id: "bullion-bars" | "lbma-refiners" | "transparent-pricing";
  title: string;
  description: string;
}

const FEATURES: ReadonlyArray<ChooseGoldFeature> = [
  {
    id: "bullion-bars",
    title: "Gold bullion bars",
    description: "Investment-grade gold",
  },
  {
    id: "lbma-refiners",
    title: "LBMA-certified refiners",
    description: "Globally recognised standards",
  },
  {
    id: "transparent-pricing",
    title: "Transparent pricing",
    description: "Clear, up-to-date market prices",
  },
];

function FeatureIcon({ id }: { id: ChooseGoldFeature["id"] }) {
  if (id === "bullion-bars") {
    return (
      <svg
        viewBox="0 0 36 36"
        width="36"
        height="36"
        fill="none"
        aria-hidden="true"
      >
        {/* Top bar */}
        <path
          d="M13.5 9.5L18 7.5L22.5 9.5L24 14.5H12L13.5 9.5Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        {/* Middle-left & middle-right bars */}
        <path
          d="M8.5 16.5L13 14.5L17.5 16.5L18.5 21.5H7.5L8.5 16.5Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d="M18.5 16.5L23 14.5L27.5 16.5L28.5 21.5H17.5L18.5 16.5Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        {/* Bottom three bars */}
        <path
          d="M4.5 23.5L8.5 21.5L12.5 23.5L13.5 28.5H3.5L4.5 23.5Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d="M14 23.5L18 21.5L22 23.5L23 28.5H13L14 23.5Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
        <path
          d="M23.5 23.5L27.5 21.5L31.5 23.5L32.5 28.5H22.5L23.5 23.5Z"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (id === "lbma-refiners") {
    return (
      <svg
        viewBox="0 0 36 36"
        width="36"
        height="36"
        fill="none"
        aria-hidden="true"
      >
        <circle
          cx="18"
          cy="14"
          r="9"
          stroke="currentColor"
          strokeWidth="1.65"
        />
        <circle
          cx="18"
          cy="14"
          r="5.5"
          stroke="currentColor"
          strokeWidth="1.5"
        />
        <path
          d="M13 21.6V30.5L18 27.5L23 30.5V21.6"
          stroke="currentColor"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 36 36"
      width="36"
      height="36"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10.5 7.5H25.5L31 15L18 29.5L5 15L10.5 7.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M5 15H31"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M10.5 7.5L14 15L18 29.5L22 15L25.5 7.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function ChooseGoldSection() {
  return (
    <section
      id="choose-gold"
      className="choose-gold-section"
      aria-labelledby="choose-gold-heading"
    >
      <div className="choose-gold-inner">
        <div className="choose-gold-media">
          <Image
            src={chooseGoldBullionImg}
            alt="Investment-grade cast gold bullion bar resting on dark textured slate"
            fill
            sizes="(max-width: 1023px) 100vw, 28vw"
            className="choose-gold-img"
          />
        </div>

        <div className="choose-gold-content">
          <p className="choose-gold-eyebrow">CHOOSE HOW MUCH GOLD TO OWN</p>
          <h2 id="choose-gold-heading" className="choose-gold-heading">
            Start With What Works for You.
          </h2>
          <p className="choose-gold-desc">
            Buy high-quality, investment-grade gold bullion from trusted,
            LBMA-certified refiners. Choose from a range of products and weights
            to suit your goals and budget.
          </p>

          <ul className="choose-gold-features" aria-label="Gold buying highlights">
            {FEATURES.map((feature) => (
              <li key={feature.id} className="choose-gold-feature">
                <span className="choose-gold-icon" aria-hidden="true">
                  <FeatureIcon id={feature.id} />
                </span>
                <div className="choose-gold-feature-copy">
                  <h3 className="choose-gold-feature-title">{feature.title}</h3>
                  <p className="choose-gold-feature-desc">
                    {feature.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
