import Link from "next/link";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PriceCard } from "@/components/ui/PriceCard";
import { RevealStagger, RevealItem, Reveal } from "@/components/ui/Reveal";
import { abonnementen, abonnementenVanaf } from "@/content/abonnementen";

export function AbonnementenPreview() {
  return (
    <section className="bg-concrete text-ink">
      <div className="container-fg py-20 md:py-28">
        <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <SectionLabel nummer="04" className="text-ink/60">
                Abonnementen
              </SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-4xl text-ink md:text-6xl">
                Al vanaf{" "}
                <span className="text-red">{abonnementenVanaf}</span> p/m
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <Link
              href="/abonnementen"
              className="btn btn-secondary btn-on-light self-start"
            >
              <span>Alle abonnementen</span>
              <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>

        <RevealStagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {abonnementen.map((abo) => (
            <RevealItem key={abo.id} className="h-full">
              <PriceCard abo={abo} onLight />
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
