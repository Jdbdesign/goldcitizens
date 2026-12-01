"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { ACCOUNT_REGISTRATION_HREFS } from "@/lib/navigation";
import HeroText, { type HeroStoryState } from "./HeroText";

/* ------------------------------------------------------------------ */
/* Synchronised 3-State Hero Storyline (matched to Final Preview1.mp4) */
/* ------------------------------------------------------------------ */

export const HERO_STATES: HeroStoryState[] = [
  {
    id: "starting-small",
    eyebrow: "PRECIOUS METALS, REIMAGINED",
    headline: "Start building something meaningful with precious metals.",
    description: "Begin with what you can and build towards what matters.",
  },
  {
    id: "buying-accumulating",
    eyebrow: "GOLD. SILVER. PLATINUM.",
    headline: "Own physical gold, silver and platinum in smaller amounts.",
    description: "Buy precious metals in quantities that work for you. Every gram counts.",
  },
  {
    id: "building-ownership",
    eyebrow: "YOUR GOLD. YOUR JOURNEY.",
    headline: "Turn small beginnings into meaningful precious-metal holdings.",
    description:
      "Accumulate gradually, set your goals and build your physical metal collection over time.",
  },
];

/**
 * Non-uniform stage thresholds matched to the 10.60s video timeline:
 * - 0.00s..3.40s: Empty tray into early small drops (State 01: Starting Small)
 * - 3.40s..7.75s: Pieces accumulate and mound across tray (State 02: Buying & Accumulating)
 * - 7.75s..10.60s + 4.2s settled hold: Bullion bars rise & settle (State 03: Building Ownership)
 */
const STAGE_THRESHOLDS_SEC = [0, 3.4, 7.75] as const;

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

export default function Hero() {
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

  // Synchronise text stages directly to video playback clock and handle resilient looping.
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
      transitionToState(HERO_STATES.length - 1);
      if (!canPlaybackRun()) {
        // Offscreen at cycle end: reset quietly to frame 0 so return is immediate.
        loopPhaseRef.current = "idle";
        try {
          v.currentTime = 0;
        } catch {
          // Ignore seek errors on unbuffered elements.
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
      className="hero"
      aria-label={t.personalHero.sectionAria}
    >
      <div className="hero-content">
        <HeroText
          states={t.personalHero.states}
          activeIdx={stateIdx}
          exitingIdx={exitingIdx}
          hasTransitioned={hasTransitioned}
        />
        <div className="hero-cta-wrap">
          <Link
            href={ACCOUNT_REGISTRATION_HREFS.personal}
            prefetch={false}
            className="btn btn-sm hero-cta"
          >
            <span className="btn-label">{t.personalHero.ctaLabel}</span>
          </Link>
        </div>
      </div>

      <div className="hero-stage" aria-hidden="true">
        <div className="hero-media">
          <picture className="hero-poster-picture" data-hidden={videoReady}>
            <source media="(max-width: 767px)" srcSet="/videos/hero-final-poster-m.webp" />
            <img
              src="/videos/hero-final-poster.webp"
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
              preload="auto"
              poster="/videos/hero-final-poster.webp"
              disablePictureInPicture
              aria-hidden="true"
              tabIndex={-1}
            >
              <source src="/videos/hero-final-opt.mp4" type="video/mp4" />
              <source src="/videos/hero-final-opt.webm" type="video/webm" />
            </video>
          ) : null}
        </div>
      </div>
    </section>
  );
}
