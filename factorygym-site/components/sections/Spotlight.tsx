"use client";

import { useEffect, useRef } from "react";
import { Picture } from "@/components/ui/Picture";
import type { Foto } from "@/content/fotos";

export function Spotlight({ foto }: { foto?: Foto }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const hover = window.matchMedia("(hover: hover)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const set = (x: number, y: number) => {
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };

    // start in het midden
    const r0 = el.getBoundingClientRect();
    set(r0.width / 2, r0.height / 2);

    if (hover) {
      const onMove = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        set(e.clientX - r.left, e.clientY - r.top);
      };
      el.addEventListener("mousemove", onMove);
      return () => el.removeEventListener("mousemove", onMove);
    }

    if (reduce) return;

    // Mobiel: langzaam bewegende spotlight
    let raf = 0;
    const start = performance.now();
    const loop = (now: number) => {
      const r = el.getBoundingClientRect();
      const t = (now - start) / 4000;
      const x = r.width * (0.5 + 0.32 * Math.cos(t));
      const y = r.height * (0.5 + 0.28 * Math.sin(t * 1.3));
      set(x, y);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (!foto) return null;

  return (
    <section className="container-fg py-10 md:py-16">
      <div
        ref={ref}
        className="group relative aspect-[16/10] overflow-hidden rounded-lg border border-steel-700 md:aspect-[21/9]"
        style={{ ["--mx" as string]: "50%", ["--my" as string]: "50%" }}
      >
        <Picture
          src={foto.src}
          alt={foto.alt}
          width={foto.breedte}
          height={foto.hoogte}
          sizes="100vw"
          grade={false}
          className="absolute inset-0 h-full w-full"
          imgClassName="h-full w-full object-cover"
        />
        {/* Duisternis met spotlight-gat dat de muis volgt */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle 240px at var(--mx) var(--my), rgba(11,11,12,0) 0%, rgba(11,11,12,0.45) 45%, rgba(11,11,12,0.93) 78%)",
            transition: "background 0.1s linear",
          }}
        />
        {/* Tekst */}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
          <p className="section-label justify-center">Poseerverlichting</p>
          <h2 className="mt-4 font-display text-4xl uppercase md:text-6xl">
            Zet jezelf in de spotlight
          </h2>
          <p className="mt-3 max-w-md text-sm text-white/70">
            Speciale verlichting en spiegels vanuit alle hoeken — beweeg en
            ontdek je beste kant.
          </p>
        </div>
      </div>
    </section>
  );
}
