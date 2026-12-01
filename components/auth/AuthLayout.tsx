"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import AuthVisualPanel, { type AuthVisualPanelProps } from "./AuthVisualPanel";

export interface AuthLayoutProps {
  children: ReactNode;
  topLinkPrompt?: string;
  topLinkLabel?: string;
  topLinkHref?: string;
  visual?: AuthVisualPanelProps;
}

export default function AuthLayout({
  children,
  topLinkPrompt = "Already have an account?",
  topLinkLabel = "Log In",
  topLinkHref = "/login",
  visual,
}: AuthLayoutProps) {
  return (
    <div className="auth-shell" dir="ltr" lang="en">
      <div className="auth-visual-rail">
        <AuthVisualPanel {...visual} />
      </div>

      <div className="auth-main-panel">
        <header className="auth-top-bar">
          <Link href="/" className="auth-back-home" prefetch={false}>
            <svg viewBox="0 0 16 16" width="14" height="14" fill="none" aria-hidden="true">
              <path
                d="M10.5 3.5L6 8L10.5 12.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Back to GoldCitizens</span>
          </Link>

          <div className="auth-top-right">
            {topLinkPrompt ? (
              <span className="auth-top-prompt">{topLinkPrompt}</span>
            ) : null}
            {topLinkLabel && topLinkHref ? (
              <Link href={topLinkHref} className="auth-top-action" prefetch={false}>
                {topLinkLabel}
              </Link>
            ) : null}
          </div>
        </header>

        <main className="auth-content-wrap" id="auth-main">
          <div className="auth-card">{children}</div>
        </main>
      </div>
    </div>
  );
}
