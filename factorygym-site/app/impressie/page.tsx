import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Galerij } from "@/components/sections/Galerij";

export const metadata: Metadata = {
  title: "Impressie",
  description:
    "Bekijk de impressie van Factory Gym Waalwijk: de trainingsvloer, machines, vrije gewichten, cardio en de poseerruimte. 1500 m², 300+ toestellen.",
};

const feiten = [
  "300+ toestellen",
  "24/7 open",
  "1500 m²",
  "Personal training",
  "Poseerruimte",
];

export default function ImpressiePage() {
  return (
    <main>
      <PageHero
        eyebrow="Impressie"
        pad="/impressie/"
        titel="Ervaar de vloer"
        subtitel="Een kijkje op 1500 m² Factory Gym — van de trainingsvloer tot de poseerruimte."
      />

      {/* Feiten */}
      <section className="border-y border-steel-800 bg-steel-900/40">
        <div className="container-fg flex flex-wrap items-center justify-center gap-x-8 gap-y-3 py-5 text-center">
          {feiten.map((f) => (
            <span
              key={f}
              className="text-xs font-semibold uppercase tracking-[0.12em] text-white/70"
            >
              {f}
            </span>
          ))}
        </div>
      </section>

      <section className="container-fg py-14 md:py-20">
        <Galerij />
      </section>
    </main>
  );
}
