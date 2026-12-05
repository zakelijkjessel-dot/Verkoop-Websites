"use client";

import { useCallback, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { Foto } from "@/content/fotos";

export function Lightbox({
  fotos,
  index,
  onClose,
  onNavigate,
}: {
  fotos: Foto[];
  index: number | null;
  onClose: () => void;
  onNavigate: (i: number) => void;
}) {
  const touchX = useRef<number | null>(null);
  const open = index !== null;

  const next = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % fotos.length);
  }, [index, fotos.length, onNavigate]);

  const prev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + fotos.length) % fotos.length);
  }, [index, fotos.length, onNavigate]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose, next, prev]);

  const foto = index !== null ? fotos[index] : null;

  return (
    <AnimatePresence>
      {open && foto && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col bg-ink/95 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Foto bekijken"
        >
          {/* Bovenbalk */}
          <div className="flex items-center justify-between p-4 md:p-6">
            <span className="text-sm font-semibold tracking-[0.1em] text-white/70">
              {index! + 1} / {fotos.length}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Sluiten"
              className="flex h-11 w-11 items-center justify-center text-white/80 transition-colors hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {/* Afbeelding */}
          <div
            className="relative flex flex-1 items-center justify-center px-4 pb-6 md:px-16"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
            onTouchEnd={(e) => {
              if (touchX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchX.current;
              if (dx > 50) prev();
              else if (dx < -50) next();
              touchX.current = null;
            }}
          >
            {/* Vorige */}
            <button
              type="button"
              onClick={prev}
              aria-label="Vorige foto"
              className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-ink/50 text-white transition-colors hover:border-red hover:bg-ink md:left-4"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
            </button>

            <motion.div
              key={foto.src}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="max-h-full max-w-5xl"
            >
              <picture>
                <source type="image/avif" srcSet={`${foto.src}-1280.avif, ${foto.src}-1920.avif 1.5x`} />
                <source type="image/webp" srcSet={`${foto.src}-1280.webp, ${foto.src}-1920.webp 1.5x`} />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`${foto.src}-1280.webp`}
                  alt={foto.alt}
                  className="mx-auto max-h-[78vh] w-auto rounded-sm object-contain"
                />
              </picture>
              <p className="mt-3 text-center text-sm text-white/60">{foto.alt}</p>
            </motion.div>

            {/* Volgende */}
            <button
              type="button"
              onClick={next}
              aria-label="Volgende foto"
              className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-ink/50 text-white transition-colors hover:border-red hover:bg-ink md:right-4"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6" /></svg>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
