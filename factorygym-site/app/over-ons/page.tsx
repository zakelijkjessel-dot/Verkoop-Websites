import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { FeatureCards } from "@/components/sections/FeatureCards";
import { DagkaartCTA } from "@/components/sections/DagkaartCTA";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { Counter } from "@/components/ui/Counter";
import { Picture } from "@/components/ui/Picture";
import { programma } from "@/content/faciliteiten";
import { fotoById, eersteInCategorie } from "@/content/fotos";

export const metadata: Metadata = {
  title: "Over ons",
  description:
    "Factory Gym bestaat sinds 2015 in het centrum van Waalwijk: 1500 m², 300+ toestellen en 700+ leden. Een gymcultuur waarin iedereen zich welkom voelt.",
};

export default function OverOnsPage() {
  const heroFoto = eersteInCategorie("vloer");
  const wieFoto = fotoById("overons-01") || fotoById("machines-19");
  const changeFoto1 = fotoById("vrije-gewichten-05") || eersteInCategorie("vrije-gewichten");
  const changeFoto2 = fotoById("machines-19") || eersteInCategorie("machines");

  return (
    <main>
      <PageHero
        eyebrow="Since 2015"
        pad="/over-ons/"
        titel="Over ons"
        subtitel="Elke training is een nieuwe kans om jezelf te ontdekken en te groeien — ongeacht je startpunt."
        foto={heroFoto}
      />

      {/* Wie zijn wij */}
      <section className="container-fg py-20 md:py-28">
        <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
          <div>
            <Reveal>
              <SectionLabel nummer="01">Wie zijn wij</SectionLabel>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-h2">Meer dan een sportschool</h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-muted">
                Sport en fitness gaan verder dan oefeningen; het is een levensstijl
                die draait om persoonlijke groei, verbinding en plezier. In het hart
                van Waalwijk bieden we moderne faciliteiten én een motiverende
                omgeving waar je je doelen haalt en nieuwe mensen leert kennen.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-4 text-muted">
                Of je nu een ervaren atleet bent of net begint: onze diverse
                programma&apos;s en persoonlijke begeleiding passen zich aan jou aan.
                Samen bouwen we aan een inclusieve ruimte waar iedereen zich welkom
                voelt.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <blockquote className="mt-8 border-l-2 border-red pl-5 font-display text-xl uppercase leading-tight text-white">
                &ldquo;Een gymcultuur waarin iedereen zich welkom voelt, ongeacht
                niveau of achtergrond.&rdquo;
              </blockquote>
            </Reveal>
          </div>

          {wieFoto && (
            <Reveal delay={0.1} className="order-first md:order-last">
              <div className="overflow-hidden rounded-md border border-steel-700">
                <Picture
                  src={wieFoto.src}
                  alt={wieFoto.alt}
                  width={wieFoto.breedte}
                  height={wieFoto.hoogte}
                  sizes="(min-width:768px) 45vw, 100vw"
                  className="aspect-[4/3] w-full"
                  imgClassName="h-full w-full object-cover"
                />
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* Faciliteiten — cijfers */}
      <section className="border-y border-steel-800 bg-steel-900/40">
        <div className="container-fg grid grid-cols-2 gap-8 py-14 text-center md:py-16">
          <div>
            <div className="font-display text-5xl text-red md:text-7xl">
              <Counter to={300} suffix="+" />
            </div>
            <div className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/65">
              Toestellen
            </div>
          </div>
          <div className="border-l border-steel-800">
            <div className="font-display text-5xl text-white md:text-7xl">
              <Counter to={700} suffix="+" />
            </div>
            <div className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/65">
              Leden
            </div>
          </div>
        </div>
      </section>

      {/* Fitness Programma */}
      <section className="container-fg py-20 md:py-28">
        <div className="mb-10 md:mb-14">
          <Reveal>
            <SectionLabel nummer="02">Fitness Programma</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-h2">Voor elk doel</h2>
          </Reveal>
        </div>
        <FeatureCards kaarten={programma} columns={4} />
      </section>

      {/* Make a Change */}
      <section className="bg-concrete text-ink">
        <div className="container-fg py-20 md:py-28">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <div className="grid grid-cols-2 gap-4">
              {changeFoto1 && (
                <Reveal className="overflow-hidden rounded-md">
                  <Picture
                    src={changeFoto1.src}
                    alt={changeFoto1.alt}
                    width={changeFoto1.breedte}
                    height={changeFoto1.hoogte}
                    sizes="30vw"
                    className="aspect-[3/4] w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                </Reveal>
              )}
              {changeFoto2 && (
                <Reveal delay={0.1} className="mt-8 overflow-hidden rounded-md">
                  <Picture
                    src={changeFoto2.src}
                    alt={changeFoto2.alt}
                    width={changeFoto2.breedte}
                    height={changeFoto2.hoogte}
                    sizes="30vw"
                    className="aspect-[3/4] w-full"
                    imgClassName="h-full w-full object-cover"
                  />
                </Reveal>
              )}
            </div>
            <div>
              <Reveal>
                <SectionLabel nummer="03" onLight>
                  Make a Change
                </SectionLabel>
              </Reveal>
              <Reveal delay={0.05}>
                <h2 className="mt-5 font-display text-h2 text-ink">
                  Echte mensen.<br />Echte resultaten.
                </h2>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-lg leading-relaxed text-ink/75">
                  Onze sportschool is meer dan een plek om te trainen — het is een
                  bruisende gemeenschap die elkaar inspireert en ondersteunt. Met
                  groepslessen, workshops en evenementen dagen we je uit om nieuwe
                  vaardigheden te ontwikkelen.
                </p>
              </Reveal>
              <Reveal delay={0.15}>
                <p className="mt-4 text-lg leading-relaxed text-ink/75">
                  Of je nu komt voor de adrenaline van een intense workout of de
                  gezelligheid van samen trainen: hier vind je altijd de juiste vibe.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <DagkaartCTA />
    </main>
  );
}
