"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";

interface AuthPrimaryButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  loading?: boolean;
  loadingLabel?: string;
  showArrow?: boolean;
}

export default function AuthPrimaryButton({
  children,
  loading = false,
  loadingLabel = "Please wait...",
  showArrow = true,
  disabled,
  className = "",
  type = "submit",
  ...rest
}: AuthPrimaryButtonProps) {
  const isDisabled = Boolean(disabled || loading);

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`auth-primary-btn ${className}`.trim()}
      data-loading={loading}
      {...rest}
    >
      {loading ? (
        <>
          <span className="auth-btn-spinner" aria-hidden="true" />
          <span className="auth-btn-label">{loadingLabel}</span>
        </>
      ) : (
        <>
          <span className="auth-btn-label">{children}</span>
          {showArrow ? (
            <span className="auth-btn-arrow" aria-hidden="true">
              →
            </span>
          ) : null}
        </>
      )}
    </button>
  );
}
