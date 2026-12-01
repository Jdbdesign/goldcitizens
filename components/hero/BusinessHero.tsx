"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ACCOUNT_REGISTRATION_HREFS } from "@/lib/navigation";
import HeroText, { type HeroStoryState } from "./HeroText";

/* -------------------------------------------------------------------- */
/* Synchronised 3-State Business Hero Storyline                         */
/* Matched to Business Hero section.mp4 (20.83s, 30fps, 1920x1080)       */
/* -------------------------------------------------------------------- */

export const BUSINESS_HERO_STATES: HeroStoryState[] = [
  {
    id: "global-precious-metals",
    eyebrow: "BUILT FOR GLOBAL BUSINESS",
    headline: "Your Business Operates Globally. Your Reserves Should Too.",
    description:
      "Build and manage your business reserves with physical gold, silver and platinum through one global account.",
  },
  {
    id: "multi-currency-flexibility",
    eyebrow: "MORE CURRENCIES. MORE POSSIBILITIES.",
    headline: "One Account. Multiple Currencies. Precious Metals.",
    description:
      "Fund your account in supported currencies and access precious metals without being limited to a single market.",
  },
  {
    id: "global-access",
    eyebrow: "VALUE WITHOUT BORDERS",
    headline: "Hold Value. Move With\nOpportunity",
    description:
      "Manage your precious-metal holdings and convert them into supported currencies when your business needs flexibility.",
  },
];

/**
 * Visual-matched stage thresholds across the 20.83s timeline:
 * - 0.00s..11.75s: Five bullion bars appear, fan out, rotate, and settle (State 01)
 * - 11.75s..17.50s: Global currency indicators & bullion-to-coin transformation (State 02)
 * - 17.50s..20.83s + 4.2s hold: Completed gold currency ring settles & rotates (State 03)
 */
const STAGE_THRESHOLDS_SEC = [0, 11.75, 17.5] as const;

const COPY_EXIT_CLEANUP_MS = 740;
const END_HOLD_MS = 4200;
const VIDEO_FADE_MS = 700;
const SEEK_WATCHDOG_MS = 450;

type MediaMode = "video" | "poster" | "reduced";
type LoopPhase = "idle" | "holding" | "fading" | "seeking";
type NetworkInformationLike = { saveData?: boolean; effectiveType?: string };

function detectMediaMode(): MediaMode {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "reduced";
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType ?? ""))) return "poster";
  return "video";
}

function resolveStageForTime(seconds: number): number {
  for (let i = STAGE_THRESHOLDS_SEC.length - 1; i >= 0; i--) {
    if (seconds >= STAGE_THRESHOLDS_SEC[i]) return i;
  }
  return 0;
}

