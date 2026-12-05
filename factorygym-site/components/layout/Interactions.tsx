"use client";

import { useEffect, useRef, useState } from "react";

// Custom cursor (subtiel) + magnetische knoppen. Alleen desktop met echte hover
// en niet bij prefers-reduced-motion. Op mobiel/touch: niets.
export function Interactions() {
  const [enabled, setEnabled] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!hover || reduce) return;
    setEnabled(true);

    const dot = dotRef.current!;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let cx = x;
    let cy = y;
    let raf = 0;

    const render = () => {
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      dot.style.transform = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      raf = requestAnimationFrame(render);
    };
    raf = requestAnimationFrame(render);

    // Magnetisch: knop het dichtst bij de cursor binnen een straal
    let active: HTMLElement | null = null;
    const resetActive = () => {
      if (active) {
        active.style.transform = "";
        active = null;
      }
    };

    const onMove = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;

      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const interactive = el?.closest("a, button");
      const viewTarget = el?.closest('[data-cursor="view"]');

      // cursor-status
      dot.dataset.state = viewTarget ? "view" : interactive ? "link" : "default";

      // magnetisch effect
      const btn = el?.closest<HTMLElement>(".btn");
      if (btn) {
        if (active && active !== btn) resetActive();
        active = btn;
        const r = btn.getBoundingClientRect();
        const mx = e.clientX - (r.left + r.width / 2);
        const my = e.clientY - (r.top + r.height / 2);
        btn.style.transform = `translate(${mx * 0.18}px, ${my * 0.3}px)`;
      } else if (active) {
        resetActive();
      }
    };

    const onLeave = () => {
      dot.style.opacity = "0";
    };
    const onEnter = () => {
      dot.style.opacity = "1";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseenter", onEnter);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseenter", onEnter);
      resetActive();
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      ref={dotRef}
      aria-hidden="true"
      data-state="default"
      className="cursor-dot pointer-events-none fixed left-0 top-0 z-[150] hidden lg:flex"
    >
      <span ref={labelRef} className="cursor-label">
        Bekijk
      </span>
    </div>
  );
}
