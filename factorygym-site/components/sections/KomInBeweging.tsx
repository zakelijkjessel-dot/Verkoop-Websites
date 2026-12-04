import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/content/site";

export function KomInBeweging() {
  return (
    <section className="bg-concrete text-ink">
      <div className="container-fg grid items-center gap-10 py-20 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:py-28">
        <div>
          <Reveal>
            <SectionLabel nummer="02" className="text-ink/60">
              Welkom
            </SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-h2 text-ink">Kom in beweging.</h2>
          </Reveal>
        </div>
        <div>
          <Reveal delay={0.1}>
            <p className="text-lg leading-relaxed text-ink/75">
              Bij Factory Gym vind je een geweldige omgeving voor iedereen die wil
              beginnen met sporten. Onze ruime sportschool van{" "}
              <span className="font-semibold text-ink">1500 m²</span> in het
              centrum van Waalwijk ademt professionaliteit, plezier en een sociale
              sfeer.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 text-lg leading-relaxed text-ink/75">
              Geen lange wachttijden bij de toestellen — hier train je rustig en op
              je eigen tempo. En we zijn het hele jaar door open, zodat je op elk
              moment aan je doelen kunt werken.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8">
              <Button href={site.links.sportivity}>Word lid</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