export default function BusinessHero() {
  const { t } = useLanguage();
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [mode, setMode] = useState<MediaMode>("video");
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoFading, setVideoFading] = useState(false);
  const [stateIdx, setStateIdx] = useState(0);
  const [exitingIdx, setExitingIdx] = useState<number | null>(null);
  const [hasTransitioned, setHasTransitioned] = useState(false);

  const modeRef = useRef<MediaMode>("video");
  const currentIdxRef = useRef(0);
  const inViewRef = useRef(true);
  const pageVisibleRef = useRef(true);
  const bufferingRef = useRef(false);
  const loopPhaseRef = useRef<LoopPhase>("idle");

  const syncTimerRef = useRef<number | undefined>(undefined);
  const exitTimerRef = useRef<number | undefined>(undefined);
  const holdTimerRef = useRef<number | undefined>(undefined);
  const fadeTimerRef = useRef<number | undefined>(undefined);
  const seekWatchdogRef = useRef<number | undefined>(undefined);

  const clearSyncTimer = useCallback(() => {
    window.clearTimeout(syncTimerRef.current);
    syncTimerRef.current = undefined;
  }, []);

  const clearLoopTimers = useCallback(() => {
    window.clearTimeout(holdTimerRef.current);
    window.clearTimeout(fadeTimerRef.current);
    window.clearTimeout(seekWatchdogRef.current);
    holdTimerRef.current = undefined;
    fadeTimerRef.current = undefined;
    seekWatchdogRef.current = undefined;
  }, []);

  const transitionToState = useCallback((nextIdx: number) => {
    const prevIdx = currentIdxRef.current;
    if (nextIdx === prevIdx) return;
    currentIdxRef.current = nextIdx;
    window.clearTimeout(exitTimerRef.current);
    setHasTransitioned(true);
    setExitingIdx(prevIdx);
    setStateIdx(nextIdx);
    exitTimerRef.current = window.setTimeout(() => {
      setExitingIdx(null);
    }, COPY_EXIT_CLEANUP_MS);
  }, []);

  const canPlaybackRun = useCallback(() => {
    return modeRef.current === "video" && inViewRef.current && pageVisibleRef.current;
  }, []);

  const tryPlay = useCallback(() => {
    const v = videoRef.current;
    if (!v || !canPlaybackRun() || loopPhaseRef.current !== "idle" || v.ended) return;
    v.muted = true;
    v.play().catch(() => {
      // Autoplay blocked or interrupted: poster fallback stays visible cleanly.
    });
  }, [canPlaybackRun]);

  useEffect(() => {
    const m = detectMediaMode();
    if (m !== modeRef.current) {
      modeRef.current = m;
      setMode(m);
    }
  }, []);

  // Synchronise text stages to video playback clock and loop smoothly.
  useEffect(() => {
    const el = heroRef.current;
    if (mode !== "video" || videoFailed) return;
    const v = videoRef.current;
    if (!v) return;

    v.muted = true;

    const scheduleNextSync = () => {
      clearSyncTimer();
      if (loopPhaseRef.current !== "idle") return;

      const t = v.currentTime;
      const stage = resolveStageForTime(t);
      if (stage !== currentIdxRef.current) {
        transitionToState(stage);
      }

      if (v.paused || v.ended || bufferingRef.current || v.readyState < 2) return;
      const nextStage = stage + 1;
      if (nextStage < STAGE_THRESHOLDS_SEC.length) {
        const rate = v.playbackRate > 0 ? v.playbackRate : 1;
        const delayMs = Math.max(16, ((STAGE_THRESHOLDS_SEC[nextStage] - t) / rate) * 1000);
        syncTimerRef.current = window.setTimeout(scheduleNextSync, delayMs);
      }
    };

    const restartAtStart = () => {
      if (loopPhaseRef.current !== "seeking" && loopPhaseRef.current !== "fading") return;
      clearLoopTimers();
      loopPhaseRef.current = "idle";
      bufferingRef.current = false;
      setVideoFading(false);
      scheduleNextSync();
      tryPlay();
    };

    const beginSeekReset = () => {
      if (loopPhaseRef.current !== "fading") return;
      loopPhaseRef.current = "seeking";

      const handleSeeked = () => {
        v.removeEventListener("seeked", handleSeeked);
        restartAtStart();
      };

      v.addEventListener("seeked", handleSeeked, { once: true });
      seekWatchdogRef.current = window.setTimeout(() => {
        v.removeEventListener("seeked", handleSeeked);
        restartAtStart();
      }, SEEK_WATCHDOG_MS);

      try {
        v.currentTime = 0;
        if (!v.seeking && v.currentTime < 0.05) {
          v.removeEventListener("seeked", handleSeeked);
          restartAtStart();
        }
      } catch {
        v.removeEventListener("seeked", handleSeeked);
        restartAtStart();
      }
    };

    const startLoopSequence = () => {
      clearSyncTimer();
      clearLoopTimers();
      transitionToState(BUSINESS_HERO_STATES.length - 1);
      if (!canPlaybackRun()) {
        loopPhaseRef.current = "idle";
        try {
          v.currentTime = 0;
        } catch {
          // Ignore seek errors when offscreen.
        }
        transitionToState(0);
        setVideoFading(false);
        return;
      }

      loopPhaseRef.current = "holding";
      holdTimerRef.current = window.setTimeout(() => {
        if (!canPlaybackRun()) {
          loopPhaseRef.current = "idle";
          return;
        }
        loopPhaseRef.current = "fading";
        setVideoFading(true);
        transitionToState(0);
        fadeTimerRef.current = window.setTimeout(beginSeekReset, VIDEO_FADE_MS);
      }, END_HOLD_MS);
    };

    const onPlaying = () => {
      bufferingRef.current = false;
      setVideoReady(true);
      setVideoFading(false);
      scheduleNextSync();
    };

    const onWaiting = () => {
      bufferingRef.current = true;
      clearSyncTimer();
    };

    const onPause = () => {
      clearSyncTimer();
    };

    const onTimeUpdate = () => {
      if (loopPhaseRef.current !== "idle") return;
      const stage = resolveStageForTime(v.currentTime);
      if (stage !== currentIdxRef.current) {
        transitionToState(stage);
        scheduleNextSync();
      }
    };

    const onEnded = () => {
      if (loopPhaseRef.current !== "idle") return;
      startLoopSequence();
    };

    const onCanPlay = () => {
      tryPlay();
    };

    const onSeeked = () => {
      if (loopPhaseRef.current === "idle") scheduleNextSync();
    };

    const onRateChange = () => {
      if (loopPhaseRef.current === "idle") scheduleNextSync();
    };

    const onError = () => {
      if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        clearSyncTimer();
        clearLoopTimers();
        setVideoFailed(true);
      }
    };

    const syncVisibilityPlayback = () => {
      if (canPlaybackRun()) {
        if (loopPhaseRef.current === "idle") {
          if (v.ended) startLoopSequence();
          else tryPlay();
        }
      } else {
        clearSyncTimer();
        if (loopPhaseRef.current === "holding" || loopPhaseRef.current === "fading") {
          clearLoopTimers();
          loopPhaseRef.current = "idle";
          setVideoFading(false);
          try {
            v.currentTime = 0;
          } catch {
            // Ignore seek errors when resetting offscreen.
          }
          transitionToState(0);
        }
        if (!v.paused) v.pause();
      }
    };

    const io = el
      ? new IntersectionObserver(
          ([entry]) => {
            inViewRef.current = entry.isIntersecting;
            syncVisibilityPlayback();
          },
          { threshold: 0.2 },
        )
      : null;
    if (io && el) io.observe(el);

    const onVisibility = () => {
      pageVisibleRef.current = document.visibilityState === "visible";
      syncVisibilityPlayback();
    };
    document.addEventListener("visibilitychange", onVisibility);

    v.addEventListener("playing", onPlaying);
    v.addEventListener("waiting", onWaiting);
    v.addEventListener("stalled", onWaiting);
    v.addEventListener("pause", onPause);
    v.addEventListener("timeupdate", onTimeUpdate);
    v.addEventListener("ended", onEnded);
    v.addEventListener("canplay", onCanPlay);
    v.addEventListener("seeked", onSeeked);
    v.addEventListener("ratechange", onRateChange);
    v.addEventListener("error", onError, true);

    tryPlay();

    return () => {
      io?.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      clearSyncTimer();
      clearLoopTimers();
      window.clearTimeout(exitTimerRef.current);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("waiting", onWaiting);
      v.removeEventListener("stalled", onWaiting);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("timeupdate", onTimeUpdate);
      v.removeEventListener("ended", onEnded);
      v.removeEventListener("canplay", onCanPlay);
      v.removeEventListener("seeked", onSeeked);
      v.removeEventListener("ratechange", onRateChange);
      v.removeEventListener("error", onError, true);
      v.pause();
    };
  }, [
    mode,
    videoFailed,
    transitionToState,
    tryPlay,
    canPlaybackRun,
    clearSyncTimer,
    clearLoopTimers,
  ]);

  const showVideo = mode === "video" && !videoFailed;

  return (
    <section
      ref={heroRef}
      className="hero biz-hero"
      aria-label={t.businessHero.sectionAria}
    >
      <div className="hero-content">
        <HeroText
          states={t.businessHero.states}
          activeIdx={stateIdx}
          exitingIdx={exitingIdx}
          hasTransitioned={hasTransitioned}
        />
        <div className="hero-cta-wrap biz-hero-cta-wrap">
          <Link
            href={ACCOUNT_REGISTRATION_HREFS.business}
            prefetch={false}
            className="btn btn-sm hero-cta"
          >
            <span className="btn-label">{t.businessHero.ctaLabel}</span>
          </Link>
        </div>
      </div>

      <div className="hero-stage" aria-hidden="true">
        <div className="hero-media">
          <picture className="hero-poster-picture" data-hidden={videoReady}>
            <source media="(max-width: 767px)" srcSet="/videos/business-hero-poster-m.webp" />
            <img
              src="/videos/business-hero-poster.webp"
              alt=""
              width={1920}
              height={1080}
              fetchPriority="high"
              loading="eager"
              decoding="sync"
              className="hero-poster"
            />
          </picture>

          {showVideo ? (
            <video
              ref={videoRef}
              className="hero-video"
              data-ready={videoReady}
              data-fading={videoFading}
              muted
              playsInline
              preload="metadata"
              poster="/videos/business-hero-poster.webp"
              disablePictureInPicture
              aria-hidden="true"
              tabIndex={-1}
            >
              <source src="/videos/business-hero-opt.mp4" type="video/mp4" />
            </video>
          ) : null}
        </div>
      </div>
    </section>
  );
}
