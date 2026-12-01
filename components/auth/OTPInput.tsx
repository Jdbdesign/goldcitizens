"use client";

import {
  forwardRef,
  useId,
  useImperativeHandle,
  useRef,
  type ClipboardEvent,
  type KeyboardEvent,
} from "react";

export interface OTPInputHandle {
  focus: () => void;
}

interface OTPInputProps {
  value: string;
  onChange: (nextValue: string) => void;
  error?: string | null;
  disabled?: boolean;
  length?: number;
}

const OTPInput = forwardRef<OTPInputHandle, OTPInputProps>(function OTPInput(
  { value, onChange, error, disabled = false, length = 6 },
  ref,
) {
  const groupId = useId();
  const errorId = `${groupId}-error`;
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  useImperativeHandle(ref, () => ({
    focus() {
      const firstEmpty = digits.findIndex((d) => !d);
      const targetIdx = firstEmpty === -1 ? 0 : firstEmpty;
      inputRefs.current[targetIdx]?.focus();
    },
  }));

  const digits = Array.from({ length }, (_, idx) => value[idx] ?? "");

  const commitDigits = (nextDigits: string[]) => {
    const joined = nextDigits.join("").slice(0, length);
    onChange(joined);
  };

  const handleChange = (index: number, raw: string) => {
    const numeric = raw.replace(/\D/g, "");
    if (!numeric) {
      const next = [...digits];
      next[index] = "";
      commitDigits(next);
      return;
    }

    const next = [...digits];
    if (numeric.length === 1) {
      next[index] = numeric;
      commitDigits(next);
      if (index < length - 1) {
        inputRefs.current[index + 1]?.focus();
      }
      return;
    }

    // Handle multi-digit paste/autofill directly into change handler
    const chars = numeric.slice(0, length).split("");
    for (let offset = 0; offset < chars.length && index + offset < length; offset++) {
      next[index + offset] = chars[offset];
    }
    commitDigits(next);
    const nextFocus = Math.min(index + chars.length, length - 1);
    inputRefs.current[nextFocus]?.focus();
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (digits[index]) {
        e.preventDefault();
        const next = [...digits];
        next[index] = "";
        commitDigits(next);
      } else if (index > 0) {
        e.preventDefault();
        const next = [...digits];
        next[index - 1] = "";
        commitDigits(next);
        inputRefs.current[index - 1]?.focus();
      }
      return;
    }

    if (e.key === "Delete") {
      e.preventDefault();
      const next = [...digits];
      next[index] = "";
      commitDigits(next);
      return;
    }

    if (e.key === "ArrowLeft" && index > 0) {
      e.preventDefault();
      inputRefs.current[index - 1]?.focus();
      return;
    }

    if (e.key === "ArrowRight" && index < length - 1) {
      e.preventDefault();
      inputRefs.current[index + 1]?.focus();
      return;
    }

    if (e.key === "Home") {
      e.preventDefault();
      inputRefs.current[0]?.focus();
      return;
    }

    if (e.key === "End") {
      e.preventDefault();
      inputRefs.current[length - 1]?.focus();
    }
  };

  const handlePaste = (index: number, e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!pasted) return;

    const startIdx = pasted.length >= length ? 0 : index;
    const next = [...digits];
    for (let i = 0; i < pasted.length && startIdx + i < length; i++) {
      next[startIdx + i] = pasted[i];
    }
    commitDigits(next);

    const lastIdx = Math.min(startIdx + pasted.length - 1, length - 1);
    const nextFocus = lastIdx < length - 1 ? lastIdx + 1 : length - 1;
    inputRefs.current[nextFocus]?.focus();
  };

  return (
    <div className="auth-otp-field">
      <div
        role="group"
        aria-label="Six-digit email verification code"
        aria-describedby={error ? errorId : undefined}
        className="auth-otp-grid"
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={length}
            value={digit}
            disabled={disabled}
            aria-label={`Verification code digit ${index + 1} of ${length}`}
            aria-invalid={error ? "true" : undefined}
            className="auth-otp-box"
            data-filled={Boolean(digit)}
            data-invalid={Boolean(error)}
            onFocus={(e) => e.currentTarget.select()}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={(e) => handlePaste(index, e)}
          />
        ))}
      </div>

      {error ? (
        <p id={errorId} className="auth-field-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
});

export default OTPInput;
