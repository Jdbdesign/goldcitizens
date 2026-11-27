"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import HeroText, { type HeroTextHandle } from "./HeroText";
import GoldDust from "./GoldDust";
import CursorLight, { type PointerState } from "./CursorLight";

/* ------------------------------------------------------------------ */
/* Slide content: edit here.                                           */
/* ------------------------------------------------------------------ */

export type Slide = {
  title: string;
  description: string;
  cta: string;
  href: string;
  /** Base name in /public/videos: <video>.webm/.mp4, <video>-m.webm/.mp4 */
  video: string;
  /** Base name in /public/videos: <poster>.webp and <poster>-m.webp */
  poster: string;
  /** Seconds before the text starts to appear. */
  textDelay: number;
  /** object-position used on mobile (< 768px) so the subject stays in frame. */
  objectPosition: string;
};

export const SLIDES: Slide[] = [
  {
    title: "Own Your Worth",
    description:
      "Discover a world where gold represents more than wealth. Explore a platform built around value, opportunity and a more meaningful relationship with gold.",
    cta: "Discover GoldCitizens",
    href: "#why-gold-citizens",
    video: "hero-1",
    poster: "hero-1",
    textDelay: 3.5,
    objectPosition: "70% center",
  },
  {
    title: "Your Gold, Secured.",
    description:
      "Every piece is guarded behind world-class security, so your wealth stays safe and ready whenever you need it.",
    cta: "See How We Protect It",
    href: "#security",
    video: "hero-2",
    poster: "hero-2",
    textDelay: 3.5,
    objectPosition: "60% center",
  },
  {
    title: "Unveil Your Wealth.",
    description:
      "Join Gold Citizens and own real gold bars and coins, one piece at a time. Your journey starts here.",
    cta: "Become a Citizen",
    href: "#get-started",
    video: "hero-3",
    poster: "hero-3",
    textDelay: 3.0,
    objectPosition: "65% center",
  },
];

/* ------------------------------------------------------------------ */
/* Behaviour switches and timing.                                      */
/* ------------------------------------------------------------------ */

export const SLIDE_DURATION = 8000;
export const CROSSFADE_MS = 800;
export const ENABLE_CURSOR_LIGHT = true;
export const ENABLE_DUST = true;
export const ENABLE_MAGNETIC = true;
/** If slide 1's video hasn't started by then, start the slide clock anyway. */
const FIRST_VIDEO_WAIT_MS = 2500;

export const ANIM = {
  ease: "cubic-bezier(0.22, 1, 0.36, 1)",
  wordStagger: 90,
  wordDuration: 900,
  sweep: true,
  sweepGap: 80,
  sweepDuration: 1200,
  descOffset: 250,
  lineDuration: 700,
  lineStagger: 80,
  buttonOffset: 200,
  outlineDuration: 600,
  exitDuration: 400,
};
export type AnimConfig = typeof ANIM;

/* ------------------------------------------------------------------ */

type Mode = "init" | "video" | "poster" | "reduced";

type NetworkInformationLike = { saveData?: boolean; effectiveType?: string };

function detectMode(): Exclude<Mode, "init"> {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "reduced";
  const conn = (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
  if (conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType ?? ""))) return "poster";
  return "video";
}

