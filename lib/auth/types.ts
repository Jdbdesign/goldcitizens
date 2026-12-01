export type RegistrationStep = 1 | 2 | 3 | 4 | "success";

export type PasswordStrengthLevel = "Weak" | "Fair" | "Strong";

export type MetalChoice = "Gold" | "Silver";

export type GoalPresetId =
  | "buy-a-home"
  | "education"
  | "retirement"
  | "wedding"
  | "travel"
  | "build-wealth"
  | "emergency-savings"
  | "something-else";

export interface CountryOption {
  code: string;
  name: string;
  dialCode: string;
  minDigits: number;
  maxDigits: number;
}

export interface PasswordRuleResult {
  id: "length" | "uppercase" | "lowercase" | "number" | "special";
  label: string;
  met: boolean;
}

export interface PasswordEvaluation {
  rules: PasswordRuleResult[];
  allMet: boolean;
  strength: PasswordStrengthLevel;
  score: 1 | 2 | 3 | 4;
}

export interface GoalSelectionData {
  goalId: GoalPresetId | "";
  customGoalName: string;
  metals: MetalChoice[];
  targetGrams: string;
  targetDate: string;
}

export interface RegistrationDraft {
  email: string;
  emailVerified: boolean;
  firstName: string;
  lastName: string;
  phoneCountryCode: string;
  phoneDialCode: string;
  phoneNumber: string;
  countryOfResidence: string;
  goal: GoalSelectionData;
}

export type AuthErrorCode =
  | "DUPLICATE_EMAIL"
  | "INVALID_OTP"
  | "EXPIRED_OTP"
  | "TOO_MANY_ATTEMPTS"
  | "SERVICE_UNAVAILABLE"
  | "INVALID_CREDENTIALS"
  | "INVALID_TOKEN"
  | "EXPIRED_TOKEN"
  | "UNKNOWN_ERROR";

export interface AuthServiceResult<T = undefined> {
  ok: boolean;
  data?: T;
  errorCode?: AuthErrorCode;
  message?: string;
}

export interface AuthUserSessionPreview {
  mode: "frontend-prototype";
  email: string;
  firstName?: string;
  lastName?: string;
  countryName?: string;
  phoneDisplay?: string;
  rememberMe?: boolean;
  authenticatedAt: string;
  goal?: {
    label: string;
    metals: MetalChoice[];
    targetGrams?: number;
    targetDate?: string;
  };
}

export interface AuthServiceAdapter {
  requestEmailVerification(input: {
    email: string;
    password: string;
  }): Promise<AuthServiceResult<{ resendCooldownSec: number }>>;

  verifyEmailOtp(input: {
    email: string;
    code: string;
    attemptCount: number;
  }): Promise<AuthServiceResult<{ verified: boolean }>>;

  resendEmailOtp(input: {
    email: string;
  }): Promise<AuthServiceResult<{ resendCooldownSec: number }>>;

  completeRegistration(input: {
    draft: RegistrationDraft;
    password: string;
  }): Promise<AuthServiceResult<{ session: AuthUserSessionPreview }>>;

  login(input: {
    email: string;
    password: string;
    rememberMe: boolean;
  }): Promise<AuthServiceResult<{ session: AuthUserSessionPreview }>>;

  requestPasswordReset(input: {
    email: string;
  }): Promise<AuthServiceResult<{ resendCooldownSec: number }>>;

  verifyRecoveryOtp(input: {
    email: string;
    code: string;
    attemptCount: number;
  }): Promise<AuthServiceResult<{ verified: boolean }>>;

  validateResetToken(input: {
    token: string;
  }): Promise<AuthServiceResult<{ valid: boolean }>>;

  resetPassword(input: {
    token: string;
    newPassword: string;
  }): Promise<AuthServiceResult<{ updated: boolean }>>;
}
