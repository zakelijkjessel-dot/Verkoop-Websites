"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { heroFotos } from "@/content/fotos";
import { Picture } from "@/components/ui/Picture";

const EASE = [0.16, 1, 0.3, 1] as const;
const WOORDEN = ["Bigger.", "Faster.", "Stronger."];

export function Hero() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const slides = heroFotos.length ? heroFotos : [];

  useEffect(() => {
    if (reduce || slides.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [reduce, slides.length]);

  return (
    <section className="relative flex h-[100svh] min-h-[620px] items-center overflow-hidden">
      {/* Slideshow */}
      <div className="absolute inset-0 z-0 bg-ink">
        {slides.map((f, i) => (
          <div
            key={f.src}
            className={`absolute inset-0 transition-opacity duration-[1500ms] ease-in-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className={i === index && !reduce ? "h-full w-full animate-kenburns" : "h-full w-full"}>
              <Picture
                src={f.src}
                alt={f.alt}
                width={f.breedte}
                height={f.hoogte}
                priority={i === 0}
                sizes="100vw"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </div>
          </div>
        ))}
        {/* Donkere gradient over de foto */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/55" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/20 to-transparent" />
      </div>

      <div className="container-fg relative z-10 w-full pt-24">
        <motion.p
          className="section-label"
          initial={reduce ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
        >
          24/7 open · Toegang met de Factory Gym App
        </motion.p>

        <h1 className="relative mt-5 font-display text-h1 leading-[0.9]">
          <span className="sr-only">{site.slogans.hoofd}</span>
          <span aria-hidden="true" className="flex flex-col">
            {WOORDEN.map((w, i) => (
              <span key={w} className="reveal-mask">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.12 }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </span>
          {/* Rode diagonale streep die erdoorheen schiet */}
          {!reduce && (
            <motion.span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-1/2 h-[6px] w-[115%] origin-left -translate-y-1/2 bg-red"
              style={{ rotate: "-8deg" }}
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
            />
          )}
        </h1>

        <motion.p
          className="mt-6 max-w-xl text-lg text-muted-strong"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 0.9 }}
        >
          {site.slogans.beweging} — {site.slogans.start}.
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE, delay: 1.05 }}
        >
          <a href={site.links.sportivity} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <span>Probeer een dagkaart · € 9,99</span>
            <span className="btn-arrow" aria-hidden="true">→</span>
          </a>
          <a href="/abonnementen" className="btn btn-secondary">
            <span>Bekijk abonnementen</span>
            <span className="btn-arrow" aria-hidden="true">→</span>
          </a>
        </motion.div>
      </div>

      {/* Scroll-indicator */}
      <div className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/65 md:flex">
        <span className="text-[0.6rem] font-semibold uppercase tracking-[0.2em]">Scroll</span>
        <span className="h-10 w-px bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
}
