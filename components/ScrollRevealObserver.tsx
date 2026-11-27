"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

const REVEAL_SELECTORS = [
  ".metals-header",
  ".metals-grid",
  ".cmp-header",
  ".invest-header",
  ".invest-grid",
  ".acct-content",
].join(", ");

export function ScrollRevealBox({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "pending" | "visible">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.94) {
      const id = window.requestAnimationFrame(() => setState("visible"));
      return () => window.cancelAnimationFrame(id);
    }

    const startId = window.requestAnimationFrame(() => setState("pending"));
    let rafId = 0;

    const reveal = () => {
      setState("visible");
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        if (el.getBoundingClientRect().top <= window.innerHeight * 0.95) {
          reveal();
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          reveal();
        }
      },
      { threshold: 0.05, rootMargin: "0px 0px -32px 0px" },
    );
    io.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.cancelAnimationFrame(startId);
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={ref} data-scroll-reveal={state === "idle" ? undefined : state}>
      {children}
    </div>
  );
}

export default function ScrollRevealObserver() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observedAll = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS));
    if (observedAll.length === 0) return;

    const pending = new Set<HTMLElement>();
    const vh = window.innerHeight;

    for (const el of observedAll) {
      const rect = el.getBoundingClientRect();
      if (rect.top > vh * 0.94) {
        el.dataset.scrollReveal = "pending";
        pending.add(el);
      } else {
        el.dataset.scrollReveal = "visible";
      }
    }

    if (pending.size === 0) {
      return () => {
        observedAll.forEach((el) => {
          delete el.dataset.scrollReveal;
        });
      };
    }

    let io: IntersectionObserver | null = null;
    let rafId = 0;

    const revealVisibleNow = () => {
      const thresholdY = window.innerHeight * 0.95;
      pending.forEach((el) => {
        if (el.getBoundingClientRect().top <= thresholdY) {
          el.dataset.scrollReveal = "visible";
          pending.delete(el);
          io?.unobserve(el);
        }
      });
      if (pending.size === 0) {
        window.removeEventListener("scroll", onScroll);
      }
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        revealVisibleNow();
      });
    };

    io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const target = entry.target as HTMLElement;
          window.requestAnimationFrame(() => {
            target.dataset.scrollReveal = "visible";
          });
          pending.delete(target);
          io?.unobserve(target);
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -32px 0px" },
    );

    pending.forEach((el) => io?.observe(el));
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
      observedAll.forEach((el) => {
        delete el.dataset.scrollReveal;
      });
    };
  }, []);

  return null;
}
