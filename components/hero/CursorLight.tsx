"use client";

import { useEffect, useRef } from "react";

export type PointerState = { x: number; y: number; inside: boolean };

/** Soft gold glow that trails the mouse inside the hero (transform-only movement). */
export default function CursorLight({
  running,
  pointer,
}: {
  running: boolean;
  pointer: React.RefObject<PointerState>;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !running) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let raf = 0;
    let x = pointer.current.x;
    let y = pointer.current.y;
    let on = false;
    let primed = false;

    const tick = () => {
      const p = pointer.current;
      if (p.inside) {
        if (!primed) {
          x = p.x;
          y = p.y;
          primed = true;
        }
        x += (p.x - x) * 0.12;
        y += (p.y - y) * 0.12;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      }
      if (p.inside !== on) {
        on = p.inside;
        el.dataset.on = String(on);
        if (!on) primed = false;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      el.dataset.on = "false";
    };
  }, [running, pointer]);

  return (
    <div className="cursor-light-wrap" aria-hidden="true">
      <div className="cursor-light" ref={ref} />
    </div>
  );
}
