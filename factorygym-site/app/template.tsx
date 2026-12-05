"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

// Module-scope: onderscheid eerste laadbeurt van latere navigaties.
let firstMount = true;

const EASE = [0.16, 1, 0.3, 1] as const;

export default function Template({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const [isNavigation] = useState(() => {
    const nav = !firstMount;
    firstMount = false;
    return nav;
  });

  return (
    <>
      {children}
      {isNavigation && !reduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[120] origin-left bg-red"
          style={{ rotate: "-4deg", scaleY: 1.3 }}
          initial={{ scaleX: 1 }}
          animate={{ scaleX: 0 }}
          transition={{ duration: 0.5, ease: EASE }}
        />
      )}
    </>
  );
}