const idle = (fn: () => void) => {
  if ("requestIdleCallback" in window) {
    const id = window.requestIdleCallback(fn, { timeout: 2000 });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(fn, 1200);
  return () => clearTimeout(id);
};

function SlideVideo({
  slide,
  index,
  onRegister,
  onPlaying,
  onFail,
}: {
  slide: Slide;
  index: number;
  onRegister: (i: number, el: HTMLVideoElement | null) => void;
  onPlaying: (i: number) => void;
  onFail: (i: number) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    const playing = () => {
      v.dataset.ready = "true";
      onPlaying(index);
    };
    // <source> errors don't bubble, but they do pass through the capture phase.
    const error = () => {
      if (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) onFail(index);
    };
    v.addEventListener("playing", playing);
    v.addEventListener("error", error, true);
    onRegister(index, v);
    return () => {
      v.removeEventListener("playing", playing);
      v.removeEventListener("error", error, true);
      v.pause();
      onRegister(index, null);
    };
  }, [index, onRegister, onPlaying, onFail]);

  const base = `/videos/${slide.video}`;
  return (
    <video ref={ref} muted playsInline preload="auto" disablePictureInPicture aria-hidden="true" tabIndex={-1}>
      <source src={`${base}-m.webm`} type="video/webm" media="(max-width: 767px)" />
      <source src={`${base}-m.mp4`} type="video/mp4" media="(max-width: 767px)" />
      <source src={`${base}.webm`} type="video/webm" />
      <source src={`${base}.mp4`} type="video/mp4" />
    </video>
  );
}

type ClockEvent = { at: number; fn: () => void; done: boolean };

/**
 * Dash geometry as CSS expressions. Bars sit exactly where the design puts them;
 * each button's hit area is at least 24px wide and never overlaps its neighbours.
 */
