"use client";

import type { RegistrationStep } from "@/lib/auth/types";

interface AuthProgressIndicatorProps {
  currentStep: RegistrationStep;
}

const STEPS = [
  { step: 1 as const, label: "Create Account", shortLabel: "Account" },
  { step: 2 as const, label: "Verify Email", shortLabel: "Verify" },
  { step: 3 as const, label: "Personal Details", shortLabel: "Details" },
  { step: 4 as const, label: "Set Your Goal", shortLabel: "Goal" },
];

export default function AuthProgressIndicator({
  currentStep,
}: AuthProgressIndicatorProps) {
  const numericCurrent = currentStep === "success" ? 5 : currentStep;

  return (
    <nav className="auth-stepper" aria-label="Registration progress">
      <ol className="auth-stepper-list">
        {STEPS.map((item, idx) => {
          const isCompleted = numericCurrent > item.step;
          const isActive = numericCurrent === item.step;
          const state = isCompleted ? "completed" : isActive ? "active" : "upcoming";

          return (
            <li
              key={item.step}
              className="auth-step-item"
              data-state={state}
              aria-current={isActive ? "step" : undefined}
            >
              {idx > 0 ? (
                <span
                  className="auth-step-connector"
                  data-filled={numericCurrent > item.step - 1}
                  aria-hidden="true"
                />
              ) : null}

              <div className="auth-step-badge" aria-hidden="true">
                {isCompleted ? (
                  <svg viewBox="0 0 14 11" width="13" height="10" fill="none">
                    <path
                      d="M1.5 5.5L5.2 9.2L12.5 1.8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <span>{item.step}</span>
                )}
              </div>

              <span className="auth-step-label">
                <span className="auth-step-label-full">{item.label}</span>
                <span className="auth-step-label-short">{item.shortLabel}</span>
              </span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
