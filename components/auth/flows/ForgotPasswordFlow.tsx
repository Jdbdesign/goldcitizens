"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import AuthInput from "@/components/auth/AuthInput";
import AuthLayout from "@/components/auth/AuthLayout";
import AuthPrimaryButton from "@/components/auth/AuthPrimaryButton";
import AuthSuccessState from "@/components/auth/AuthSuccessState";
import OTPInput, { type OTPInputHandle } from "@/components/auth/OTPInput";
import RecoveryResetForm from "@/components/auth/RecoveryResetForm";
import {
  DEMO_CONSTANTS,
  mockAuthService,
} from "@/lib/auth/mockAuthService";
import { validateEmail } from "@/lib/auth/validation";

type RecoveryStage = "email" | "inbox" | "verify" | "reset" | "success";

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

export default function ForgotPasswordFlow() {
  const [stage, setStage] = useState<RecoveryStage>("email");
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  // Screen 3 (OTP) state
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState<string | null>(null);
  const [otpAttempts, setOtpAttempts] = useState(0);
  const [otpLocked, setOtpLocked] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [resendCooldown, setResendCooldown] = useState<number>(
    DEMO_CONSTANTS.RESEND_COOLDOWN_SEC,
  );
  const [resendMessage, setResendMessage] = useState<string | null>(null);
  const [resending, setResending] = useState(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const otpRef = useRef<OTPInputHandle>(null);

  // Validation aligned to Screen 1 exact copy
  const trimmedEmail = email.trim();
  const baseEmailErr = validateEmail(email);
  const rawEmailErr = !trimmedEmail
    ? "Email address is required."
    : baseEmailErr
      ? "Please enter a valid email address."
      : null;
  const emailError = submitted || touched ? rawEmailErr : null;

  useEffect(() => {
    if (stage !== "verify" || resendCooldown <= 0) return;
    const timer = window.setInterval(() => {
      setResendCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, resendCooldown]);

  const handleEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setServerError(null);

    if (rawEmailErr) {
      emailRef.current?.focus();
      return;
    }

    setLoading(true);
    try {
      const res = await mockAuthService.requestPasswordReset({
        email: trimmedEmail,
      });
      if (!res.ok) {
        setServerError(
          res.message ?? "Unable to process password recovery right now.",
        );
        return;
      }
      setEmail(trimmedEmail);
      setOtp("");
      setOtpError(null);
      setOtpAttempts(0);
      setOtpLocked(false);
      setResendMessage(null);
      setResendCooldown(
        res.data?.resendCooldownSec ?? DEMO_CONSTANTS.RESEND_COOLDOWN_SEC,
      );
      setStage("inbox");
    } finally {
      setLoading(false);
    }
  };

  const handleGoToVerify = () => {
    setOtpError(null);
    setStage("verify");
    window.requestAnimationFrame(() => otpRef.current?.focus());
  };

  const handleChangeEmail = () => {
    setOtp("");
    setOtpError(null);
    setResendMessage(null);
    setStage("email");
    window.requestAnimationFrame(() => emailRef.current?.focus());
  };

  const handleVerifySubmit = async (e: FormEvent) => {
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
      setOtpError("Please enter the 6-digit verification code.");
      otpRef.current?.focus();
      return;
    }

    if (otp.trim().length < 6) {
      setOtpError("Enter all 6 digits sent to your email address.");
      otpRef.current?.focus();
      return;
    }

    setVerifyingOtp(true);
    try {
      const res = await mockAuthService.verifyRecoveryOtp({
        email,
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
          res.message ??
            "That code doesn't look right. Please check it and try again.",
        );
        otpRef.current?.focus();
        return;
      }

      setStage("reset");
    } finally {
      setVerifyingOtp(false);
    }
  };

  const handleResendCode = async () => {
    if (resendCooldown > 0 || resending) return;
    setResending(true);
    setOtpError(null);
    setResendMessage(null);

    try {
      const res = await mockAuthService.resendEmailOtp({ email });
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
        `A fresh verification code has been sent to ${email}.`,
      );
      window.requestAnimationFrame(() => otpRef.current?.focus());
    } finally {
      setResending(false);
    }
  };

  return (
    <AuthLayout
      topLinkPrompt="Remembered your password?"
      topLinkLabel="Log In"
      topLinkHref="/login"
      visual={{
        eyebrow: "OWN. GROW. PRESERVE.",
        heading: "Recover access to your account.",
        description:
          "Follow the guided recovery steps to verify your email and choose a new password securely.",
      }}
    >
      {stage === "email" ? (
        <form className="auth-form" onSubmit={handleEmailSubmit} noValidate>
          <div className="auth-form-header">
            <h2 className="auth-form-heading">Forgot your password?</h2>
            <p className="auth-form-desc">
              Enter the email address associated with your GoldCitizens account.
              We&apos;ll guide you through resetting your password.
            </p>
          </div>

          {serverError ? (
            <div className="auth-banner-error" role="alert">
              {serverError}
            </div>
          ) : null}

          <AuthInput
            ref={emailRef}
            type="email"
            name="email"
            label="Email Address"
            autoComplete="email"
            placeholder="Enter your email address"
            value={email}
            required
            icon={<EmailIcon />}
            error={emailError}
            onChange={(e) => setEmail(e.target.value)}
            onBlur={() => setTouched(true)}
          />

          <AuthPrimaryButton loading={loading} loadingLabel="Continuing...">
            Continue
          </AuthPrimaryButton>

          <p className="auth-form-footer-link">
            <Link href="/login" className="auth-text-link" prefetch={false}>
              ← Back to Log In
            </Link>
          </p>
        </form>
      ) : null}

      {stage === "inbox" ? (
        <AuthSuccessState
          heading="Check your inbox."
          description="We've sent a 6-digit verification code to your email address. Enter the code to continue resetting your password."
          ctaLabel="Verify Email"
          onCtaClick={handleGoToVerify}
          secondaryAction={
            <button
              type="button"
              className="auth-inline-action"
              onClick={handleChangeEmail}
            >
              Change email address
            </button>
          }
        >
          <div className="auth-inbox-email-box" aria-label="Destination email address">
            <span className="auth-inbox-email-label">Code sent to</span>
            <span className="auth-email-chip">{email}</span>
          </div>
        </AuthSuccessState>
      ) : null}

      {stage === "verify" ? (
        <form className="auth-form" onSubmit={handleVerifySubmit} noValidate>
          <div className="auth-form-header">
            <h2 className="auth-form-heading">Verify your email address.</h2>
            <p className="auth-form-desc">
              Enter the 6-digit verification code sent to your email address.
            </p>
          </div>

          <div className="auth-email-pill-row">
            <span className="auth-email-chip">{email}</span>
            <button
              type="button"
              className="auth-inline-action"
              onClick={handleChangeEmail}
            >
              Change email address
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
            disabled={verifyingOtp}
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
                onClick={handleResendCode}
              >
                {resending ? "Sending..." : "Resend Code"}
              </button>
            )}
          </div>

          <div className="auth-step-actions">
            <AuthPrimaryButton
              loading={verifyingOtp}
              loadingLabel="Verifying code..."
            >
              Verify &amp; Continue
            </AuthPrimaryButton>

            <button
              type="button"
              className="auth-secondary-back"
              onClick={() => setStage("inbox")}
            >
              ← Back to Check Your Inbox
            </button>
          </div>
        </form>
      ) : null}

      {stage === "reset" ? (
        <RecoveryResetForm
          token="verified-recovery-otp"
          onSuccess={() => setStage("success")}
          backAction={{
            label: "← Back to Email Verification",
            onClick: () => setStage("verify"),
          }}
        />
      ) : null}

      {stage === "success" ? (
        <AuthSuccessState
          heading="Password reset successfully."
          description="Your GoldCitizens password has been updated. You can now log in with your new password."
          ctaLabel="Back to Login"
          ctaHref="/login"
        />
      ) : null}
    </AuthLayout>
  );
}
