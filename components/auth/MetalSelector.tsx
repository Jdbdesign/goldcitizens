"use client";

import type { ReactNode } from "react";
import type { MetalChoice } from "@/lib/auth/types";

interface MetalSelectorProps {
  values: MetalChoice[];
  onToggle: (metal: MetalChoice) => void;
}

function GoldBullionIcon() {
  return (
    <svg viewBox="0 0 36 28" width="32" height="24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="gc-gold-top" x1="6" y1="4" x2="30" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFF0B2" />
          <stop offset="52%" stopColor="#E1AB3E" />
          <stop offset="100%" stopColor="#B87A14" />
        </linearGradient>
        <linearGradient id="gc-gold-side" x1="4" y1="16" x2="32" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C4861C" />
          <stop offset="100%" stopColor="#7C4E07" />
        </linearGradient>
      </defs>
      {/* 3D Gold Bullion Ingot */}
      <path
        d="M9 5.5H27L32.5 16.5H3.5L9 5.5Z"
        fill="url(#gc-gold-top)"
        stroke="#945F0B"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 8.5H24.5L28 14H8L11.5 8.5Z"
        fill="rgb(255 247 205 / 0.35)"
        stroke="rgb(138 89 10 / 0.35)"
        strokeWidth="0.75"
      />
      <path
        d="M3.5 16.5H32.5L30.5 22.5H5.5L3.5 16.5Z"
        fill="url(#gc-gold-side)"
        stroke="#6E4405"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SilverBullionIcon() {
  return (
    <svg viewBox="0 0 36 28" width="32" height="24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="gc-silver-top" x1="6" y1="4" x2="30" y2="18" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="52%" stopColor="#D6DCE4" />
          <stop offset="100%" stopColor="#949EAA" />
        </linearGradient>
        <linearGradient id="gc-silver-side" x1="4" y1="16" x2="32" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A9B2BE" />
          <stop offset="100%" stopColor="#656F7C" />
        </linearGradient>
      </defs>
      {/* 3D Fine Silver Bullion Ingot */}
      <path
        d="M9 5.5H27L32.5 16.5H3.5L9 5.5Z"
        fill="url(#gc-silver-top)"
        stroke="#7A8491"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 8.5H24.5L28 14H8L11.5 8.5Z"
        fill="rgb(255 255 255 / 0.55)"
        stroke="rgb(112 122 135 / 0.35)"
        strokeWidth="0.75"
      />
      <path
        d="M3.5 16.5H32.5L30.5 22.5H5.5L3.5 16.5Z"
        fill="url(#gc-silver-side)"
        stroke="#5C6673"
        strokeWidth="1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const METALS: ReadonlyArray<{
  id: MetalChoice;
  tagline: string;
  icon: ReactNode;
}> = [
  { id: "Gold", tagline: "24k Fine Bullion", icon: <GoldBullionIcon /> },
  { id: "Silver", tagline: "999 Fine Silver", icon: <SilverBullionIcon /> },
];

export default function MetalSelector({ values, onToggle }: MetalSelectorProps) {
  return (
    <div className="auth-field">
      <div className="auth-field-header">
        <span className="auth-label">Choose Precious Metal</span>
        <span className="auth-optional-tag">Optional</span>
      </div>

      <div
        className="auth-metal-grid"
        role="group"
        aria-label="Optional precious metals for savings goal"
      >
        {METALS.map((metal) => {
          const selected = values.includes(metal.id);
          return (
            <button
              key={metal.id}
              type="button"
              aria-pressed={selected}
              className="auth-metal-card"
              data-metal={metal.id.toLowerCase()}
              data-selected={selected}
              onClick={() => onToggle(metal.id)}
            >
              <span className="auth-metal-chip" aria-hidden="true">
                {metal.icon}
              </span>
              <span className="auth-metal-text">
                <span className="auth-metal-name">{metal.id}</span>
                <span className="auth-metal-sub">{metal.tagline}</span>
              </span>
              <span className="auth-metal-check" aria-hidden="true">
                {selected ? "✓" : ""}
              </span>
            </button>
          );
        })}
      </div>

      <p className="auth-field-hint">
        Select Gold, Silver, both, or leave unselected to decide later.
      </p>
    </div>
  );
}
