"use client";

import { forwardRef, useState, type InputHTMLAttributes } from "react";
import AuthInput from "./AuthInput";

export interface PasswordInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  error?: string | null;
  hint?: string;
}

function LockIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <rect
        x="4"
        y="9"
        width="12"
        height="8"
        rx="2"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M7 9V6.5a3 3 0 0 1 6 0V9"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

function EyeIcon({ visible }: { visible: boolean }) {
  if (visible) {
    return (
      <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
        <path
          d="M2.5 10C4.2 6.8 6.9 5 10 5C13.1 5 15.8 6.8 17.5 10C15.8 13.2 13.1 15 10 15C6.9 15 4.2 13.2 2.5 10Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="10" cy="10" r="2.4" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" aria-hidden="true">
      <path
        d="M3 3L17 17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M8.4 5.2A7.8 7.8 0 0 1 10 5c3.1 0 5.8 1.8 7.5 5a11.3 11.3 0 0 1-2.5 3.2M12.2 14.6A7.2 7.2 0 0 1 10 15c-3.1 0-5.8-1.8-7.5-5a11 11 0 0 1 3.3-3.7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  function PasswordInput({ label, error, hint, ...rest }, ref) {
    const [visible, setVisible] = useState(false);

    return (
      <AuthInput
        ref={ref}
        type={visible ? "text" : "password"}
        label={label}
        error={error}
        hint={hint}
        icon={<LockIcon />}
        suffix={
          <button
            type="button"
            className="auth-eye-btn"
            aria-label={visible ? `Hide ${label}` : `Show ${label}`}
            aria-pressed={visible}
            onClick={() => setVisible((prev) => !prev)}
          >
            <EyeIcon visible={visible} />
          </button>
        }
        {...rest}
      />
    );
  },
);

export default PasswordInput;
