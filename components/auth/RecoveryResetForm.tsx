"use client";

import { useRef, useState, type FormEvent } from "react";
import AuthPrimaryButton from "@/components/auth/AuthPrimaryButton";
import PasswordInput from "@/components/auth/PasswordInput";
import PasswordRequirements from "@/components/auth/PasswordRequirements";
import PasswordStrengthIndicator from "@/components/auth/PasswordStrengthIndicator";
import { mockAuthService } from "@/lib/auth/mockAuthService";
import {
  evaluatePassword,
  validateCreatePassword,
} from "@/lib/auth/validation";

interface RecoveryResetFormProps {
  token: string;
  onSuccess: () => void;
  backAction?: {
    label: string;
    onClick: () => void;
  };
}

export default function RecoveryResetForm({
  token,
  onSuccess,
  backAction,
}: RecoveryResetFormProps) {
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<{
    password?: boolean;
    confirm?: boolean;
  }>({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const newPwRef = useRef<HTMLInputElement>(null);
  const confirmPwRef = useRef<HTMLInputElement>(null);

  const pwEvaluation = evaluatePassword(newPassword);

  const rawPwErr = !newPassword
    ? "New password is required."
    : validateCreatePassword(newPassword);

  const rawConfirmErr = !confirmPassword
    ? "Please confirm your new password."
    : confirmPassword !== newPassword
      ? "Your passwords do not match."
      : null;

  const passwordError = submitted || touched.password ? rawPwErr : null;
  const confirmError = submitted || touched.confirm ? rawConfirmErr : null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setServerError(null);

    if (rawPwErr) {
      newPwRef.current?.focus();
      return;
    }
    if (rawConfirmErr) {
      confirmPwRef.current?.focus();
      return;
    }

    setLoading(true);
    try {
      const res = await mockAuthService.resetPassword({
        token,
        newPassword,
      });

      if (!res.ok) {
        setServerError(
          res.message ?? "Unable to update your password. Please try again.",
        );
        return;
      }

      onSuccess();
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit} noValidate>
      <div className="auth-form-header">
        <h2 className="auth-form-heading">Enter your new password.</h2>
        <p className="auth-form-desc">
          Create a strong new password to secure your GoldCitizens account.
        </p>
      </div>

      {serverError ? (
        <div className="auth-banner-error" role="alert">
          {serverError}
        </div>
      ) : null}

      <PasswordInput
        ref={newPwRef}
        name="new-password"
        label="New Password"
        autoComplete="new-password"
        placeholder="Create a new password"
        value={newPassword}
        required
        error={passwordError}
        onChange={(e) => {
          setNewPassword(e.target.value);
          if (serverError) setServerError(null);
        }}
        onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
      />

      <PasswordInput
        ref={confirmPwRef}
        name="confirm-new-password"
        label="Confirm New Password"
        autoComplete="new-password"
        placeholder="Confirm your new password"
        value={confirmPassword}
        required
        error={confirmError}
        onChange={(e) => {
          setConfirmPassword(e.target.value);
          if (serverError) setServerError(null);
        }}
        onBlur={() => setTouched((prev) => ({ ...prev, confirm: true }))}
      />

      <PasswordStrengthIndicator
        password={newPassword}
        strength={pwEvaluation.strength}
        score={pwEvaluation.score}
      />

      <PasswordRequirements
        rules={pwEvaluation.rules}
        hasInteracted={Boolean(newPassword.length > 0 || submitted)}
      />

      <div className="auth-step-actions">
        <AuthPrimaryButton loading={loading} loadingLabel="Updating password...">
          Reset Password
        </AuthPrimaryButton>

        {backAction ? (
          <button
            type="button"
            className="auth-secondary-back"
            onClick={backAction.onClick}
          >
            {backAction.label}
          </button>
        ) : null}
      </div>
    </form>
  );
}
