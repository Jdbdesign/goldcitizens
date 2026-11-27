"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { AnimConfig, Slide } from "./Hero";

export type HeroTextHandle = {
  reveal: () => void;
  exit: () => Animation | null;
  showInstant: () => void;
  isShown: () => boolean;
};

type Props = {
  slide: Slide;
  anim: AnimConfig;
  ctaRef?: React.Ref<HTMLAnchorElement>;
  onButtonStart?: () => void;
};

function Arrow() {
  return (
    <svg viewBox="0 0 14 12" width="14" height="12" fill="none" aria-hidden="true">
      <path
        d="M1 6h11.5M7.5 1l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TitleWords({ words }: { words: string[] }) {
  return (
    <>
      {words.map((w, i) => (
        <span key={i}>
          <span className="word-mask">
            <span className="word">{w}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

const HeroText = forwardRef<HeroTextHandle, Props>(function HeroText({ slide, anim, ctaRef, onButtonStart }, ref) {
  const rootRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const sweepWinRef = useRef<HTMLSpanElement>(null);
  const sweepTextRef = useRef<HTMLSpanElement>(null);
  const [lines, setLines] = useState<string[] | null>(null);
  const [shown, setShown] = useState(false);
  const animsRef = useRef<Animation[]>([]);
  const exitAnimRef = useRef<Animation | null>(null);
  const revealStartedRef = useRef(false);
  const shownRef = useRef(false);

  const words = slide.title.split(" ");
  const descWords = slide.description.split(" ");

  // Split the description into its rendered lines; avoid unmounting active .line animations mid-reveal.
  useLayoutEffect(() => {
    const p = descRef.current;
    if (!p) return;
    let lastWidth = p.clientWidth;
    const measure = () => {
      const width = p.clientWidth;
      if (width === lastWidth) return;
      lastWidth = width;
      if (!revealStartedRef.current || shownRef.current) {
        setLines(null);
      }
    };
    const ro = new ResizeObserver(measure);
    ro.observe(p);

    let active = true;
    document.fonts?.ready.then(() => {
      if (active && (!revealStartedRef.current || shownRef.current)) {
        setLines(null);
      }
    });

    return () => {
      active = false;
      ro.disconnect();
    };
  }, []);

  useLayoutEffect(() => {
    if (lines !== null) return;
    const p = descRef.current;
    if (!p) return;
    const spans = Array.from(p.querySelectorAll<HTMLSpanElement>("[data-w]"));
    if (!spans.length) return;
    const out: string[][] = [];
    let top = Number.NaN;
    for (const s of spans) {
      if (s.offsetTop !== top) {
        out.push([]);
        top = s.offsetTop;
      }
      out[out.length - 1].push(s.textContent ?? "");
    }
    setLines(out.map((l) => l.join(" ")));
  }, [lines]);

  // Cancel WAAPI animations only AFTER React has committed data-shown="true" to the DOM,
  // preventing a single-frame flash between WAAPI fill release and CSS final state.
  useLayoutEffect(() => {
    shownRef.current = shown;
    if (!shown) return;
    const id = requestAnimationFrame(() => {
      animsRef.current.forEach((a) => a.cancel());
      animsRef.current = [];
    });
    return () => cancelAnimationFrame(id);
  }, [shown]);

  useEffect(() => {
    const root = rootRef.current;
    return () => {
      animsRef.current.forEach((a) => a.cancel());
      animsRef.current = [];
      exitAnimRef.current?.cancel();
      exitAnimRef.current = null;
      root?.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    };
  }, []);

  const track = (a: Animation) => {
    animsRef.current.push(a);
    return a;
  };

  const finishReveal = useCallback(() => {
    shownRef.current = true;
    setShown(true);
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      isShown: () => shown,
      showInstant: () => {
        revealStartedRef.current = true;
        shownRef.current = true;
        setShown(true);
      },
      exit: () => {
        const root = rootRef.current;
        if (!root) return null;
        exitAnimRef.current?.cancel();
        const animExit = root.animate(
          [
            { opacity: 1, transform: "translateY(0)" },
            { opacity: 0, transform: "translateY(-12px)" },
          ],
          { duration: anim.exitDuration, easing: anim.ease, fill: "forwards" },
        );
        exitAnimRef.current = animExit;
        return animExit;
      },
      reveal: () => {
        const root = rootRef.current;
        if (!root || revealStartedRef.current) return;
        revealStartedRef.current = true;

        // Cancel any lingering fill before re-animating.
        animsRef.current.forEach((a) => a.cancel());
        animsRef.current = [];

        const opts = (delay: number, duration: number): KeyframeAnimationOptions => ({
          delay,
          duration,
          easing: anim.ease,
          fill: "both",
        });

        // 1. Title words: rise from mask, fade, blur -> sharp.
        const wordEls = Array.from(root.querySelectorAll<HTMLElement>(".title-words .word"));
        wordEls.forEach((el, i) => {
          track(
            el.animate(
              [
                { transform: "translateY(110%)", opacity: 0, filter: "blur(8px)" },
                { transform: "translateY(0)", opacity: 1, filter: "blur(0px)" },
              ],
              opts(i * anim.wordStagger, anim.wordDuration),
            ),
          );
        });
        const titleDone = (wordEls.length - 1) * anim.wordStagger + anim.wordDuration;

        // Gold light sweep across the letters, once, after the title lands.
        const win = sweepWinRef.current;
        const txt = sweepTextRef.current;
        const title = titleRef.current;
        let sweepEnd = titleDone;
        if (anim.sweep && win && txt && title) {
          const w = title.clientWidth;
          const winW = Math.max(160, w * 0.38);
          win.style.width = `${winW}px`;
          txt.style.width = `${w}px`;
          const from = -winW;
          const to = w;
          const t = opts(titleDone + anim.sweepGap, anim.sweepDuration);
          t.easing = "cubic-bezier(0.45, 0, 0.25, 1)";
          track(win.animate([{ transform: `translateX(${from}px)` }, { transform: `translateX(${to}px)` }], t));
          track(txt.animate([{ transform: `translateX(${-from}px)` }, { transform: `translateX(${-to}px)` }], t));
          track(
            win.animate([{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.8 }, { opacity: 0 }], {
              ...t,
              easing: "linear",
            }),
          );
          sweepEnd = titleDone + anim.sweepGap + anim.sweepDuration;
        }

        // 2. Description, line by line.
        const lineEls = Array.from(root.querySelectorAll<HTMLElement>(".line"));
        lineEls.forEach((el, i) => {
          track(
            el.animate(
              [
                { transform: "translateY(105%)", opacity: 0 },
                { transform: "translateY(0)", opacity: 1 },
              ],
              opts(anim.descOffset + i * anim.lineStagger, anim.lineDuration),
            ),
          );
        });
        const descEnd = anim.descOffset + (lineEls.length - 1) * anim.lineStagger + anim.lineDuration;

        // 3. Button: fade + rise, outline draws, fill shows, arrow slides in last.
        const b = anim.descOffset + anim.buttonOffset;
        const q = anim.outlineDuration / 4;
        const motion = root.querySelector<HTMLElement>(".cta-motion");
        if (motion) {
          track(
            motion.animate(
              [
                { opacity: 0, transform: "translateY(16px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              opts(b, 700),
            ),
          );
        }
        const edge = (sel: string, axis: "X" | "Y", i: number) => {
          const el = root.querySelector<HTMLElement>(sel);
          if (el)
            track(
              el.animate([{ transform: `scale${axis}(0)` }, { transform: `scale${axis}(1)` }], {
                delay: b + 100 + i * q,
                duration: q,
                easing: "linear",
                fill: "both",
              }),
            );
        };
        edge(".edge-t", "X", 0);
        edge(".edge-r", "Y", 1);
        edge(".edge-b", "X", 2);
        edge(".edge-l", "Y", 3);
        const fillAt = b + 100 + anim.outlineDuration;
        const fill = root.querySelector<HTMLElement>(".btn-fill");
        const label = root.querySelector<HTMLElement>(".btn-label");
        const arrow = root.querySelector<HTMLElement>(".btn-arrow");
        if (fill) track(fill.animate([{ opacity: 0 }, { opacity: 1 }], opts(fillAt, 450)));
        if (label) track(label.animate([{ opacity: 0 }, { opacity: 1 }], opts(fillAt - 150, 450)));
        if (arrow)
          track(
            arrow.animate(
              [
                { opacity: 0, transform: "translateX(-12px)" },
                { opacity: 1, transform: "translateX(0)" },
              ],
              opts(fillAt + 200, 500),
            ),
          );
        const end = Math.max(sweepEnd, descEnd, fillAt + 700);

        // Pausable markers (WAAPI) instead of timers, so pausing the hero pauses them too.
        const marker = track(root.animate([{ opacity: 1 }, { opacity: 1 }], { duration: b }));
        marker.onfinish = () => onButtonStart?.();
        const endMarker = track(root.animate([{ opacity: 1 }, { opacity: 1 }], { duration: end }));
        endMarker.onfinish = finishReveal;
      },
    }),
    [shown, anim, finishReveal, onButtonStart],
  );

  return (
    <div className="hero-text" ref={rootRef} data-shown={shown}>
      <h1 className="hero-title" ref={titleRef} aria-label={slide.title}>
        <span className="title-words" aria-hidden="true">
          <TitleWords words={words} />
        </span>
        {anim.sweep ? (
          <span className="sweep" aria-hidden="true">
            <span className="sweep-win" ref={sweepWinRef}>
              <span className="sweep-text" ref={sweepTextRef}>
                {slide.title}
              </span>
            </span>
          </span>
        ) : null}
      </h1>

      <p className="hero-desc" ref={descRef}>
        {lines
          ? lines.map((l, i) => (
              <span className="line-mask" key={i}>
                <span className="line">{l}</span>
              </span>
            ))
          : descWords.map((w, i) => (
              <span key={i}>
                <span data-w="">{w}</span>
                {i < descWords.length - 1 ? " " : null}
              </span>
            ))}
      </p>

      <div className="cta-wrap" data-magnetic="">
        <div className="cta-motion">
          <a className="btn btn-lg" href={slide.href} ref={ctaRef}>
            <span className="btn-fill" aria-hidden="true" />
            <span className="edge edge-t" aria-hidden="true" />
            <span className="edge edge-r" aria-hidden="true" />
            <span className="edge edge-b" aria-hidden="true" />
            <span className="edge edge-l" aria-hidden="true" />
            <span className="btn-label">{slide.cta}</span>
            <span className="btn-arrow" aria-hidden="true">
              <Arrow />
            </span>
          </a>
        </div>
      </div>
    </div>
  );
});

export default HeroText;
