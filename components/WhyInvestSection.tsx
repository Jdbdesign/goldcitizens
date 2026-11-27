import Image, { type StaticImageData } from "next/image";
import whyBuyBullionImg from "@/public/images/why-buy-bullion.png";
import whyBuyEasyImg from "@/public/images/why-buy-easy.png";
import whyBuyPurityImg from "@/public/images/why-buy-purity.png";
import whyBuyVaultImg from "@/public/images/why-buy-vault.png";

interface InvestCardItem {
  id: string;
  title: string;
  description: string;
  image: StaticImageData;
  alt: string;
  href: string;
}

const INVEST_CARDS: ReadonlyArray<InvestCardItem> = [
  {
    id: "easy-to-own",
    title: "Easy to Own",
    description:
      "Own physical precious metals without the complexity. Buy, manage and monitor your holdings through one simple platform.",
    image: whyBuyEasyImg,
    alt: "Stacked fine gold bullion bars representing simplified precious metals ownership",
    href: "#why-gold-citizens",
  },
  {
    id: "genuine-physical-bullion",
    title: "Genuine Physical Bullion",
    description:
      "Invest in tangible gold, silver and platinum. Your investment represents physical precious metals, not just digital exposure to market prices.",
    image: whyBuyBullionImg,
    alt: "Fine 999.9 one-kilogram physical gold bullion bar resting on dark stone",
    href: "#explore-precious-metals",
  },
  {
    id: "securely-stored",
    title: "Securely Stored",
    description:
      "Your precious metals are stored in secure professional vault facilities, with appropriate protection and transparent ownership records.",
    image: whyBuyVaultImg,
    alt: "Open high-security vault door revealing neatly stacked physical gold bars",
    href: "#why-gold-citizens",
  },
  {
    id: "certified-purity-quality",
    title: "Certified Purity & Quality",
    description:
      "Quality matters. Our bullion is sourced through trusted refining channels, with purity and authenticity at the heart of every investment.",
    image: whyBuyPurityImg,
    alt: "Laboratory purity analysis examining a physical 999.9 fine gold bar",
    href: "#market-comparison",
  },
];

function ArrowIcon() {
  return (
    <svg
      className="invest-arrow"
      viewBox="0 0 16 12"
      width="15"
      height="11"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 6h13M9.5 1.5L14 6l-4.5 4.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function WhyInvestSection() {
  return (
    <section
      id="why-invest"
      className="invest-section"
      aria-labelledby="why-invest-heading"
    >
      <div className="invest-inner">
        <header className="invest-header">
          <h2 id="why-invest-heading" className="invest-heading">
            Why Invest With GoldCitizens?
          </h2>
          <p className="invest-subtitle">
            A smarter, safer and more transparent way to own physical precious metals.
          </p>
        </header>

        <div className="invest-grid">
          {INVEST_CARDS.map((card) => (
            <a
              key={card.id}
              href={card.href}
              className="invest-card"
              aria-label={`${card.title} — Discover More`}
            >
              <div className="invest-media">
                <Image
                  src={card.image}
                  alt={card.alt}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 46vw, 92vw"
                  className="invest-img"
                />
                <div className="invest-media-overlay" aria-hidden="true" />
              </div>

              <div className="invest-body">
                <h3 className="invest-title">{card.title}</h3>
                <p className="invest-desc">{card.description}</p>
                <span className="invest-action">
                  <span className="invest-action-text">Discover More</span>
                  <ArrowIcon />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
