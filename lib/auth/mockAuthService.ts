import { findCountryByCode } from "./countries";
import type {
  AuthServiceAdapter,
  AuthServiceResult,
  AuthUserSessionPreview,
  GoalPresetId,
  RegistrationDraft,
} from "./types";
import { parseGramsAmount } from "./validation";

/**
 * FRONTEND-ONLY PROTOTYPE CONFIGURATION & MOCK SERVICE ADAPTER
 *
 * Replace each method inside `mockAuthService` with real backend API calls
 * (`fetch('/api/auth/...')` or your auth provider SDK) without modifying any UI components.
 *
 * Documented demo triggers for UI testing:
 * - OTP Verification:
 *   - `123456` -> Verified
 *   - `999999` -> Simulated expired OTP error
 *   - `888888` -> Simulated service unavailable error
 *   - `>= 5` consecutive failed attempts -> Simulated too many attempts lockout
 *   - Any other 6 digits -> Incorrect verification code error
 * - Registration Step 1:
 *   - Email `existing@goldcitizens.com` -> Simulated duplicate account error
 * - Login:
 *   - Email `invalid@goldcitizens.com` or `wrong@goldcitizens.com` -> Incorrect email/password error
 *   - Email `error@goldcitizens.com` -> Simulated general login service error
 *   - Any other valid email + non-empty password -> Enters frontend dashboard preview
 * - Reset Password:
 *   - URL token `expired` -> Expired reset link state
 *   - URL token `invalid` -> Invalid reset link state
 *   - Any other token (or no token query param in prototype mode) -> Valid reset flow
 */
export const DEMO_CONSTANTS = {
  OTP_CODE: "123456",
  OTP_EXPIRED_TRIGGER: "999999",
  OTP_SERVICE_ERROR_TRIGGER: "888888",
  OTP_MAX_ATTEMPTS: 5,
  RESEND_COOLDOWN_SEC: 30,
  DUPLICATE_EMAIL_TRIGGER: "existing@goldcitizens.com",
  LOGIN_INVALID_TRIGGERS: ["invalid@goldcitizens.com", "wrong@goldcitizens.com"],
  LOGIN_SERVICE_ERROR_TRIGGER: "error@goldcitizens.com",
  RESET_EXPIRED_TOKEN: "expired",
  RESET_INVALID_TOKEN: "invalid",
  SESSION_STORAGE_KEY: "gc_auth_demo_session_v1",
  DRAFT_STORAGE_KEY: "gc_auth_demo_draft_v1",
} as const;

export const GOAL_LABELS: Record<GoalPresetId, string> = {
  "buy-a-home": "Buy a Home",
  education: "Education",
  retirement: "Retirement",
  wedding: "Wedding",
  travel: "Travel",
  "build-wealth": "Build Wealth",
  "emergency-savings": "Emergency Savings",
  "something-else": "Something Else",
};

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

export function resolveGoalDisplayName(
  goalId: GoalPresetId | "",
  customName: string,
): string {
  if (!goalId) return "";
  if (goalId === "something-else") {
    return customName.trim() || "Custom Savings Goal";
  }
  return GOAL_LABELS[goalId];
}

export function saveDemoSessionPreview(session: AuthUserSessionPreview): void {
  try {
    window.sessionStorage.setItem(
      DEMO_CONSTANTS.SESSION_STORAGE_KEY,
      JSON.stringify(session),
    );
  } catch {
    // Ignore storage quota or private mode failures in prototype preview
  }
}

