import type {
  GoalSelectionData,
  MetalChoice,
  PasswordEvaluation,
  PasswordRuleResult,
  PasswordStrengthLevel,
} from "./types";
import { findCountryByCode } from "./countries";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HAS_UPPER = /[A-Z]/;
const HAS_LOWER = /[a-z]/;
const HAS_NUMBER = /\d/;
const HAS_SPECIAL = /[^A-Za-z0-9\s]/;

export function validateEmail(raw: string): string | null {
  const value = raw.trim();
  if (!value) return "Email address is required.";
  if (!EMAIL_PATTERN.test(value)) return "Enter a valid email address.";
  return null;
}

export function evaluatePassword(password: string): PasswordEvaluation {
  const rules: PasswordRuleResult[] = [
    {
      id: "length",
      label: "At least 8 characters",
      met: password.length >= 8,
    },
    {
      id: "uppercase",
      label: "At least one uppercase letter",
      met: HAS_UPPER.test(password),
    },
    {
      id: "lowercase",
      label: "At least one lowercase letter",
      met: HAS_LOWER.test(password),
    },
    {
      id: "number",
      label: "At least one number",
      met: HAS_NUMBER.test(password),
    },
    {
      id: "special",
      label: "At least one special character (e.g. ! @ # $ %)",
      met: HAS_SPECIAL.test(password),
    },
  ];

  const metCount = rules.filter((r) => r.met).length;
  const allMet = metCount === rules.length;

  let strength: PasswordStrengthLevel = "Weak";
  let score: 1 | 2 | 3 | 4 = 1;

  if (!password) {
    strength = "Weak";
    score = 1;
  } else if (allMet && password.length >= 12) {
    strength = "Strong";
    score = 4;
  } else if (allMet) {
    strength = "Strong";
    score = 3;
  } else if (metCount >= 3 && password.length >= 8) {
    strength = "Fair";
    score = 2;
  } else {
    strength = "Weak";
    score = 1;
  }

  return { rules, allMet, strength, score };
}

export function validateCreatePassword(password: string): string | null {
  if (!password) return "Password is required.";
  if (password.length < 8) return "Password must contain at least 8 characters.";
  if (!HAS_UPPER.test(password)) {
    return "Password must include at least one uppercase letter.";
  }
  if (!HAS_LOWER.test(password)) {
    return "Password must include at least one lowercase letter.";
  }
  if (!HAS_NUMBER.test(password)) {
    return "Password must include at least one number.";
  }
  if (!HAS_SPECIAL.test(password)) {
    return "Password must include at least one special character.";
  }
  return null;
}

export function validateLoginPassword(password: string): string | null {
  if (!password) return "Password is required.";
  return null;
}

export function validateConfirmPassword(
  password: string,
  confirmPassword: string,
): string | null {
  if (!confirmPassword) return "Please confirm your password.";
  if (password !== confirmPassword) return "Passwords do not match.";
  return null;
}

export function validateFirstName(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "First name is required.";
  if (trimmed.length < 2) return "First name must be at least 2 characters.";
  return null;
}

export function validateLastName(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Last name is required.";
  if (trimmed.length < 2) return "Last name must be at least 2 characters.";
  return null;
}

export function sanitizePhoneDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function validatePhoneNumber(
  rawPhone: string,
  countryCode: string,
): string | null {
  const trimmed = rawPhone.trim();
  if (!trimmed) return "Phone number is required.";

  // Reject clearly alphabetic strings inside phone input
  if (/[A-Za-z]/.test(trimmed)) {
    return "Enter a valid phone number.";
  }

  const digits = sanitizePhoneDigits(trimmed);
  const country = findCountryByCode(countryCode);
  const min = country?.minDigits ?? 6;
  const max = country?.maxDigits ?? 15;

  if (digits.length < min || digits.length > max) {
    return "Enter a valid phone number.";
  }
  return null;
}

export function validateCountryOfResidence(countryCode: string): string | null {
  if (!countryCode || !findCountryByCode(countryCode)) {
    return "Please select your country of residence.";
  }
  return null;
}

export interface GoalValidationErrors {
  goalId?: string;
  customGoalName?: string;
  targetGrams?: string;
  targetDate?: string;
}

export function parseGramsAmount(raw: string): number {
  const cleaned = raw.replace(/,/g, "").trim();
  if (!cleaned) return Number.NaN;
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : Number.NaN;
}

export function formatGramsDisplay(
  rawOrNumber: string | number | undefined,
): string {
  if (rawOrNumber === undefined) return "Not specified";
  const n =
    typeof rawOrNumber === "number" ? rawOrNumber : parseGramsAmount(rawOrNumber);
  if (!Number.isFinite(n) || n <= 0) return "Not specified";
  const hasDecimals = Math.abs(n % 1) > 0.0001;
  return `${new Intl.NumberFormat("en-GB", {
    maximumFractionDigits: hasDecimals ? 2 : 0,
  }).format(n)} g`;
}

export function formatSelectedMetals(metals: ReadonlyArray<MetalChoice>): string {
  if (!metals || metals.length === 0) return "Not selected";
  if (metals.length === 1) return metals[0];
  return `${metals[0]} & ${metals[1]}`;
}

export function validateGoalSetup(goal: GoalSelectionData): GoalValidationErrors {
  const errors: GoalValidationErrors = {};

  if (!goal.goalId) {
    errors.goalId = "Please choose a savings goal.";
  }

  if (goal.goalId === "something-else") {
    const custom = goal.customGoalName.trim();
    if (!custom) {
      errors.customGoalName = "Please name your custom savings goal.";
    } else if (custom.length < 2) {
      errors.customGoalName = "Goal name must be at least 2 characters.";
    }
  }

  const hasSelectedMetal = goal.metals.length > 0;
  const trimmedGrams = goal.targetGrams.trim();
  const grams = parseGramsAmount(goal.targetGrams);

  if (hasSelectedMetal && !trimmedGrams) {
    errors.targetGrams = "Please enter your target weight in grams.";
  } else if (trimmedGrams) {
    if (!Number.isFinite(grams) || grams <= 0) {
      errors.targetGrams = "Enter a valid target weight greater than 0 g.";
    } else if (grams > 1_000_000) {
      errors.targetGrams = "Target weight cannot exceed 1,000,000 g.";
    }
  }

  if (goal.targetDate) {
    const selected = new Date(goal.targetDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(selected.getTime())) {
      errors.targetDate = "Enter a valid target date.";
    } else if (selected < today) {
      errors.targetDate = "Target date must be today or in the future.";
    }
  }

  return errors;
}

export function formatTargetDateDisplay(isoDate: string): string {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-GB", {
    month: "long",
    year: "numeric",
  }).format(parsed);
}
