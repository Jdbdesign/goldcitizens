"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import AuthLayout from "@/components/auth/AuthLayout";
import AuthSuccessState from "@/components/auth/AuthSuccessState";
import RecoveryResetForm from "@/components/auth/RecoveryResetForm";
import { mockAuthService } from "@/lib/auth/mockAuthService";

export default function ResetPasswordFlow() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") ?? "recovery-token";

  const [tokenError, setTokenError] = useState<string | null>(null);
  const [updated, setUpdated] = useState(false);

  useEffect(() => {
    let active = true;
    mockAuthService.validateResetToken({ token }).then((res) => {
      if (!active) return;
      if (!res.ok) {
        setTokenError(
          res.message ?? "This password reset link is invalid or has expired.",
        );
      } else {
        setTokenError(null);
      }
    });
    return () => {
      active = false;
    };
  }, [token]);

  return (
    <AuthLayout
      topLinkPrompt="Back to"
      topLinkLabel="Log In"
      topLinkHref="/login"
      visual={{
        eyebrow: "OWN. GROW. PRESERVE.",
        heading: "Secure your GoldCitizens account.",
        description:
          "Choose a strong new password to protect your personal account and savings goals.",
      }}
    >
      {tokenError ? (
        <div className="auth-form">
          <div className="auth-form-header">
            <h2 className="auth-form-heading">Reset link unavailable.</h2>
            <p className="auth-form-desc">{tokenError}</p>
          </div>

          <div className="auth-banner-error" role="alert">
            {tokenError}
          </div>

          <Link href="/forgot-password" className="auth-primary-btn" prefetch={false}>
            <span className="auth-btn-label">Request a New Reset Link</span>
            <span className="auth-btn-arrow" aria-hidden="true">
              →
            </span>
          </Link>

          <p className="auth-form-footer-link">
            <Link href="/login" className="auth-text-link" prefetch={false}>
              ← Back to Log In
            </Link>
          </p>
        </div>
      ) : updated ? (
        <AuthSuccessState
          heading="Password reset successfully."
          description="Your GoldCitizens password has been updated. You can now log in with your new password."
          ctaLabel="Back to Login"
          ctaHref="/login"
        />
      ) : (
        <RecoveryResetForm token={token} onSuccess={() => setUpdated(true)} />
      )}
    </AuthLayout>
  );
}
