"use client";

import { useEffect, useRef } from "react";
import type { PointerState } from "./CursorLight";

const DESKTOP_COUNT = 50;
const MOBILE_COUNT = 25;
const REPEL_RADIUS = 110;

type P = { x: number; y: number; vx: number; vy: number; r: number; a: number; ph: number; sp: number };

function makeSprite() {
  const s = document.createElement("canvas");
  s.width = s.height = 32;
  const g = s.getContext("2d")!;
  const grd = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grd.addColorStop(0, "rgba(255, 236, 190, 1)");
  grd.addColorStop(0.25, "rgba(232, 186, 98, 0.9)");
  grd.addColorStop(0.6, "rgba(217, 164, 65, 0.25)");
  grd.addColorStop(1, "rgba(217, 164, 65, 0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 32, 32);
  return s;
}

/** Tiny gold particles drifting upward; pushed away from the cursor. */
export default function GoldDust({
  running,
  pointer,
}: {
  running: boolean;
  pointer: React.RefObject<PointerState>;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const state = useRef<{ ps: P[]; w: number; h: number; dpr: number; sprite: HTMLCanvasElement | null }>({
    ps: [],
    w: 0,
    h: 0,
    dpr: 1,
    sprite: null,
  });

  // Size + particles.
  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const st = state.current;
    st.sprite = makeSprite();
    const spawn = (w: number, h: number, anywhere: boolean): P => ({
      x: Math.random() * w,
      y: anywhere ? Math.random() * h : h + 10,
      vx: 0,
      vy: -(8 + Math.random() * 16),
      r: 0.6 + Math.random() * 1.5,
      a: 0.25 + Math.random() * 0.5,
      ph: Math.random() * Math.PI * 2,
      sp: 0.4 + Math.random() * 0.9,
    });
    const resize = () => {
      const rect = c.getBoundingClientRect();
      st.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      st.w = rect.width;
      st.h = rect.height;
      c.width = Math.round(rect.width * st.dpr);
      c.height = Math.round(rect.height * st.dpr);
      const count = rect.width < 768 ? MOBILE_COUNT : DESKTOP_COUNT;
      if (st.ps.length !== count) st.ps = Array.from({ length: count }, () => spawn(st.w, st.h, true));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(c);
    return () => ro.disconnect();
  }, []);

  // Animation loop, only while visible.
  useEffect(() => {
    const c = ref.current;
    if (!c || !running) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const st = state.current;
    let raf = 0;
    let last = performance.now();

    const frame = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const { w, h, dpr, sprite } = st;
      const p = pointer.current;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const t = now / 1000;
      for (const q of st.ps) {
        if (p.inside) {
          const dx = q.x - p.x;
          const dy = q.y - p.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < REPEL_RADIUS * REPEL_RADIUS && d2 > 0.01) {
            const d = Math.sqrt(d2);
            const f = (1 - d / REPEL_RADIUS) * 260 * dt;
            q.vx += (dx / d) * f;
            q.vy += (dy / d) * f * 0.6;
          }
        }
        q.vx *= 0.94;
        const drift = Math.sin(t * q.sp + q.ph) * 6;
        q.x += (q.vx + drift) * dt;
        q.y += q.vy * dt;
        q.vy += (-(8 + q.sp * 10) - q.vy) * 0.02;
        if (q.y < -12 || q.x < -20 || q.x > w + 20) {
          q.x = Math.random() * w;
          q.y = h + 10;
          q.vx = 0;
        }
        const tw = 0.6 + 0.4 * Math.sin(t * 2 * q.sp + q.ph);
        ctx.globalAlpha = q.a * tw;
        const s = q.r * 6;
        if (sprite) ctx.drawImage(sprite, q.x - s / 2, q.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [running, pointer]);

  return <canvas ref={ref} className="dust" aria-hidden="true" />;
}
