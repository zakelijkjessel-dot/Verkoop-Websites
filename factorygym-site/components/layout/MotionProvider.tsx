"use client";

import { MotionConfig } from "motion/react";

// reducedMotion="user": motion respecteert prefers-reduced-motion automatisch —
// transforms/layout-animaties worden uitgeschakeld, opacity blijft (dus inhoud
// komt altijd zichtbaar in beeld, nooit "vast" op onzichtbaar).
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
