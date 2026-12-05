"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Picture } from "@/components/ui/Picture";
import { Lightbox } from "@/components/ui/Lightbox";
import { galerijFotos, galerijFilters, type FotoCategorie } from "@/content/fotos";
import { clsx } from "@/lib/clsx";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Galerij() {
  const [filter, setFilter] = useState<FotoCategorie | "alles">("alles");
  const [lbIndex, setLbIndex] = useState<number | null>(null);

  const alle = useMemo(() => galerijFotos(), []);
  const items = useMemo(
    () => (filter === "alles" ? alle : alle.filter((f) => f.categorie === filter)),
    [filter, alle]
  );

  return (
    <>
      {/* Filters */}
      <div className="mb-8 flex flex-wrap gap-2 md:mb-12">
        {galerijFilters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => {
              setFilter(f.id);
              setLbIndex(null);
            }}
            className={clsx(
              "rounded-sm border px-4 py-2 text-xs font-semibold uppercase tracking-[0.1em] transition-colors",
              filter === f.id
                ? "border-red bg-red text-white"
                : "border-steel-700 text-white/70 hover:border-white/40 hover:text-white"
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Masonry */}
      <AnimatePresence mode="wait">
        <motion.div
          key={filter}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="columns-2 gap-4 md:columns-3 lg:columns-4 [column-fill:_balance]"
        >
          {items.map((f, i) => (
            <motion.button
              key={f.src}
              type="button"
              onClick={() => setLbIndex(i)}
              data-cursor="view"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: EASE, delay: Math.min(i * 0.03, 0.4) }}
              className="group mb-4 block w-full break-inside-avoid overflow-hidden rounded-md border border-steel-700 focus:outline-none focus-visible:border-red"
            >
              <div className="relative">
                <Picture
                  src={f.src}
                  alt={f.alt}
                  width={f.breedte}
                  height={f.hoogte}
                  sizes="(min-width:1024px) 25vw, (min-width:768px) 33vw, 50vw"
                  natural
                  className="w-full"
                  imgClassName="w-full object-cover transition-transform duration-500 ease-power group-hover:scale-105"
                />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-ink/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white">
                    Bekijk
                  </span>
                </span>
              </div>
            </motion.button>
          ))}
        </motion.div>
      </AnimatePresence>

      <Lightbox
        fotos={items}
        index={lbIndex}
        onClose={() => setLbIndex(null)}
        onNavigate={setLbIndex}
      />
    </>
  );
}
