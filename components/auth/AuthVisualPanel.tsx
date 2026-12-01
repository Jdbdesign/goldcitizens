"use client";

import Link from "next/link";
import { BRAND_NAV_WORDMARK } from "@/lib/navigation";

export interface AuthVisualPanelProps {
  eyebrow?: string;
  heading?: string;
  description?: string;
}

function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <path
        d="M12 3L4.5 6.2V11.8C4.5 16.55 7.7 20.65 12 22C16.3 20.65 19.5 16.55 19.5 11.8V6.2L12 3Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 12.2L11.1 14.3L15.4 9.8"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function BullionStackIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <path
        d="M12 4L3.5 8.5L12 13L20.5 8.5L12 4Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 12.2L12 16.7L20.5 12.2"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3.5 16L12 20.5L20.5 16"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TargetGoalIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <circle cx="11.5" cy="12.5" r="7.5" stroke="currentColor" strokeWidth="1.65" />
      <circle cx="11.5" cy="12.5" r="4" stroke="currentColor" strokeWidth="1.65" />
      <path
        d="M14.5 9.5L20 4M20 4H16.5M20 4V7.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const TRUST_INDICATORS = [
  { id: "trusted", label: "Trusted & Secure", icon: <ShieldCheckIcon /> },
  { id: "ownership", label: "Physical Ownership", icon: <BullionStackIcon /> },
  { id: "goals", label: "Goal-Based Savings", icon: <TargetGoalIcon /> },
] as const;

export default function AuthVisualPanel({
  eyebrow = "OWN. GROW. PRESERVE.",
  heading = "Create your GoldCitizens account.",
  description = "Start your precious-metals journey in minutes. Secure your account, verify your email and set your savings goals.",
}: AuthVisualPanelProps) {
  return (
    <aside className="auth-visual-panel" aria-label="GoldCitizens brand overview">
      {/* Full-bleed background visual filling all four edges of the panel */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/auth-piggy-bank.png"
        alt="GoldCitizens transparent glass vault piggy bank filled with gold and silver bullion bars and coins"
        width={941}
        height={1672}
        className="auth-visual-bg"
      />

      {/* Subtle readability scrim behind text & bottom trust bar without dimming center piggy bank */}
      <div className="auth-visual-scrim" aria-hidden="true" />

      <div className="auth-visual-top">
        <Link href="/" className="auth-brand-logo" prefetch={false}>
          {BRAND_NAV_WORDMARK}
        </Link>

        <div className="auth-visual-copy">
          <p className="auth-visual-eyebrow">{eyebrow}</p>
          <h1 className="auth-visual-heading">{heading}</h1>
          <p className="auth-visual-desc">{description}</p>
        </div>
      </div>

      <div className="auth-visual-spacer" aria-hidden="true" />

      <ul className="auth-trust-list" aria-label="Key account benefits">
        {TRUST_INDICATORS.map((item) => (
          <li key={item.id} className="auth-trust-item">
            <span className="auth-trust-icon" aria-hidden="true">
              {item.icon}
            </span>
            <span className="auth-trust-label">{item.label}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}