function dashTargets(active: number) {
  const len = (k: number) => (k === active ? "var(--dash-long)" : "var(--dash-short)");
  const n = SLIDES.length;
  const start: string[] = [];
  let acc = "0px";
  for (let i = 0; i < n; i++) {
    start.push(acc);
    acc = `(${acc} + ${len(i)} + var(--dash-gap))`;
  }
  const out: { start: string; left: string; width: string }[] = new Array(n);
  let right = `max(${start[n - 1]} + ${len(n - 1)}, ${start[n - 1]} - var(--dash-gap) / 2 + 24px)`;
  for (let i = n - 1; i >= 0; i--) {
    const left = `min(${start[i]} - var(--dash-gap) / 2, ${right} - 24px)`;
    out[i] = { start: `(${start[i]})`, left: `calc(${left})`, width: `calc(${right} - ${left})` };
    right = left;
  }
  return out;
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const textRef = useRef<HeroTextHandle>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const videos = useRef<(HTMLVideoElement | null)[]>([]);
  const pointer = useRef<PointerState>({ x: 0, y: 0, inside: false });

  const [mode, setMode] = useState<Mode>("init");
  const [active, setActive] = useState(0);
  const [outgoing, setOutgoing] = useState<number | null>(null);
  const [textIdx, setTextIdx] = useState(0);
  const [textKey, setTextKey] = useState(0);
  const [nextLoad, setNextLoad] = useState<number | null>(null);
  const [failed, setFailed] = useState<boolean[]>(() => SLIDES.map(() => false));
  const [dashesShown, setDashesShown] = useState(false);
  const [effectsOn, setEffectsOn] = useState(false);
  // Posters for slides 2+ are fetched only after the page has loaded, to keep the LCP path lean.
  const [postersReady, setPostersReady] = useState(false);
  // Dust + cursor light are cosmetic: set them up once the browser is idle after load.
  const [fxReady, setFxReady] = useState(false);

  const modeRef = useRef<Mode>("init");
  const activeRef = useRef(0);
  const startedRef = useRef(false);
  const inViewRef = useRef(true);
  const pageVisibleRef = useRef(true);
  const runningRef = useRef(false);
  const clock = useRef({ elapsed: 0, since: 0, running: false, events: [] as ClockEvent[] });
  const timers = useRef<number[]>([]);
  const pausedAnims = useRef<Animation[]>([]);
  const fillAnim = useRef<Animation | null>(null);
  const revealStarted = useRef(false);
  const firstPlayHandled = useRef(false);
  const cancelIdle = useRef<(() => void) | null>(null);
  const outgoingTimer = useRef<number | undefined>(undefined);
  const textSwapTimer = useRef<number | undefined>(undefined);
  const advanceRef = useRef<() => void>(() => {});

  /* ----------------------------- clock ----------------------------- */

  const clockNow = useCallback(() => {
    const c = clock.current;
    return c.running ? c.elapsed + performance.now() - c.since : c.elapsed;
  }, []);
  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);
  const schedule = useCallback(() => {
    clearTimers();
    const t = clockNow();
    for (const ev of clock.current.events) {
      if (ev.done) continue;
      timers.current.push(
        window.setTimeout(() => {
          ev.done = true;
          ev.fn();
        }, Math.max(0, ev.at - t)),
      );
    }
  }, [clockNow, clearTimers]);

  const playActiveVideo = useCallback(() => {
    if (modeRef.current !== "video") return;
    const i = activeRef.current;
    const v = videos.current[i];
    if (!v || v.ended) return;
    v.muted = true;
    v.play().catch(() => {
      // AbortError (a pause() or unmount interrupted a pending play) and NotAllowedError
      // (autoplay refused) are not broken files: the poster stays visible until the video
      // actually plays, and the next play() attempt can still succeed. Real decode/network
      // failures arrive via the "error" listener in SlideVideo and remove the video there.
    });
  }, []);


  /** Start or pause everything time-based depending on visibility. */
  const applyRunState = useCallback(() => {
    const can =
      startedRef.current && inViewRef.current && pageVisibleRef.current && modeRef.current !== "reduced";
    if (can === runningRef.current) {
      if (can) playActiveVideo();
      return;
    }
    runningRef.current = can;
    const c = clock.current;
    if (can) {
      c.since = performance.now();
      c.running = true;
      schedule();
      pausedAnims.current.forEach((a) => a.playState === "paused" && a.play());
      pausedAnims.current = [];
      playActiveVideo();
    } else {
      c.elapsed = clockNow();
      c.running = false;
      clearTimers();
      const root = heroRef.current;
      if (root) {
        const list = root.getAnimations({ subtree: true }).filter((a) => a.playState === "running");
        list.forEach((a) => a.pause());
        pausedAnims.current.push(...list);
      }
      videos.current.forEach((v) => v && !v.paused && v.pause());
    }
  }, [playActiveVideo, clockNow, clearTimers, schedule]);

  const startSlide = useCallback(
    (i: number, keepVideoTime = false) => {
      const slide = SLIDES[i];
      clearTimers();
      revealStarted.current = false;
      const c = clock.current;
      c.elapsed = 0;
      c.since = performance.now();
      c.events = [
        {
          at: slide.textDelay * 1000,
          fn: () => {
            revealStarted.current = true;
            textRef.current?.reveal();
          },
          done: false,
        },
        {
          at: SLIDE_DURATION - ANIM.exitDuration,
          fn: () => textRef.current?.exit(),
          done: false,
        },
        { at: SLIDE_DURATION, fn: () => advanceRef.current(), done: false },
      ];

      // Progress dash fill (WAAPI so it pauses with everything else).
      fillAnim.current?.cancel();
      fillRefs.current.forEach((el) => el?.getAnimations().forEach((a) => a.cancel()));
      const fillEl = fillRefs.current[i];
      if (fillEl) {
        const a = fillEl.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], {
          duration: SLIDE_DURATION,
          easing: "linear",
          fill: "forwards",
        });
        fillAnim.current = a;
        if (!c.running) {
          a.pause();
          pausedAnims.current.push(a);
        }
      }

      const v = videos.current[i];
      if (v && !keepVideoTime) v.currentTime = 0;
      startedRef.current = true;
      if (c.running) {
        schedule();
        playActiveVideo();
      } else {
        applyRunState();
      }
    },
    [applyRunState, playActiveVideo, clearTimers, schedule],
  );

  const goTo = useCallback(
    (i: number, user = false) => {
      const prev = activeRef.current;
      cancelIdle.current?.();
      cancelIdle.current = null;
      setNextLoad(null);

      if (prev !== i) {
        const pv = videos.current[prev];
        pv?.pause(); // hold the current frame during the crossfade
        activeRef.current = i;
        setActive(i);
        setOutgoing(prev);
        clearTimeout(outgoingTimer.current);
        outgoingTimer.current = window.setTimeout(() => setOutgoing(null), CROSSFADE_MS);
      }

      clearTimeout(textSwapTimer.current);
      const swapText = () => {
        setTextIdx(i);
        setTextKey((k) => k + 1);
      };
      if (user && revealStarted.current) {
        textRef.current?.exit();
        textSwapTimer.current = window.setTimeout(swapText, ANIM.exitDuration);
      } else {
        swapText();
      }
      startSlide(i);
    },
    [startSlide],
  );

  useEffect(() => {
    advanceRef.current = () => goTo((activeRef.current + 1) % SLIDES.length);
  }, [goTo]);

  /* ------------------------- video callbacks ------------------------ */

  const onRegister = useCallback(
    (i: number, el: HTMLVideoElement | null) => {
      videos.current[i] = el;
      // Slide 1 starts playing as soon as it mounts; its "playing" event then starts the clock.
      const firstStart = !startedRef.current && inViewRef.current && pageVisibleRef.current;
      if (el && i === activeRef.current && (runningRef.current || firstStart)) playActiveVideo();
    },
    [playActiveVideo],
  );

  const onPlaying = useCallback(
    (i: number) => {
      if (i !== activeRef.current) return;
      const next = (i + 1) % SLIDES.length;
      if (!firstPlayHandled.current) {
        firstPlayHandled.current = true;
        if (!startedRef.current) startSlide(0, true);
        cancelIdle.current = idle(() => setNextLoad(next));
      } else {
        setNextLoad(next);
      }
    },
    [startSlide],
  );

  const onFail = useCallback(
    (i: number) => {
      setFailed((f) => f.map((x, k) => (k === i ? true : x)));
      if (i === 0 && !startedRef.current) startSlide(0);
    },
    [startSlide],
  );

  /* ----------------------------- setup ----------------------------- */

  useEffect(() => {
    let cancel = () => {};
    const ready = () => {
      cancel = idle(() => {
        setPostersReady(true);
        setFxReady(true);
      });
    };
    if (document.readyState === "complete") ready();
    else window.addEventListener("load", ready, { once: true });
    return () => {
      window.removeEventListener("load", ready);
      cancel();
    };
  }, []);

  useEffect(() => {
    const m = detectMode();
    modeRef.current = m;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMode(m);
    if (m === "reduced") {
      textRef.current?.showInstant();
      setDashesShown(true);
      fillRefs.current[0]?.animate([{ transform: "scaleX(1)" }], { duration: 0, fill: "forwards" });
      return;
    }
    setEffectsOn(true);
    if (m === "poster") {
      startSlide(0);
      return;
    }
    const t = window.setTimeout(() => {
      if (!startedRef.current) startSlide(0);
    }, FIRST_VIDEO_WAIT_MS);
    return () => clearTimeout(t);
  }, [startSlide]);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        applyRunState();
        setEffectsOn(entry.isIntersecting && pageVisibleRef.current && modeRef.current !== "reduced");
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    const onVis = () => {
      pageVisibleRef.current = document.visibilityState === "visible";
      applyRunState();
      setEffectsOn(inViewRef.current && pageVisibleRef.current && modeRef.current !== "reduced");
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      clearTimers();
      clearTimeout(outgoingTimer.current);
      clearTimeout(textSwapTimer.current);
      cancelIdle.current?.();
    };
  }, [applyRunState, clearTimers]);

  /* -------------------- pointer: light + magnetic -------------------- */

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || modeRef.current === "reduced") return;
    const hero = heroRef.current;
    if (!hero) return;
    const r = hero.getBoundingClientRect();
    pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top, inside: true };

    if (!ENABLE_MAGNETIC) return;
    const btn = ctaRef.current;
    const wrap = btn?.closest<HTMLElement>("[data-magnetic]");
    if (!btn || !wrap || !textRef.current?.isShown()) return;
    const b = btn.getBoundingClientRect();
    const dx = Math.max(b.left - e.clientX, 0, e.clientX - b.right);
    const dy = Math.max(b.top - e.clientY, 0, e.clientY - b.bottom);
    const dist = Math.hypot(dx, dy);
    if (dist < 80) {
      const cx = b.left + b.width / 2;
      const cy = b.top + b.height / 2;
      const tx = ((e.clientX - cx) / (b.width / 2 + 80)) * 6;
      const ty = ((e.clientY - cy) / (b.height / 2 + 80)) * 6;
      wrap.style.transform = `translate(${tx.toFixed(2)}px, ${ty.toFixed(2)}px)`;
    } else if (wrap.style.transform) {
      wrap.style.transform = "";
    }
  };

  const onPointerLeave = () => {
    pointer.current = { ...pointer.current, inside: false };
    const wrap = ctaRef.current?.closest<HTMLElement>("[data-magnetic]");
    if (wrap) wrap.style.transform = "";
  };

  /* ----------------------------- render ----------------------------- */

  const isMounted = (i: number) =>
    mode === "video" &&
    !failed[i] &&
    (i === active || i === outgoing || (outgoing === null && i === nextLoad));

  return (
    <section
      ref={heroRef}
      className="hero"
      aria-roledescription="carousel"
      aria-label="Gold Citizens"
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div className="slides">
        {SLIDES.map((s, i) => (
          <div
            key={s.video}
            className="slide"
            data-active={i === active}
            aria-hidden={i !== active}
            style={{ "--pos-m": s.objectPosition } as React.CSSProperties}
          >
            <div className="slide-media">
              {i === 0 || postersReady || i === active ? (
              <picture>
                <source media="(max-width: 767px)" srcSet={`/videos/${s.poster}-m.webp`} />
                {/* Plain <img>: posters are pre-optimised WebP; slide 1 is the LCP element. */}
                <img
                  src={`/videos/${s.poster}.webp`}
                  alt=""
                  width={1920}
                  height={1080}
                  fetchPriority={i === 0 ? "high" : "low"}
                  loading={i === 0 ? "eager" : "lazy"}
                  decoding={i === 0 ? "sync" : "async"}
                />
              </picture>
              ) : null}
              {isMounted(i) ? (
                <SlideVideo slide={s} index={i} onRegister={onRegister} onPlaying={onPlaying} onFail={onFail} />
              ) : null}
            </div>
          </div>
        ))}
      </div>

      <div className="hero-shade" aria-hidden="true" />
      {ENABLE_DUST && fxReady && mode !== "reduced" && mode !== "init" ? (
        <GoldDust running={effectsOn} pointer={pointer} />
      ) : null}
      {ENABLE_CURSOR_LIGHT && fxReady && mode !== "reduced" && mode !== "init" ? (
        <CursorLight running={effectsOn} pointer={pointer} />
      ) : null}

      <div className="hero-content">
        <HeroText
          key={`${textIdx}-${textKey}`}
          ref={textRef}
          slide={SLIDES[textIdx]}
          anim={ANIM}
          ctaRef={ctaRef}
          onButtonStart={() => setDashesShown(true)}
        />
        <div className="dashes" data-shown={dashesShown} role="group" aria-label="Choose slide">
          {dashTargets(active).map(({ start, left, width }, i) => (
            <button
              key={SLIDES[i].video}
              type="button"
              className="dash"
              aria-label={`Go to slide ${i + 1}`}
              aria-current={i === active}
              style={{ "--x": left, "--w": width, "--bar-x": `calc(${start} - ${left})` } as React.CSSProperties}
              onClick={() => goTo(i, true)}
            >
              <span className="dash-bar">
                <span
                  className="dash-fill"
                  ref={(el) => {
                    fillRefs.current[i] = el;
                  }}
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
