"use client";

import Link from "next/link";
import type { ReactNode } from "react";

interface AuthSuccessStateProps {
  heading: string;
  description: string;
  children?: ReactNode;
  ctaLabel: string;
  ctaHref?: string;
  onCtaClick?: () => void;
  secondaryAction?: ReactNode;
}

export default function AuthSuccessState({
  heading,
  description,
  children,
  ctaLabel,
  ctaHref,
  onCtaClick,
  secondaryAction,
}: AuthSuccessStateProps) {
  return (
    <div className="auth-success-wrap">
      <div className="auth-success-medallion" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="32" height="32" fill="none">
          <path
            d="M8.5 16.5L13.5 21.5L23.5 10.5"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <h2 className="auth-form-heading auth-success-heading">{heading}</h2>
      <p className="auth-form-desc auth-success-desc">{description}</p>

      {children ? <div className="auth-success-body">{children}</div> : null}

      <div className="auth-success-actions">
        {ctaHref ? (
          <Link href={ctaHref} className="auth-primary-btn" prefetch={false}>
            <span className="auth-btn-label">{ctaLabel}</span>
            <span className="auth-btn-arrow" aria-hidden="true">
              →
            </span>
          </Link>
        ) : (
          <button type="button" className="auth-primary-btn" onClick={onCtaClick}>
            <span className="auth-btn-label">{ctaLabel}</span>
            <span className="auth-btn-arrow" aria-hidden="true">
              →
            </span>
          </button>
        )}

        {secondaryAction ? (
          <div className="auth-success-secondary">{secondaryAction}</div>
        ) : null}
      </div>
    </div>
  );
}
