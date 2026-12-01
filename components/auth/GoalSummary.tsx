"use client";

import type { MetalChoice } from "@/lib/auth/types";
import {
  formatGramsDisplay,
  formatSelectedMetals,
  formatTargetDateDisplay,
} from "@/lib/auth/validation";

interface GoalSummaryProps {
  goalName: string;
  metals: ReadonlyArray<MetalChoice>;
  targetGrams?: string | number;
  targetDate?: string;
}

export default function GoalSummary({
  goalName,
  metals,
  targetGrams,
  targetDate,
}: GoalSummaryProps) {
  const formattedMetals = formatSelectedMetals(metals);
  const formattedTarget = formatGramsDisplay(targetGrams);
  const formattedDate = targetDate ? formatTargetDateDisplay(targetDate) : "";

  return (
    <div className="auth-goal-summary" aria-label="Savings goal summary">
      <div className="auth-goal-summary-head">Goal Summary</div>
      <dl className="auth-goal-summary-grid">
        <div className="auth-goal-summary-row">
          <dt>Goal</dt>
          <dd>{goalName || "Not selected yet"}</dd>
        </div>
        <div className="auth-goal-summary-row">
          <dt>Metal</dt>
          <dd>{formattedMetals}</dd>
        </div>
        <div className="auth-goal-summary-row">
          <dt>Target</dt>
          <dd>{formattedTarget}</dd>
        </div>
        {formattedDate ? (
          <div className="auth-goal-summary-row">
            <dt>Target date</dt>
            <dd>{formattedDate}</dd>
          </div>
        ) : null}
      </dl>
    </div>
  );
}
