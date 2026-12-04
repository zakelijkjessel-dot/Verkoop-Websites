"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Picture } from "@/components/ui/Picture";
import { galerijFotos } from "@/content/fotos";

export function ImpressieStrip() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Een representatieve selectie
  const fotos = galerijFotos().slice(0, 10);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px) and (hover: hover)", () => {
      const track = trackRef.current;
      const section = sectionRef.current;
      if (!track || !section) return;

      const getDistance = () =>
        Math.max(0, track.scrollWidth - window.innerWidth + 80);

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + getDistance(),
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="overflow-hidden bg-ink py-20 md:py-0 lg:flex lg:h-screen lg:flex-col lg:justify-center">
      <div className="container-fg mb-8 flex items-end justify-between lg:mb-10">
        <div>
          <SectionLabel nummer="05">Impressie</SectionLabel>
          <h2 className="mt-5 font-display text-h2">Ervaar de vloer</h2>
        </div>
        <Link href="/impressie" className="btn btn-secondary hidden shrink-0 sm:inline-flex">
          <span>Bekijk alle foto&apos;s</span>
          <span className="btn-arrow" aria-hidden="true">→</span>
        </Link>
      </div>

      <div className="overflow-x-auto pb-4 [-webkit-overflow-scrolling:touch] lg:overflow-visible lg:pb-0">
        <div
          ref={trackRef}
          className="flex w-max gap-5 px-5 md:px-10"
        >
          {fotos.map((f) => (
            <div
              key={f.src}
              className="w-[280px] shrink-0 overflow-hidden rounded-md border border-steel-700 md:w-[380px]"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <Picture
                  src={f.src}
                  alt={f.alt}
                  width={f.breedte}
                  height={f.hoogte}
                  sizes="380px"
                  className="h-full w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="container-fg mt-8 sm:hidden">
        <Link href="/impressie" className="btn btn-secondary w-full">
          <span>Bekijk alle foto&apos;s</span>
          <span className="btn-arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
