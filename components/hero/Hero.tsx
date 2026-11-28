"use client";

import { useCallback, useEffect, useRef, useState } from "react";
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
 * Non-uniform stage thresholds matched to Final Preview1.mp4 (10.61s):
 * - 0.00s..3.40s (~3.4s): Empty tray into early small drops (State 01: Starting Small)
 * - 3.40s..7.75s (~4.35s): Pieces accumulate and mound across the tray (State 02: Buying & Accumulating)
 * - 7.75s..10.61s + 4.2s hold (~7.06s): Mound transforms into rising 1000g bullion bars & settles (State 03: Building Ownership)
 */
const STAGE_THRESHOLDS_SEC = [0, 3.4, 7.75] as const;

const COPY_EXIT_CLEANUP_MS = 820;
const END_HOLD_MS = 4200;
const VIDEO_FADE_MS = 750;

type MediaMode = "init" | "video" | "poster" | "reduced";
type NetworkInformationLike = { saveData?: boolean; effectiveType?: string };

function detectMediaMode(): Exclude<MediaMode, "init"> {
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
  const heroRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [mode, setMode] = useState<MediaMode>("init");
  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [videoFading, setVideoFading] = useState(false);
  const [stateIdx, setStateIdx] = useState(0);
  const [exitingIdx, setExitingIdx] = useState<number | null>(null);
  const [hasTransitioned, setHasTransitioned] = useState(false);
  const [transitionCycle, setTransitionCycle] = useState(0);

  const modeRef = useRef<MediaMode>("init");
  const currentIdxRef = useRef(0);
  const inViewRef = useRef(true);
  const pageVisibleRef = useRef(true);
  const loopingRef = useRef(false);
  const exitTimerRef = useRef<number | undefined>(undefined);
  const loopTimersRef = useRef<number[]>([]);
  const rafRef = useRef<number>(0);

  const clearLoopTimers = useCallback(() => {
    loopTimersRef.current.forEach(clearTimeout);
    loopTimersRef.current = [];
  }, []);

  const transitionToState = useCallback((nextIdx: number) => {
    const prevIdx = currentIdxRef.current;
    if (nextIdx === prevIdx) return;
    currentIdxRef.current = nextIdx;
    clearTimeout(exitTimerRef.current);
    setHasTransitioned(true);
    setTransitionCycle((c) => c + 1);
    setExitingIdx(prevIdx);
    setStateIdx(nextIdx);
    exitTimerRef.current = window.setTimeout(() => {
      setExitingIdx(null);
    }, COPY_EXIT_CLEANUP_MS);
  }, []);

  const tryPlay = useCallback(() => {
    const v = videoRef.current;
    if (!v || modeRef.current !== "video" || loopingRef.current || v.ended) return;
    if (!inViewRef.current || !pageVisibleRef.current) return;
    v.muted = true;
    v.play().catch(() => {
      // Autoplay blocked or interrupted by pause/unmount: poster fallback remains visible.
    });
  }, []);

  useEffect(() => {
    const m = detectMediaMode();
    modeRef.current = m;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMode(m);
  }, []);

  // Track hero visibility & tab visibility so playback pauses cleanly off-screen.
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const syncVisibilityPlayback = () => {
      const v = videoRef.current;
      if (!v || modeRef.current !== "video") return;
      if (inViewRef.current && pageVisibleRef.current) {
        tryPlay();
      } else if (!v.paused) {
        v.pause();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        syncVisibilityPlayback();
      },
      { threshold: 0.2 },
    );
    io.observe(el);

    const onVisibility = () => {
      pageVisibleRef.current = document.visibilityState === "visible";
      syncVisibilityPlayback();
    };
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [tryPlay]);

  // Synchronise text state directly with video currentTime & handle seamless controlled loop.
  useEffect(() => {
    if (mode !== "video" || videoFailed) return;
    const v = videoRef.current;
    if (!v) return;

    v.muted = true;

    const syncTime = () => {
      if (loopingRef.current) return;
      const next = resolveStageForTime(v.currentTime);
      transitionToState(next);
    };

    const tick = () => {
      if (!v.paused && !v.ended && !loopingRef.current) {
        syncTime();
        rafRef.current = window.requestAnimationFrame(tick);
      } else {
        rafRef.current = 0;
      }
    };

    const stopTick = () => {
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };

    const onPlaying = () => {
      setVideoReady(true);
      setVideoFading(false);
      syncTime();
      if (!rafRef.current) rafRef.current = window.requestAnimationFrame(tick);
    };

    const onPause = () => {
      stopTick();
    };

    const onEnded = () => {
      stopTick();
      transitionToState(HERO_STATES.length - 1);
      if (loopingRef.current) return;
      loopingRef.current = true;
      clearLoopTimers();

      // Hold the final settled bullion composition, fade softly to #070707, then restart cleanly at frame 0.
      const holdTimer = window.setTimeout(() => {
        setVideoFading(true);
        transitionToState(0);

        const resetTimer = window.setTimeout(() => {
          const handleSeeked = () => {
            v.removeEventListener("seeked", handleSeeked);
            loopingRef.current = false;
            setVideoFading(false);
            if (inViewRef.current && pageVisibleRef.current && modeRef.current === "video") {
              v.muted = true;
              v.play().catch(() => {});
            }
          };

          v.addEventListener("seeked", handleSeeked, { once: true });
          try {
            v.currentTime = 0;
          } catch {
            v.removeEventListener("seeked", handleSeeked);
            loopingRef.current = false;
            setVideoFading(false);
          }
        }, VIDEO_FADE_MS);

        loopTimersRef.current.push(resetTimer);
      }, END_HOLD_MS);

      loopTimersRef.current.push(holdTimer);
    };

    const onError = () => {
      if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        stopTick();
        setVideoFailed(true);
      }
    };

    const onCanPlay = () => {
      tryPlay();
    };

    v.addEventListener("playing", onPlaying);
    v.addEventListener("pause", onPause);
    v.addEventListener("timeupdate", syncTime);
    v.addEventListener("ended", onEnded);
    v.addEventListener("canplay", onCanPlay);
    v.addEventListener("error", onError, true);

    tryPlay();

    return () => {
      stopTick();
      clearLoopTimers();
      clearTimeout(exitTimerRef.current);
      v.removeEventListener("playing", onPlaying);
      v.removeEventListener("pause", onPause);
      v.removeEventListener("timeupdate", syncTime);
      v.removeEventListener("ended", onEnded);
      v.removeEventListener("canplay", onCanPlay);
      v.removeEventListener("error", onError, true);
      v.pause();
    };
  }, [mode, videoFailed, transitionToState, tryPlay, clearLoopTimers]);

  const showVideo = mode === "video" && !videoFailed;

  return (
    <section
      ref={heroRef}
      className="hero"
      aria-label="Gold Citizens — Precious Metals, Reimagined"
    >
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
              <source src="/videos/hero-final-preview.mp4" type="video/mp4" />
            </video>
          ) : null}
        </div>
      </div>

      <div className="hero-content">
        <HeroText
          activeState={HERO_STATES[stateIdx]}
          exitingState={exitingIdx !== null ? HERO_STATES[exitingIdx] : null}
          hasTransitioned={hasTransitioned}
          transitionCycle={transitionCycle}
        />
      </div>
    </section>
  );
}
