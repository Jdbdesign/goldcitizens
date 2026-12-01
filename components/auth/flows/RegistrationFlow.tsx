"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import AuthInput from "@/components/auth/AuthInput";
import AuthLayout from "@/components/auth/AuthLayout";
import AuthPrimaryButton from "@/components/auth/AuthPrimaryButton";
import AuthProgressIndicator from "@/components/auth/AuthProgressIndicator";
import AuthSuccessState from "@/components/auth/AuthSuccessState";
import CountrySelector from "@/components/auth/CountrySelector";
import GoalSelectionCard from "@/components/auth/GoalSelectionCard";
import GoalSummary from "@/components/auth/GoalSummary";
import MetalSelector from "@/components/auth/MetalSelector";
import OTPInput, { type OTPInputHandle } from "@/components/auth/OTPInput";
import PasswordInput from "@/components/auth/PasswordInput";
import PasswordRequirements from "@/components/auth/PasswordRequirements";
import PasswordStrengthIndicator from "@/components/auth/PasswordStrengthIndicator";
import PhoneNumberInput from "@/components/auth/PhoneNumberInput";
import {
  DEMO_CONSTANTS,
  GOAL_LABELS,
  mockAuthService,
  readRegistrationDraft,
  resolveGoalDisplayName,
  saveRegistrationDraft,
} from "@/lib/auth/mockAuthService";
import type {
  CountryOption,
  GoalPresetId,
  MetalChoice,
  RegistrationDraft,
  RegistrationStep,
} from "@/lib/auth/types";
import {
  evaluatePassword,
  formatSelectedMetals,
  formatTargetDateDisplay,
  type GoalValidationErrors,
  validateConfirmPassword,
  validateCountryOfResidence,
  validateCreatePassword,
  validateEmail,
  validateFirstName,
  validateGoalSetup,
  validateLastName,
  validatePhoneNumber,
} from "@/lib/auth/validation";

const INITIAL_DRAFT: RegistrationDraft = {
  email: "",
  emailVerified: false,
  firstName: "",
  lastName: "",
  phoneCountryCode: "GB",
  phoneDialCode: "+44",
  phoneNumber: "",
  countryOfResidence: "",
  goal: {
    goalId: "",
    customGoalName: "",
    metals: [],
    targetGrams: "",
    targetDate: "",
  },
};

const GOAL_OPTIONS: ReadonlyArray<{ id: GoalPresetId; label: string }> = [
  { id: "buy-a-home", label: GOAL_LABELS["buy-a-home"] },
  { id: "education", label: GOAL_LABELS.education },
  { id: "retirement", label: GOAL_LABELS.retirement },
  { id: "wedding", label: GOAL_LABELS.wedding },
  { id: "travel", label: GOAL_LABELS.travel },
  { id: "build-wealth", label: GOAL_LABELS["build-wealth"] },
  { id: "emergency-savings", label: GOAL_LABELS["emergency-savings"] },
  { id: "something-else", label: GOAL_LABELS["something-else"] },
];

function EmailIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <rect
        x="2.5"
        y="4.5"
        width="15"
        height="11"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M3.5 6L10 10.8L16.5 6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <circle cx="10" cy="6.8" r="3.2" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4 16.5C4.8 13.7 7.1 12.2 10 12.2C12.9 12.2 15.2 13.7 16 16.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function RegistrationFlow() {
  const searchParams = useSearchParams();
  const accountTypeParam = searchParams.get("type");

  const [step, setStep] = useState<RegistrationStep>(1);
  const [draft, setDraft] = useState<RegistrationDraft>(INITIAL_DRAFT);

  // Passwords are kept in component state only and never persisted to storage.
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  // Step 1 errors & interaction tracking
  const [step1Submitted, setStep1Submitted] = useState(false);
  const [step1Touched, setStep1Touched] = useState<{
    email?: boolean;
    password?: boolean;
    confirm?: boolean;
  }>({});
  const [step1ServerError, setStep1ServerError] = useState<string | null>(null);
  const [step1Loading, setStep1Loading] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmRef = useRef<HTMLInputElement>(null);

  // Step 2 (OTP) state
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState<string | null>(null);
  const [otpAttempts, setOtpAttempts] = useState(0);
  const [otpLocked, setOtpLocked] = useState(false);
  const [step2Loading, setStep2Loading] = useState(false);
  const [resendCooldown, setResendCooldown] = useState<number>(
    DEMO_CONSTANTS.RESEND_COOLDOWN_SEC,
  );
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const otpRef = useRef<OTPInputHandle>(null);

  // Step 3 (Personal Details) state
  const [step3Submitted, setStep3Submitted] = useState(false);
  const [step3Touched, setStep3Touched] = useState<{
    firstName?: boolean;
    lastName?: boolean;
    phone?: boolean;
    country?: boolean;
  }>({});
  const firstNameRef = useRef<HTMLInputElement>(null);
  const lastNameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const countryRef = useRef<HTMLButtonElement>(null);

  // Step 4 (Savings Goal) state
  const [step4Submitted, setStep4Submitted] = useState(false);
  const [step4Touched, setStep4Touched] = useState<{
    customGoalName?: boolean;
    targetGrams?: boolean;
    targetDate?: boolean;
  }>({});
  const [step4ServerError, setStep4ServerError] = useState<string | null>(null);
  const [step4Loading, setStep4Loading] = useState(false);
  const customGoalRef = useRef<HTMLInputElement>(null);
  const targetGramsRef = useRef<HTMLInputElement>(null);
  const targetDateRef = useRef<HTMLInputElement>(null);

  const draftReadyRef = useRef(false);

  // Restore draft profile state across accidental refresh (passwords remain unstored).
  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const saved = readRegistrationDraft();
      draftReadyRef.current = true;
      if (saved) {
        setDraft({
          ...INITIAL_DRAFT,
          ...saved,
          goal: {
            ...INITIAL_DRAFT.goal,
            ...(saved.goal ?? {}),
            metals: Array.isArray(saved.goal?.metals)
              ? saved.goal.metals.filter((m) => m === "Gold" || m === "Silver")
              : [],
          },
        });
      }
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  useEffect(() => {
    if (draftReadyRef.current && step !== "success") {
      saveRegistrationDraft(draft);
    }
  }, [draft, step]);

  // Step 2 resend countdown timer
  useEffect(() => {
    if (step !== 2 || resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [step, resendCooldown]);

  const pwEvaluation = evaluatePassword(password);

  // Computed Step 1 validation errors (only shown after blur or submit)
  const rawEmailErr = validateEmail(draft.email);
  const rawPwErr = validateCreatePassword(password);
  const rawConfirmErr = validateConfirmPassword(password, confirmPassword);

  const emailError =
    step1Submitted || step1Touched.email ? rawEmailErr : null;
  const passwordError =
    step1Submitted || step1Touched.password ? rawPwErr : null;
  const confirmError =
    step1Submitted || step1Touched.confirm ? rawConfirmErr : null;

  // Computed Step 3 validation errors
  const rawFirstErr = validateFirstName(draft.firstName);
  const rawLastErr = validateLastName(draft.lastName);
  const rawPhoneErr = validatePhoneNumber(
    draft.phoneNumber,
    draft.phoneCountryCode,
  );
  const rawCountryErr = validateCountryOfResidence(draft.countryOfResidence);

  const firstNameError =
    step3Submitted || step3Touched.firstName ? rawFirstErr : null;
  const lastNameError =
    step3Submitted || step3Touched.lastName ? rawLastErr : null;
  const phoneError = step3Submitted || step3Touched.phone ? rawPhoneErr : null;
  const countryError =
    step3Submitted || step3Touched.country ? rawCountryErr : null;

  // Computed Step 4 validation errors
  const rawGoalErrors: GoalValidationErrors = validateGoalSetup(draft.goal);
  const goalSelectionError = step4Submitted ? rawGoalErrors.goalId ?? null : null;
  const customGoalError =
    step4Submitted || step4Touched.customGoalName
      ? rawGoalErrors.customGoalName ?? null
      : null;
  const targetGramsError =
    step4Submitted || step4Touched.targetGrams
      ? rawGoalErrors.targetGrams ?? null
      : null;
  const targetDateError =
    step4Submitted || step4Touched.targetDate
      ? rawGoalErrors.targetDate ?? null
      : null;

  const handleStep1Submit = async (e: FormEvent) => {
    e.preventDefault();
    setStep1Submitted(true);
    setStep1ServerError(null);

    if (rawEmailErr) {
      emailRef.current?.focus();
      return;
    }
    if (rawPwErr) {
      passwordRef.current?.focus();
      return;
    }
    if (rawConfirmErr) {
      confirmRef.current?.focus();
      return;
    }

    setStep1Loading(true);
    try {
      const res = await mockAuthService.requestEmailVerification({
        email: draft.email,
        password,
      });

      if (!res.ok) {
        setStep1ServerError(
          res.message ?? "Unable to proceed right now. Please try again.",
        );
        if (res.errorCode === "DUPLICATE_EMAIL") {
          emailRef.current?.focus();
        }
        return;
      }

      setDraft((prev) => ({
        ...prev,
        email: prev.email.trim(),
        emailVerified: false,
      }));
      setOtp("");
      setOtpError(null);
      setOtpAttempts(0);
      setOtpLocked(false);
      setResendMessage(null);
      setResendCooldown(
        res.data?.resendCooldownSec ?? DEMO_CONSTANTS.RESEND_COOLDOWN_SEC,
      );
      setStep(2);
      window.requestAnimationFrame(() => otpRef.current?.focus());
    } finally {
      setStep1Loading(false);
    }
  };

  const handleStep2Submit = async (e: FormEvent) => {
    e.preventDefault();
    setOtpError(null);
    setResendMessage(null);

    if (otpLocked) {
      setOtpError(
        "Too many unsuccessful verification attempts. Please request a new code.",
      );
      return;
    }

    if (otp.trim().length === 0) {
      setOtpError("Please enter the six-digit verification code.");
      otpRef.current?.focus();
      return;
    }

    if (otp.trim().length < 6) {
      setOtpError("Enter all six digits sent to your email address.");
      otpRef.current?.focus();
      return;
    }

    setStep2Loading(true);
    try {
      const res = await mockAuthService.verifyEmailOtp({
        email: draft.email,
        code: otp,
        attemptCount: otpAttempts,
      });

      if (!res.ok) {
        if (res.errorCode === "INVALID_OTP") {
          setOtpAttempts((prev) => prev + 1);
        } else if (res.errorCode === "TOO_MANY_ATTEMPTS") {
          setOtpAttempts((prev) => prev + 1);
          setOtpLocked(true);
        }
        setOtpError(
          res.message ?? "That code doesn't look right. Please check it and try again.",
        );
        otpRef.current?.focus();
        return;
      }

      setDraft((prev) => ({ ...prev, emailVerified: true }));
      setStep(3);
      window.requestAnimationFrame(() => firstNameRef.current?.focus());
    } finally {
      setStep2Loading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || resending) return;
    setResending(true);
    setOtpError(null);
    setResendMessage(null);

    try {
      const res = await mockAuthService.resendEmailOtp({ email: draft.email });
      if (!res.ok) {
        setOtpError(
          res.message ?? "Unable to resend verification code right now.",
        );
        return;
      }
      setOtp("");
      setOtpAttempts(0);
      setOtpLocked(false);
      setResendCooldown(
        res.data?.resendCooldownSec ?? DEMO_CONSTANTS.RESEND_COOLDOWN_SEC,
      );
      setResendMessage(
        `A fresh verification code has been sent to ${draft.email}.`,
      );
      window.requestAnimationFrame(() => otpRef.current?.focus());
    } finally {
      setResending(false);
    }
  };

  const handleStep3Submit = (e: FormEvent) => {
    e.preventDefault();
    setStep3Submitted(true);

    if (rawFirstErr) {
      firstNameRef.current?.focus();
      return;
    }
    if (rawLastErr) {
      lastNameRef.current?.focus();
      return;
    }
    if (rawPhoneErr) {
      phoneRef.current?.focus();
      return;
    }
    if (rawCountryErr) {
      countryRef.current?.focus();
      return;
    }

    setStep(4);
  };

  const handleStep4Submit = async (e: FormEvent) => {
    e.preventDefault();
    setStep4Submitted(true);
    setStep4ServerError(null);

    if (rawGoalErrors.goalId) {
      return;
    }
    if (rawGoalErrors.customGoalName) {
      customGoalRef.current?.focus();
      return;
    }
    if (rawGoalErrors.targetGrams) {
      targetGramsRef.current?.focus();
      return;
    }
    if (rawGoalErrors.targetDate) {
      targetDateRef.current?.focus();
      return;
    }

    setStep4Loading(true);
    try {
      const res = await mockAuthService.completeRegistration({
        draft,
        password,
      });
      if (!res.ok) {
        setStep4ServerError(
          res.message ?? "Unable to complete registration. Please try again.",
        );
        return;
      }
      setStep("success");
    } finally {
      setStep4Loading(false);
    }
  };

  const handleCountryChange = (country: CountryOption) => {
    setStep3Touched((prev) => ({ ...prev, country: true }));
    setDraft((prev) => ({
      ...prev,
      countryOfResidence: country.code,
      // Pre-fill calling code to match residence if user hasn't entered a number yet
      ...(prev.phoneNumber.trim() === ""
        ? {
            phoneCountryCode: country.code,
            phoneDialCode: country.dialCode,
          }
        : {}),
    }));
  };

  const selectedGoalDisplay = resolveGoalDisplayName(
    draft.goal.goalId,
    draft.goal.customGoalName,
  );

  return (
    <AuthLayout
      topLinkPrompt="Already have an account?"
      topLinkLabel="Log In"
      topLinkHref="/login"
    >
      <AuthProgressIndicator currentStep={step} />

      {accountTypeParam === "business" && step === 1 ? (
        <div className="auth-inline-notice" role="status">
          <span>
            You are creating a <strong>Personal Account</strong>. Looking for
            GoldCitizens Business?{" "}
            <Link href="/business" className="auth-text-link" prefetch={false}>
              View Business overview
            </Link>
          </span>
        </div>
      ) : null}

      {step === 1 ? (
        <form className="auth-form" onSubmit={handleStep1Submit} noValidate>
          <div className="auth-form-header">
            <h2 className="auth-form-heading">Create your login credentials.</h2>
            <p className="auth-form-desc">
              Enter your email address and create a strong password to get started.
            </p>
          </div>

          {step1ServerError ? (
            <div className="auth-banner-error" role="alert">
              {step1ServerError}
            </div>
          ) : null}

          <AuthInput
            ref={emailRef}
            type="email"
            name="email"
            label="Email Address"
            autoComplete="email"
            placeholder="Enter your email address"
            value={draft.email}
            required
            icon={<EmailIcon />}
            error={emailError}
            onChange={(e) => {
              const val = e.target.value;
              setDraft((prev) => ({
                ...prev,
                email: val,
                emailVerified: false,
              }));
              setStep1ServerError(null);
            }}
            onBlur={() => setStep1Touched((prev) => ({ ...prev, email: true }))}
          />

          <div className="auth-two-col">
            <PasswordInput
              ref={passwordRef}
              name="new-password"
              label="Create Password"
              autoComplete="new-password"
              placeholder="Create a password"
              value={password}
              required
              error={passwordError}
              onChange={(e) => {
                setPassword(e.target.value);
                setStep1ServerError(null);
              }}
              onBlur={() =>
                setStep1Touched((prev) => ({ ...prev, password: true }))
              }
            />

            <PasswordInput
              ref={confirmRef}
              name="confirm-password"
              label="Confirm Password"
              autoComplete="new-password"
              placeholder="Confirm your password"
              value={confirmPassword}
              required
              error={confirmError}
              onChange={(e) => setConfirmPassword(e.target.value)}
              onBlur={() =>
                setStep1Touched((prev) => ({ ...prev, confirm: true }))
              }
            />
          </div>

          <PasswordStrengthIndicator
            password={password}
            strength={pwEvaluation.strength}
            score={pwEvaluation.score}
          />

          <PasswordRequirements
            rules={pwEvaluation.rules}
            hasInteracted={Boolean(password.length > 0 || step1Submitted)}
          />

          <AuthPrimaryButton
            loading={step1Loading}
            loadingLabel="Preparing verification..."
          >
            Continue
          </AuthPrimaryButton>
        </form>
      ) : null}

      {step === 2 ? (
        <form className="auth-form" onSubmit={handleStep2Submit} noValidate>
          <div className="auth-form-header">
            <h2 className="auth-form-heading">Verify your email address.</h2>
            <p className="auth-form-desc">
              We&apos;ve sent a six-digit verification code to your email address.
              Enter it below to continue.
            </p>
          </div>

          <div className="auth-email-pill-row">
            <span className="auth-email-chip">{draft.email}</span>
            <button
              type="button"
              className="auth-inline-action"
              onClick={() => {
                setStep(1);
                setOtpError(null);
                window.requestAnimationFrame(() => emailRef.current?.focus());
              }}
            >
              Change email
            </button>
          </div>

          {resendMessage ? (
            <div className="auth-banner-info" role="status">
              {resendMessage}
            </div>
          ) : null}

          <OTPInput
            ref={otpRef}
            value={otp}
            error={otpError}
            disabled={step2Loading}
            onChange={(nextVal) => {
              setOtp(nextVal);
              if (otpError) setOtpError(null);
            }}
          />

          <div className="auth-resend-row">
            <span className="auth-resend-prompt">Didn&apos;t receive the code?</span>
            {resendCooldown > 0 ? (
              <span className="auth-resend-timer" aria-live="polite">
                Resend Code in {resendCooldown}s
              </span>
            ) : (
              <button
                type="button"
                className="auth-inline-action"
                disabled={resending}
                onClick={handleResendOtp}
              >
                {resending ? "Sending..." : "Resend Code"}
              </button>
            )}
          </div>

          <div className="auth-step-actions">
            <AuthPrimaryButton
              loading={step2Loading}
              loadingLabel="Verifying code..."
            >
              Verify Email
            </AuthPrimaryButton>

            <button
              type="button"
              className="auth-secondary-back"
              onClick={() => setStep(1)}
            >
              ← Back to Credentials
            </button>
          </div>
        </form>
      ) : null}

      {step === 3 ? (
        <form className="auth-form" onSubmit={handleStep3Submit} noValidate>
          <div className="auth-form-header">
            <h2 className="auth-form-heading">Tell us a little about yourself.</h2>
            <p className="auth-form-desc">
              We need a few details to personalise your GoldCitizens experience.
            </p>
          </div>

          <div className="auth-two-col">
            <AuthInput
              ref={firstNameRef}
              type="text"
              name="given-name"
              label="First Name"
              autoComplete="given-name"
              placeholder="Enter your first name"
              value={draft.firstName}
              required
              icon={<UserIcon />}
              error={firstNameError}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, firstName: e.target.value }))
              }
              onBlur={() =>
                setStep3Touched((prev) => ({ ...prev, firstName: true }))
              }
            />

            <AuthInput
              ref={lastNameRef}
              type="text"
              name="family-name"
              label="Last Name"
              autoComplete="family-name"
              placeholder="Enter your last name"
              value={draft.lastName}
              required
              icon={<UserIcon />}
              error={lastNameError}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, lastName: e.target.value }))
              }
              onBlur={() =>
                setStep3Touched((prev) => ({ ...prev, lastName: true }))
              }
            />
          </div>

          <AuthInput
            type="email"
            name="verified-email"
            label="Email Address"
            value={draft.email}
            readOnly
            icon={<EmailIcon />}
            badge={<span className="auth-verified-pill">✓ Verified</span>}
          />

          <PhoneNumberInput
            ref={phoneRef}
            countryCode={draft.phoneCountryCode}
            dialCode={draft.phoneDialCode}
            phoneNumber={draft.phoneNumber}
            error={phoneError}
            onCountryDialChange={(country) => {
              setDraft((prev) => ({
                ...prev,
                phoneCountryCode: country.code,
                phoneDialCode: country.dialCode,
              }));
            }}
            onPhoneChange={(nextNum) =>
              setDraft((prev) => ({ ...prev, phoneNumber: nextNum }))
            }
            onBlur={() => setStep3Touched((prev) => ({ ...prev, phone: true }))}
          />

          <CountrySelector
            ref={countryRef}
            value={draft.countryOfResidence}
            error={countryError}
            onChange={handleCountryChange}
          />

          <div className="auth-step-actions">
            <AuthPrimaryButton>Continue</AuthPrimaryButton>
            <button
              type="button"
              className="auth-secondary-back"
              onClick={() => setStep(2)}
            >
              ← Back to Email Verification
            </button>
          </div>
        </form>
      ) : null}

      {step === 4 ? (
        <form className="auth-form" onSubmit={handleStep4Submit} noValidate>
          <div className="auth-form-header">
            <h2 className="auth-form-heading">What are you saving for?</h2>
            <p className="auth-form-desc">
              Give your precious-metals journey a purpose. Choose a goal and start
              building towards it.
            </p>
          </div>

          {step4ServerError ? (
            <div className="auth-banner-error" role="alert">
              {step4ServerError}
            </div>
          ) : null}

          <div className="auth-field">
            <div className="auth-field-header">
              <span className="auth-label">
                <span>Choose a Goal</span>
                <span className="auth-required-mark" aria-hidden="true">
                  *
                </span>
              </span>
            </div>

            <div
              className="auth-goal-grid"
              role="radiogroup"
              aria-label="Savings goal presets"
            >
              {GOAL_OPTIONS.map((goal) => (
                <GoalSelectionCard
                  key={goal.id}
                  id={goal.id}
                  label={goal.label}
                  selected={draft.goal.goalId === goal.id}
                  onSelect={(id) =>
                    setDraft((prev) => ({
                      ...prev,
                      goal: { ...prev.goal, goalId: id },
                    }))
                  }
                />
              ))}
            </div>

            {goalSelectionError ? (
              <p className="auth-field-error" role="alert">
                {goalSelectionError}
              </p>
            ) : null}
          </div>

          {draft.goal.goalId === "something-else" ? (
            <AuthInput
              ref={customGoalRef}
              type="text"
              name="custom-goal"
              label="Custom Goal Name"
              placeholder="e.g. Children's University Fund"
              value={draft.goal.customGoalName}
              required
              error={customGoalError}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  goal: { ...prev.goal, customGoalName: e.target.value },
                }))
              }
              onBlur={() =>
                setStep4Touched((prev) => ({ ...prev, customGoalName: true }))
              }
            />
          ) : null}

          <MetalSelector
            values={draft.goal.metals}
            onToggle={(metal: MetalChoice) => {
              setDraft((prev) => {
                const exists = prev.goal.metals.includes(metal);
                const nextMetals = exists
                  ? prev.goal.metals.filter((m) => m !== metal)
                  : [...prev.goal.metals, metal];
                return {
                  ...prev,
                  goal: { ...prev.goal, metals: nextMetals },
                };
              });
            }}
          />

          <div className="auth-two-col">
            <AuthInput
              ref={targetGramsRef}
              type="text"
              inputMode="decimal"
              name="target-grams"
              label="How much would you like to save?"
              placeholder="e.g. 1000"
              value={draft.goal.targetGrams}
              required={draft.goal.metals.length > 0}
              badge={
                draft.goal.metals.length === 0 ? (
                  <span className="auth-optional-tag">Optional</span>
                ) : null
              }
              hint={
                draft.goal.metals.length > 0
                  ? `Target weight in grams (${formatSelectedMetals(draft.goal.metals)})`
                  : "Target weight in grams (optional)"
              }
              error={targetGramsError}
              suffix={
                <span className="auth-grams-suffix">
                  {draft.goal.metals.length === 1
                    ? `${draft.goal.metals[0]} · g`
                    : "Grams · g"}
                </span>
              }
              onChange={(e) => {
                const raw = e.target.value.replace(/[^0-9.,]/g, "");
                setDraft((prev) => ({
                  ...prev,
                  goal: { ...prev.goal, targetGrams: raw },
                }));
              }}
              onBlur={() =>
                setStep4Touched((prev) => ({ ...prev, targetGrams: true }))
              }
            />

            <AuthInput
              ref={targetDateRef}
              type="date"
              name="target-date"
              label="Target Date"
              badge={<span className="auth-optional-tag">Optional</span>}
              value={draft.goal.targetDate}
              hint={
                draft.goal.targetDate
                  ? formatTargetDateDisplay(draft.goal.targetDate)
                  : "Leave blank if flexible"
              }
              error={targetDateError}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  goal: { ...prev.goal, targetDate: e.target.value },
                }))
              }
              onBlur={() =>
                setStep4Touched((prev) => ({ ...prev, targetDate: true }))
              }
            />
          </div>

          <GoalSummary
            goalName={selectedGoalDisplay}
            metals={draft.goal.metals}
            targetGrams={draft.goal.targetGrams}
            targetDate={draft.goal.targetDate}
          />

          <div className="auth-step-actions">
            <AuthPrimaryButton
              loading={step4Loading}
              loadingLabel="Creating your account..."
            >
              Finish &amp; Create My Account
            </AuthPrimaryButton>
            <button
              type="button"
              className="auth-secondary-back"
              onClick={() => setStep(3)}
            >
              ← Back to Personal Details
            </button>
          </div>
        </form>
      ) : null}

      {step === "success" ? (
        <AuthSuccessState
          heading="Your journey starts here."
          description="Your GoldCitizens account is ready. Start building towards your goals, one gram at a time."
          ctaLabel="Go to My Dashboard"
          ctaHref="/dashboard"
        >
          <GoalSummary
            goalName={selectedGoalDisplay}
            metals={draft.goal.metals}
            targetGrams={draft.goal.targetGrams}
            targetDate={draft.goal.targetDate}
          />
        </AuthSuccessState>
      ) : null}
    </AuthLayout>
  );
}
