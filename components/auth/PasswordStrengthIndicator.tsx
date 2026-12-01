"use client";

import type { PasswordStrengthLevel } from "@/lib/auth/types";

interface PasswordStrengthIndicatorProps {
  password: string;
  strength: PasswordStrengthLevel;
  score: 1 | 2 | 3 | 4;
}

export default function PasswordStrengthIndicator({
  password,
  strength,
  score,
}: PasswordStrengthIndicatorProps) {
  const hasValue = password.length > 0;
  const activeSegments = hasValue ? score : 0;
  const levelKey = !hasValue
    ? "idle"
    : strength === "Strong"
      ? "strong"
      : strength === "Fair"
        ? "fair"
        : "weak";

  return (
    <div
      className="auth-strength-row"
      data-level={levelKey}
      aria-live="polite"
    >
      <div className="auth-strength-bars" aria-hidden="true">
        {[1, 2, 3, 4].map((seg) => (
          <span
            key={seg}
            className="auth-strength-segment"
            data-filled={seg <= activeSegments}
          />
        ))}
      </div>

      <span className="auth-strength-text">
        Password strength:{" "}
        <strong className="auth-strength-value" data-level={levelKey}>
          {hasValue ? strength : "Not set"}
        </strong>
      </span>
    </div>
  );
}
