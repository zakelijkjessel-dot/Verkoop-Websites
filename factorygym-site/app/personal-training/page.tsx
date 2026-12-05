import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { TrainerCard } from "@/components/sections/TrainerCard";
import { DagkaartCTA } from "@/components/sections/DagkaartCTA";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { trainers } from "@/content/trainers";
import { fotoById, eersteInCategorie } from "@/content/fotos";

export const metadata: Metadata = {
  title: "Personal training",
  description:
    "Persoonlijke training op maat bij Factory Gym Waalwijk. Onze trainers Linda Sengers, Pawel Jedras en Kim Daane begeleiden je bij afvallen, kracht en conditie.",
};

export default function PersonalTrainingPage() {
  const heroFoto = fotoById("pt-02") || eersteInCategorie("mensen");

  return (
    <main>
      <PageHero
        eyebrow="Personal training"
        pad="/personal-training/"
        titel="Personal Training"
        subtitel="Begeleiding op maat voor afvallen, sterker worden of een betere gezondheid — voor beginners én gevorderden."
        foto={heroFoto}
      />

      {/* Coaching tekst */}
      <section className="container-fg py-20 md:py-28">
        <div className="grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <Reveal>
            <SectionLabel nummer="01">Coaching</SectionLabel>
            <h2 className="mt-5 font-display text-h2">Samen sneller resultaat</h2>
          </Reveal>
          <div>
            <Reveal delay={0.05}>
              <p className="text-muted">
                Onze ervaren trainers staan voor je klaar op jouw unieke reis. Met
                een focus op motivatie, techniek en resultaatgerichte
                programma&apos;s verleggen we je grenzen én vergroten we je
                zelfvertrouwen en plezier in beweging.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-4 text-muted">
                Ze nemen de tijd om jouw doelen te begrijpen en ontwikkelen een
                programma op maat — of je nu net begint, je techniek wilt verfijnen
                of specifieke prestaties wilt verbeteren.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Trainers */}
      <section className="container-fg pb-20 md:pb-28">
        <div className="mb-10 md:mb-14">
          <Reveal>
            <SectionLabel nummer="02">Onze trainers</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-h2">Jouw begeleiders</h2>
          </Reveal>
        </div>
        <RevealStagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {trainers.map((t) => (
            <RevealItem key={t.slug} className="h-full">
              <TrainerCard trainer={t} />
            </RevealItem>
          ))}
        </RevealStagger>

        <div className="mt-12 flex justify-center">
          <Button href="/contact" variant="secondary">
            Neem contact op
          </Button>
        </div>
      </section>

      <DagkaartCTA />
    </main>
  );
}
