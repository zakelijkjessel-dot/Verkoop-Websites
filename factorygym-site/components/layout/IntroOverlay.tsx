"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "@/components/ui/Logo";

const EASE = [0.16, 1, 0.3, 1] as const;

export function IntroOverlay() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("fg_intro") === "1";
    } catch {
      seen = false;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) return;

    try {
      sessionStorage.setItem("fg_intro", "1");
    } catch {
      /* negeer */
    }
    setShow(true);
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => {
      setShow(false);
      document.body.style.overflow = "";
    }, 1200);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[300] flex items-center justify-center overflow-hidden bg-ink"
          initial={{ opacity: 1 }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {/* Rode diagonale streep die over het scherm schiet */}
          <motion.span
            aria-hidden="true"
            className="absolute left-0 top-1/2 h-[10px] w-[140%] origin-left -translate-y-1/2 bg-red"
            style={{ rotate: "-10deg" }}
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: [0, 1, 1] }}
            transition={{ duration: 0.55, ease: EASE }}
          />
          {/* Logo schaalt in */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
          >
            <Logo className="h-10 md:h-14" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
