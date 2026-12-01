"use client";

import type { ReactNode } from "react";
import type { GoalPresetId } from "@/lib/auth/types";

interface GoalSelectionCardProps {
  id: GoalPresetId;
  label: string;
  selected: boolean;
  onSelect: (id: GoalPresetId) => void;
}

const GOAL_ICONS: Record<GoalPresetId, ReactNode> = {
  "buy-a-home": (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M3.5 10.5L12 3.5L20.5 10.5V19.5A1 1 0 0 1 19.5 20.5H4.5A1 1 0 0 1 3.5 19.5V10.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.5 20.5V14H14.5V20.5" stroke="currentColor" strokeWidth="1.65" />
    </svg>
  ),
  education: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M2.5 9.5L12 5L21.5 9.5L12 14L2.5 9.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 11.8V16.2C6.5 17.8 9 19 12 19C15 19 17.5 17.8 17.5 16.2V11.8"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <path d="M21 10.5V15.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    </svg>
  ),
  retirement: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.65" />
      <path
        d="M12 7.5V12.2L15 14"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  ),
  wedding: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <circle cx="9.2" cy="13.5" r="5" stroke="currentColor" strokeWidth="1.65" />
      <circle cx="14.8" cy="13.5" r="5" stroke="currentColor" strokeWidth="1.65" />
      <path
        d="M12 6.5L13.6 4.5H10.4L12 6.5Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
    </svg>
  ),
  travel: (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.65" />
      <path
        d="M12 3.5V20.5M3.5 12H20.5M12 3.5C14.5 6 15.8 8.8 15.8 12C15.8 15.2 14.5 18 12 20.5M12 3.5C9.5 6 8.2 8.8 8.2 12C8.2 15.2 9.5 18 12 20.5"
        stroke="currentColor"
        strokeWidth="1.35"
      />
    </svg>
  ),
  "build-wealth": (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M4 17L9.5 11.5L13.5 14.5L20 7.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.5 7.5H20V12"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  "emergency-savings": (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M12 3.5L5 6.5V12C5 16.4 8 20.1 12 21.5C16 20.1 19 16.4 19 12V6.5L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M12 8.5V14.5M9 11.5H15"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  ),
  "something-else": (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
      <path
        d="M12 4L14.2 9.2L19.8 9.8L15.6 13.5L16.8 19L12 16.1L7.2 19L8.4 13.5L4.2 9.8L9.8 9.2L12 4Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  ),
};

export default function GoalSelectionCard({
  id,
  label,
  selected,
  onSelect,
}: GoalSelectionCardProps) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      className="auth-goal-card"
      data-selected={selected}
      onClick={() => onSelect(id)}
    >
      <span className="auth-goal-icon" aria-hidden="true">
        {GOAL_ICONS[id]}
      </span>
      <span className="auth-goal-name">{label}</span>
      <span className="auth-goal-check" aria-hidden="true">
        {selected ? "✓" : ""}
      </span>
    </button>
  );
}
