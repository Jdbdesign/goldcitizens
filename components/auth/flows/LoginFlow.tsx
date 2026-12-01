"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type FormEvent } from "react";
import AuthInput from "@/components/auth/AuthInput";
import AuthLayout from "@/components/auth/AuthLayout";
import AuthPrimaryButton from "@/components/auth/AuthPrimaryButton";
import PasswordInput from "@/components/auth/PasswordInput";
import { mockAuthService } from "@/lib/auth/mockAuthService";
import { validateEmail, validateLoginPassword } from "@/lib/auth/validation";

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

export default function LoginFlow() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState<{ email?: boolean; password?: boolean }>(
    {},
  );
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const rawEmailErr = validateEmail(email);
  const rawPasswordErr = validateLoginPassword(password);

  const emailError = submitted || touched.email ? rawEmailErr : null;
  const passwordError = submitted || touched.password ? rawPasswordErr : null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setServerError(null);

    if (rawEmailErr) {
      emailRef.current?.focus();
      return;
    }
    if (rawPasswordErr) {
      passwordRef.current?.focus();
      return;
    }

    setLoading(true);
    try {
      const res = await mockAuthService.login({
        email,
        password,
        rememberMe,
      });

      if (!res.ok) {
        setServerError(
          res.message ??
            "The email or password you entered is incorrect. Please try again.",
        );
        return;
      }

      router.push("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      topLinkPrompt="Don't have an account?"
      topLinkLabel="Create Account"
      topLinkHref="/open-account"
      visual={{
        eyebrow: "OWN. GROW. PRESERVE.",
        heading: "Welcome back to GoldCitizens.",
        description:
          "Access your precious-metals savings, track your goals and build lasting physical wealth over time.",
      }}
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="auth-form-header">
          <h2 className="auth-form-heading">Welcome back.</h2>
          <p className="auth-form-desc">
            Log in to your GoldCitizens account and continue building your
            precious-metals portfolio.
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
          onChange={(e) => {
            setEmail(e.target.value);
            if (serverError) setServerError(null);
          }}
          onBlur={() => setTouched((prev) => ({ ...prev, email: true }))}
        />

        <PasswordInput
          ref={passwordRef}
          name="password"
          label="Password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          required
          error={passwordError}
          onChange={(e) => {
            setPassword(e.target.value);
            if (serverError) setServerError(null);
          }}
          onBlur={() => setTouched((prev) => ({ ...prev, password: true }))}
        />

        <div className="auth-login-meta">
          <label className="auth-checkbox-label">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="auth-checkbox"
            />
            <span>Remember me</span>
          </label>

          <Link href="/forgot-password" className="auth-text-link" prefetch={false}>
            Forgot Password?
          </Link>
        </div>

        <AuthPrimaryButton loading={loading} loadingLabel="Signing you in...">
          Log In
        </AuthPrimaryButton>

        <p className="auth-form-footer-link">
          Don&apos;t have an account?{" "}
          <Link href="/open-account" className="auth-text-link" prefetch={false}>
            Create one
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}
