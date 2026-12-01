import Image from "next/image";
import Link from "next/link";
import { ACCOUNT_REGISTRATION_HREFS } from "@/lib/navigation";
import buyGoldBullionImg from "@/public/images/buy-gold-hero-bullion.png";

function CtaArrow() {
  return (
    <svg
      className="btn-arrow gold-hero-arrow"
      viewBox="0 0 18 12"
      width="16"
      height="11"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 6H16"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
      <path
        d="M11.5 1.5L16 6L11.5 10.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function BuyGoldHero() {
  return (
    <section
      className="gold-hero"
      aria-labelledby="buy-gold-hero-heading"
    >
      <div className="gold-hero-media" aria-hidden="true">
        <Image
          src={buyGoldBullionImg}
          alt=""
          fill
          preload
          sizes="100vw"
          className="gold-hero-bg"
        />
      </div>

      <div className="gold-hero-inner">
        <div className="gold-hero-copy">
          <p className="gold-hero-eyebrow">GOLD. TANGIBLE VALUE.</p>
          <h1 id="buy-gold-hero-heading" className="gold-hero-heading">
            A Timeless Asset. A More Meaningful Way to Hold Wealth.
          </h1>
          <p className="gold-hero-desc">
            Discover physical gold with GoldCitizens. Build your personal
            collection or explore gold as part of your business reserves.
          </p>

          <div className="gold-hero-actions">
            <Link
              href={ACCOUNT_REGISTRATION_HREFS.personal}
              prefetch={false}
              className="btn btn-sm gold-hero-cta-primary"
            >
              <span className="btn-label">Buy Gold</span>
              <CtaArrow />
            </Link>

            <Link
              href="/business"
              prefetch={false}
              className="btn btn-sm treasury-cta-secondary gold-hero-cta-secondary"
            >
              <span className="btn-label">Explore Business Gold</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