export function readDemoSessionPreview(): AuthUserSessionPreview | null {
  try {
    const raw = window.sessionStorage.getItem(DEMO_CONSTANTS.SESSION_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as AuthUserSessionPreview;
  } catch {
    return null;
  }
}

export function clearDemoSessionPreview(): void {
  try {
    window.sessionStorage.removeItem(DEMO_CONSTANTS.SESSION_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function saveRegistrationDraft(draft: RegistrationDraft): void {
  try {
    window.sessionStorage.setItem(
      DEMO_CONSTANTS.DRAFT_STORAGE_KEY,
      JSON.stringify(draft),
    );
  } catch {
    // Ignore storage errors
  }
}

export function readRegistrationDraft(): RegistrationDraft | null {
  try {
    const raw = window.sessionStorage.getItem(DEMO_CONSTANTS.DRAFT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as RegistrationDraft;
  } catch {
    return null;
  }
}

export function clearRegistrationDraft(): void {
  try {
    window.sessionStorage.removeItem(DEMO_CONSTANTS.DRAFT_STORAGE_KEY);
  } catch {
    // Ignore storage errors
  }
}

export const mockAuthService: AuthServiceAdapter = {
  async requestEmailVerification({ email }) {
    await wait(550);
    if (email.trim().toLowerCase() === DEMO_CONSTANTS.DUPLICATE_EMAIL_TRIGGER) {
      return {
        ok: false,
        errorCode: "DUPLICATE_EMAIL",
        message: "An account with this email address already exists. Please log in instead.",
      };
    }
    return {
      ok: true,
      data: { resendCooldownSec: DEMO_CONSTANTS.RESEND_COOLDOWN_SEC },
    };
  },

  async verifyEmailOtp({ code, attemptCount }): Promise<AuthServiceResult<{ verified: boolean }>> {
    await wait(500);
    const trimmed = code.trim();

    if (trimmed === DEMO_CONSTANTS.OTP_SERVICE_ERROR_TRIGGER) {
      return {
        ok: false,
        errorCode: "SERVICE_UNAVAILABLE",
        message: "Verification service is temporarily unavailable. Please try again shortly.",
      };
    }

    if (attemptCount + 1 >= DEMO_CONSTANTS.OTP_MAX_ATTEMPTS && trimmed !== DEMO_CONSTANTS.OTP_CODE) {
      return {
        ok: false,
        errorCode: "TOO_MANY_ATTEMPTS",
        message: "Too many unsuccessful verification attempts. Please request a new code.",
      };
    }

    if (trimmed === DEMO_CONSTANTS.OTP_EXPIRED_TRIGGER) {
      return {
        ok: false,
        errorCode: "EXPIRED_OTP",
        message: "This verification code has expired. Please request a new code.",
      };
    }

    if (trimmed !== DEMO_CONSTANTS.OTP_CODE) {
      return {
        ok: false,
        errorCode: "INVALID_OTP",
        message: "That code doesn't look right. Please check it and try again.",
      };
    }

    return {
      ok: true,
      data: { verified: true },
    };
  },

  async resendEmailOtp() {
    await wait(450);
    return {
      ok: true,
      data: { resendCooldownSec: DEMO_CONSTANTS.RESEND_COOLDOWN_SEC },
    };
  },

  async completeRegistration({ draft }) {
    await wait(650);
    const country = findCountryByCode(draft.countryOfResidence);
    const grams = parseGramsAmount(draft.goal.targetGrams);
    const session: AuthUserSessionPreview = {
      mode: "frontend-prototype",
      email: draft.email.trim(),
      firstName: draft.firstName.trim(),
      lastName: draft.lastName.trim(),
      countryName: country?.name,
      phoneDisplay: `${draft.phoneDialCode} ${draft.phoneNumber.trim()}`,
      authenticatedAt: new Date().toISOString(),
      goal: {
        label: resolveGoalDisplayName(draft.goal.goalId, draft.goal.customGoalName),
        metals: draft.goal.metals,
        targetGrams: Number.isFinite(grams) && grams > 0 ? grams : undefined,
        targetDate: draft.goal.targetDate || undefined,
      },
    };
    saveDemoSessionPreview(session);
    clearRegistrationDraft();
    return { ok: true, data: { session } };
  },

  async login({ email, rememberMe }) {
    await wait(550);
    const normalized = email.trim().toLowerCase();

    if (normalized === DEMO_CONSTANTS.LOGIN_SERVICE_ERROR_TRIGGER) {
      return {
        ok: false,
        errorCode: "SERVICE_UNAVAILABLE",
        message: "Unable to sign in right now. Please try again in a moment.",
      };
    }

    if (DEMO_CONSTANTS.LOGIN_INVALID_TRIGGERS.includes(normalized as "invalid@goldcitizens.com")) {
      return {
        ok: false,
        errorCode: "INVALID_CREDENTIALS",
        message: "The email or password you entered is incorrect. Please try again.",
      };
    }

    const existing = readDemoSessionPreview();
    const session: AuthUserSessionPreview = {
      mode: "frontend-prototype",
      email: email.trim(),
      firstName: existing?.email === email.trim() ? existing.firstName : undefined,
      lastName: existing?.email === email.trim() ? existing.lastName : undefined,
      countryName: existing?.email === email.trim() ? existing.countryName : undefined,
      phoneDisplay: existing?.email === email.trim() ? existing.phoneDisplay : undefined,
      rememberMe,
      authenticatedAt: new Date().toISOString(),
      goal: existing?.email === email.trim() ? existing.goal : undefined,
    };
    saveDemoSessionPreview(session);

    return { ok: true, data: { session } };
  },

  async requestPasswordReset() {
    await wait(500);
    return {
      ok: true,
      data: { resendCooldownSec: DEMO_CONSTANTS.RESEND_COOLDOWN_SEC },
    };
  },

  async verifyRecoveryOtp({ code, attemptCount }) {
    await wait(450);
    const trimmed = code.trim();

    if (trimmed === DEMO_CONSTANTS.OTP_SERVICE_ERROR_TRIGGER) {
      return {
        ok: false,
        errorCode: "SERVICE_UNAVAILABLE",
        message: "Verification service is temporarily unavailable. Please try again shortly.",
      };
    }

    if (trimmed === DEMO_CONSTANTS.OTP_EXPIRED_TRIGGER) {
      return {
        ok: false,
        errorCode: "EXPIRED_OTP",
        message: "This verification code has expired. Please request a new code.",
      };
    }

    if (attemptCount + 1 >= DEMO_CONSTANTS.OTP_MAX_ATTEMPTS && trimmed === "000000") {
      return {
        ok: false,
        errorCode: "TOO_MANY_ATTEMPTS",
        message: "Too many unsuccessful verification attempts. Please request a new code.",
      };
    }

    if (trimmed === "000000") {
      return {
        ok: false,
        errorCode: "INVALID_OTP",
        message: "That code doesn't look right. Please check it and try again.",
      };
    }

    // In this frontend prototype, any other complete 6-digit code advances to Reset Password.
    return {
      ok: true,
      data: { verified: true },
    };
  },

  async validateResetToken({ token }) {
    const clean = token.trim().toLowerCase();
    if (clean === DEMO_CONSTANTS.RESET_EXPIRED_TOKEN) {
      return {
        ok: false,
        errorCode: "EXPIRED_TOKEN",
        message: "This password reset link has expired. Please request a new one.",
      };
    }
    if (clean === DEMO_CONSTANTS.RESET_INVALID_TOKEN) {
      return {
        ok: false,
        errorCode: "INVALID_TOKEN",
        message: "This password reset link is invalid or has already been used.",
      };
    }
    return { ok: true, data: { valid: true } };
  },

  async resetPassword({ token }) {
    await wait(600);
    const clean = token.trim().toLowerCase();
    if (clean === DEMO_CONSTANTS.RESET_EXPIRED_TOKEN) {
      return {
        ok: false,
        errorCode: "EXPIRED_TOKEN",
        message: "This password reset link has expired. Please request a new one.",
      };
    }
    if (clean === DEMO_CONSTANTS.RESET_INVALID_TOKEN) {
      return {
        ok: false,
        errorCode: "INVALID_TOKEN",
        message: "This password reset link is invalid. Please request a new one.",
      };
    }
    return {
      ok: true,
      data: { updated: true },
    };
  },
};
