"use client";

import { forwardRef, useId, type InputHTMLAttributes, type ReactNode } from "react";

export interface AuthInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string | null;
  icon?: ReactNode;
  hint?: string;
  badge?: ReactNode;
  suffix?: ReactNode;
}

const AuthInput = forwardRef<HTMLInputElement, AuthInputProps>(
  function AuthInput(
    {
      label,
      error,
      icon,
      hint,
      badge,
      suffix,
      id: providedId,
      className = "",
      required,
      readOnly,
      ...rest
    },
    ref,
  ) {
    const generatedId = useId();
    const inputId = providedId ?? generatedId;
    const errorId = `${inputId}-error`;
    const hintId = `${inputId}-hint`;

    const describedBy = [
      error ? errorId : null,
      hint ? hintId : null,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div className={`auth-field ${className}`.trim()}>
        <div className="auth-field-header">
          <label htmlFor={inputId} className="auth-label">
            <span>{label}</span>
            {required ? (
              <span className="auth-required-mark" aria-hidden="true">
                *
              </span>
            ) : null}
          </label>
          {badge ? <div className="auth-field-badge">{badge}</div> : null}
        </div>

        <div
          className="auth-input-shell"
          data-invalid={Boolean(error)}
          data-readonly={Boolean(readOnly)}
        >
          {icon ? (
            <span className="auth-input-icon" aria-hidden="true">
              {icon}
            </span>
          ) : null}

          <input
            ref={ref}
            id={inputId}
            required={required}
            readOnly={readOnly}
            aria-invalid={error ? "true" : undefined}
            aria-describedby={describedBy || undefined}
            className="auth-input"
            {...rest}
          />

          {suffix ? <div className="auth-input-suffix">{suffix}</div> : null}
        </div>

        {hint && !error ? (
          <p id={hintId} className="auth-field-hint">
            {hint}
          </p>
        ) : null}

        {error ? (
          <p id={errorId} className="auth-field-error" role="alert">
            {error}
          </p>
        ) : null}
      </div>
    );
  },
);

export default AuthInput;
