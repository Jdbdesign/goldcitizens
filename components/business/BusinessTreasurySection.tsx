import Image from "next/image";
import Link from "next/link";
import bullionImg from "@/public/images/business-treasury-bullion.png";

/**
 * Future route destinations for Business onboarding and specialist contact.
 * Kept null until dedicated routes exist so buttons never route to 404s.
 */
const BUSINESS_ACCOUNT_HREF: string | null = null;
const TALK_TO_EXPERT_HREF: string | null = null;

function CtaArrow() {
  return (
    <svg
      className="btn-arrow treasury-arrow"
      viewBox="0 0 18 12"
      width="16"
      height="11"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M1 6H16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M11.5 1.5L16 6L11.5 10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function BusinessTreasurySection() {
  return (
    <section
      id="business-treasury"
      className="treasury-section"
      aria-labelledby="business-treasury-heading"
    >
      <div className="treasury-media" aria-hidden="true">
        <Image
          src={bullionImg}
          alt=""
          fill
          sizes="100vw"
          quality={95}
          className="treasury-bg-img"
        />
      </div>

      <div className="treasury-inner">
        <div className="treasury-copy">
          <p className="treasury-eyebrow">GOLDCITIZENS FOR BUSINESS</p>
          <h2 id="business-treasury-heading" className="treasury-heading">
            A Modern Treasury
            <br />
            for a More Resilient
            <br />
            Business
          </h2>
          <p className="treasury-desc">
            Hold, grow and deploy value with physical gold, silver and platinum — all in one secure,
            global business account.
          </p>

          <div className="treasury-actions">
            {BUSINESS_ACCOUNT_HREF ? (
              <Link href={BUSINESS_ACCOUNT_HREF} className="btn btn-sm treasury-cta-primary">
                <span className="btn-label">Open a Business Account</span>
                <CtaArrow />
              </Link>
            ) : (
              <button
                type="button"
                className="btn btn-sm treasury-cta-primary treasury-cta-unconfigured"
                aria-disabled="true"
                title="Business account onboarding coming soon"
              >
                <span className="btn-label">Open a Business Account</span>
                <CtaArrow />
              </button>
            )}

            {TALK_TO_EXPERT_HREF ? (
              <Link href={TALK_TO_EXPERT_HREF} className="btn btn-sm treasury-cta-secondary">
                <span className="btn-label">Talk to an Expert</span>
              </Link>
            ) : (
              <button
                type="button"
                className="btn btn-sm treasury-cta-secondary treasury-cta-unconfigured"
                aria-disabled="true"
                title="Expert contact scheduling coming soon"
              >
                <span className="btn-label">Talk to an Expert</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
