"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AUTH_NAV_ITEMS } from "@/lib/navigation";

type NetworkInformationLike = { saveData?: boolean; effectiveType?: string };

function shouldUsePosterOnly(): boolean {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return true;
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  return Boolean(conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType ?? "")));
}

export default function OpenAccountSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [posterOnly, setPosterOnly] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [inViewport, setInViewport] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const syncPreference = () => setPosterOnly(shouldUsePosterOnly());
    syncPreference();
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", syncPreference);
    return () => mq.removeEventListener("change", syncPreference);
  }, []);

  // Load video sources lazily only when approaching the viewport; play/pause with visibility.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || posterOnly) return;

    const loadObserver = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoadVideo(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "360px 0px" },
    );
    loadObserver.observe(el);

    const playObserver = new IntersectionObserver(
      ([entry]) => {
        setInViewport(entry.isIntersecting);
      },
      { threshold: 0.08 },
    );
    playObserver.observe(el);

    return () => {
      loadObserver.disconnect();
      playObserver.disconnect();
    };
  }, [posterOnly]);

  // Synchronize playback cleanly with viewport presence once video sources are mounted.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoadVideo || posterOnly) return;

    video.muted = true;
    if (inViewport) {
      if (video.paused) {
        const p = video.play();
        if (p) p.catch(() => {});
      }
    } else if (!video.paused) {
      video.pause();
    }
  }, [inViewport, shouldLoadVideo, posterOnly]);

  return (
    <section
      ref={sectionRef}
      id="open-account"
      className="acct-section"
      aria-labelledby="open-account-heading"
    >
      <div className="acct-media" aria-hidden="true">
        <picture className="acct-poster-picture">
          <source srcSet="/videos/open-account-m.webp" media="(max-width: 767px)" type="image/webp" />
          <img
            src="/videos/open-account.webp"
            alt=""
            className="acct-poster"
            loading="lazy"
            decoding="async"
          />
        </picture>

        {!posterOnly ? (
          <video
            ref={videoRef}
            className="acct-video"
            data-ready={videoReady}
            muted
            loop
            playsInline
            preload="none"
            disablePictureInPicture
            aria-hidden="true"
            tabIndex={-1}
            onPlaying={() => setVideoReady(true)}
            onCanPlay={() => {
              const v = videoRef.current;
              if (v && inViewport && v.paused) {
                v.play().catch(() => {});
              }
            }}
          >
            {shouldLoadVideo ? (
              <>
                <source
                  src="/videos/open-account-m.webm"
                  type="video/webm"
                  media="(max-width: 767px)"
                />
                <source
                  src="/videos/open-account-m.mp4"
                  type="video/mp4"
                  media="(max-width: 767px)"
                />
                <source src="/videos/open-account.webm" type="video/webm" />
                <source src="/videos/open-account.mp4" type="video/mp4" />
              </>
            ) : null}
          </video>
        ) : null}

        <div className="acct-veil" />
      </div>

      <div className="acct-inner">
        <div className="acct-content">
          <h2 id="open-account-heading" className="acct-heading">
            Your Gold. Your Assets.
            <br />
            Your Freedom.
          </h2>
          <p className="acct-desc">
            Own physical gold, silver and platinum with confidence. Buy, securely store and manage
            your precious metals through one seamless platform built around your wealth.
          </p>
          <div className="acct-cta-wrap">
            <Link
              href={AUTH_NAV_ITEMS.openAccount.href}
              prefetch={AUTH_NAV_ITEMS.openAccount.implemented ? undefined : false}
              className="acct-cta"
            >
              Open an Account
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
