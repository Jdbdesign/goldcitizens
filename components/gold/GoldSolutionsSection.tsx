import Image from "next/image";
import Link from "next/link";
import businessFacadeImg from "@/public/images/solutions-business-facade.png";
import personalPiggyImg from "@/public/images/solutions-personal-piggy.png";

function PersonOutlineIcon() {
  return (
    <svg
      viewBox="0 0 26 26"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx="13"
        cy="8.5"
        r="4"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <path
        d="M5.5 21.5C5.5 17.6 8.85 15 13 15C17.15 15 20.5 17.6 20.5 21.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

function BriefcaseOutlineIcon() {
  return (
    <svg
      viewBox="0 0 26 26"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="8"
        width="19"
        height="13.5"
        rx="2.2"
        stroke="currentColor"
        strokeWidth="1.65"
      />
      <path
        d="M9.5 8V6C9.5 4.9 10.4 4 11.5 4H14.5C15.6 4 16.5 4.9 16.5 6V8"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path
        d="M3.5 13.2H22.5"
        stroke="currentColor"
        strokeWidth="1.65"
      />
    </svg>
  );
}

function CtaArrow() {
  return (
    <svg
      className="btn-arrow gold-solutions-arrow"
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

export default function GoldSolutionsSection() {
  return (
    <section
      id="gold-solutions"
      className="gold-solutions-section"
      aria-labelledby="gold-solutions-heading"
    >
      <div className="gold-solutions-inner">
        <div className="gold-solutions-intro">
          <p className="gold-solutions-eyebrow">
            GOLD FOR EVERY KIND OF AMBITION
          </p>
          <h2 id="gold-solutions-heading" className="gold-solutions-heading">
            Personal and Business Solutions for Physical Gold.
          </h2>
          <p className="gold-solutions-desc">
            Whether you&apos;re building personal wealth or managing business
            reserves, GoldCitizens makes it simple to buy and own physical gold.
          </p>
        </div>

        <article className="gold-solutions-card gold-solutions-card-personal">
          <div
            className="gold-solutions-media gold-solutions-media-personal"
            aria-hidden="true"
          >
            <Image
              src={personalPiggyImg}
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 24vw"
              className="gold-solutions-img gold-solutions-img-personal"
            />
          </div>

          <div className="gold-solutions-card-body">
            <div className="gold-solutions-card-top">
              <div className="gold-solutions-card-label">
                <span className="gold-solutions-card-icon" aria-hidden="true">
                  <PersonOutlineIcon />
                </span>
                <span className="gold-solutions-card-eyebrow">
                  For Individuals
                </span>
              </div>

              <h3 className="gold-solutions-card-heading">
                Build Your Gold Collection.
              </h3>
              <p className="gold-solutions-card-desc">
                Buy gold at your own pace and work towards your personal savings
                goals.
              </p>
            </div>

            <div className="gold-solutions-card-action">
              <Link
                href="/"
                prefetch={false}
                className="btn btn-sm gold-solutions-cta"
              >
                <span className="btn-label">Explore Personal Gold</span>
                <CtaArrow />
              </Link>
            </div>
          </div>
        </article>

        <article className="gold-solutions-card gold-solutions-card-business">
          <div
            className="gold-solutions-media gold-solutions-media-business"
            aria-hidden="true"
          >
            <Image
              src={businessFacadeImg}
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 28vw"
              className="gold-solutions-img gold-solutions-img-business"
            />
          </div>

          <div className="gold-solutions-card-body">
            <div className="gold-solutions-card-top">
              <div className="gold-solutions-card-label">
                <span className="gold-solutions-card-icon" aria-hidden="true">
                  <BriefcaseOutlineIcon />
                </span>
                <span className="gold-solutions-card-eyebrow">
                  For Businesses
                </span>
              </div>

              <h3 className="gold-solutions-card-heading">
                Make Gold Part of Your Business Reserves.
              </h3>
              <p className="gold-solutions-card-desc">
                Explore holding physical gold as part of a broader treasury
                strategy.
              </p>
            </div>

            <div className="gold-solutions-card-action">
              <Link
                href="/business"
                prefetch={false}
                className="btn btn-sm gold-solutions-cta"
              >
                <span className="btn-label">Explore Business Gold</span>
                <CtaArrow />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
