import Image from "next/image";
import qualityGoldBarsImg from "@/public/images/quality-gold-bars.png";

const QUALITY_CHECKLIST: ReadonlyArray<string> = [
  "High purity (999.9 fine gold)",
  "Trusted, LBMA-certified refiners",
  "Clear product specifications",
  "Authenticity and ownership records",
  "Transparent, real-time pricing",
];

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      width="18"
      height="18"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 10.5L8 14.5L16 6"
        stroke="currentColor"
        strokeWidth="2.15"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function GoldQualitySection() {
  return (
    <section
      id="gold-quality"
      className="gold-quality-section"
      aria-labelledby="gold-quality-heading"
    >
      <div className="gold-quality-inner">
        <div className="gold-quality-media">
          <Image
            src={qualityGoldBarsImg}
            alt="Two stacked piles of fine gold bullion bars illuminated in warm light"
            fill
            sizes="(max-width: 1023px) 100vw, 28vw"
            className="gold-quality-img"
          />
        </div>

        <div className="gold-quality-copy">
          <p className="gold-quality-eyebrow">QUALITY YOU CAN UNDERSTAND</p>
          <h2 id="gold-quality-heading" className="gold-quality-heading">
            Know Exactly What You’re Buying.
          </h2>
          <p className="gold-quality-desc">
            We offer high-purity gold from reputable, LBMA-certified refiners,
            with clear product information and full transparency so you can buy
            with confidence.
          </p>
        </div>

        <div className="gold-quality-divider" aria-hidden="true" />

        <ul
          className="gold-quality-list"
          aria-label="Gold quality and transparency standards"
        >
          {QUALITY_CHECKLIST.map((item) => (
            <li key={item} className="gold-quality-item">
              <span className="gold-quality-check" aria-hidden="true">
                <CheckIcon />
              </span>
              <span className="gold-quality-item-text">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
