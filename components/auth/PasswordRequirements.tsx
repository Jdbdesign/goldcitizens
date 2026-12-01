"use client";

import type { PasswordRuleResult } from "@/lib/auth/types";

interface PasswordRequirementsProps {
  rules: PasswordRuleResult[];
  hasInteracted: boolean;
}

function InfoCircleIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10 9V14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <circle cx="10" cy="6.4" r="0.9" fill="currentColor" />
    </svg>
  );
}

export default function PasswordRequirements({
  rules,
  hasInteracted,
}: PasswordRequirementsProps) {
  return (
    <div className="auth-pw-panel" aria-label="Password requirements">
      <div className="auth-pw-panel-head">
        <span className="auth-pw-info-icon" aria-hidden="true">
          <InfoCircleIcon />
        </span>
        <span className="auth-pw-panel-title">Your password should include:</span>
      </div>

      <ul className="auth-pw-list">
        {rules.map((rule) => {
          const state = rule.met ? "met" : hasInteracted ? "unmet" : "idle";
          return (
            <li key={rule.id} className="auth-pw-item" data-state={state}>
              <span className="auth-pw-check" aria-hidden="true">
                {rule.met ? (
                  <svg viewBox="0 0 12 10" width="12" height="10" fill="none">
                    <path
                      d="M1.5 5.2L4.5 8.2L10.5 1.8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                ) : (
                  <svg viewBox="0 0 12 12" width="10" height="10" fill="none">
                    <circle
                      cx="6"
                      cy="6"
                      r="3.2"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                )}
              </span>
              <span>{rule.label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
