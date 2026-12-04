"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { stappen } from "@/content/abonnementen";

export function ZoWerktHet() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 75%", "end 60%"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="container-fg py-20 md:py-28">
      <div className="mb-12 md:mb-16">
        <SectionLabel nummer="02">Zo werkt het</SectionLabel>
        <h2 className="mt-5 font-display text-h2">In 4 stappen lid</h2>
      </div>

      <div ref={ref} className="relative pl-12 md:pl-16">
        {/* Lijn */}
        <div className="absolute left-[14px] top-2 h-[calc(100%-1rem)] w-[2px] bg-steel-700 md:left-[18px]" aria-hidden />
        <motion.div
          className="absolute left-[14px] top-2 h-[calc(100%-1rem)] w-[2px] origin-top bg-red md:left-[18px]"
          style={{ scaleY: reduce ? 1 : scaleY }}
          aria-hidden
        />

        <ol className="space-y-10 md:space-y-14">
          {stappen.map((s) => (
            <li key={s.nr} className="relative">
              <span className="absolute -left-12 flex h-8 w-8 items-center justify-center rounded-full border border-red bg-ink font-display text-sm text-white md:-left-16 md:h-10 md:w-10 md:text-base">
                {s.nr}
              </span>
              <h3 className="text-xl uppercase tracking-wide md:text-2xl">{s.titel}</h3>
              <p className="mt-2 max-w-xl text-muted">{s.tekst}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
