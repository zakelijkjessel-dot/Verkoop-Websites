"use client";

import { useState } from "react";

// Onderscheid eerste laadbeurt van latere navigaties.
let firstMount = true;

// Paginaovergang = korte rode diagonale wipe via pure CSS (loopt altijd af,
// en is volledig uit bij prefers-reduced-motion — kan dus nooit blijven hangen).
export default function Template({ children }: { children: React.ReactNode }) {
  const [isNavigation] = useState(() => {
    const nav = !firstMount;
    firstMount = false;
    return nav;
  });

  return (
    <>
      {children}
      {isNavigation && <div className="page-wipe" aria-hidden="true" />}
    </>
  );
}
