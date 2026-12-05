import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Spotlight } from "@/components/sections/Spotlight";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/Reveal";
import { Picture } from "@/components/ui/Picture";
import { site } from "@/content/site";
import { poseerBlokken } from "@/content/faciliteiten";
import { fotosInCategorie, fotoById } from "@/content/fotos";

export const metadata: Metadata = {
  title: "Poseerruimte",
  description:
    "De enige poseerruimte in de Benelux, in Waalwijk. Poseer op eigen muziek met professionele verlichting en spiegels. Reserveren vanaf € 9,99.",
};

export default function PoseerruimtePage() {
  const heroFoto = fotoById("poseerruimte-01") || fotosInCategorie("poseerruimte")[0];
  const spotFoto = fotoById("poseerruimte-05") || fotosInCategorie("poseerruimte")[4];
  const galerij = fotosInCategorie("poseerruimte");

  return (
    <main>
      <PageHero
        eyebrow="Poseerruimte"
        pad="/poseerruimte/"
        titel="Poseerruimte"
        subtitel="De enige in de Benelux — in het hart van Waalwijk. Waar creatieve fotografie tot leven komt."
        foto={heroFoto}
      />

      <Spotlight foto={spotFoto} />

      {/* 4 blokken */}
      <section className="container-fg py-16 md:py-24">
        <RevealStagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {poseerBlokken.map((b, i) => (
            <RevealItem key={b.id} className="h-full">
              <div className="flex h-full flex-col rounded-md border border-steel-700 bg-steel-900 p-6 transition-colors duration-300 hover:border-red">
                <span className="font-display text-3xl text-red">0{i + 1}</span>
                <h3 className="mt-3 text-lg uppercase tracking-wide">{b.titel}</h3>
                <p className="mt-2 text-sm text-muted">{b.tekst}</p>
              </div>
            </RevealItem>
          ))}
        </RevealStagger>
      </section>

      {/* Prijsblok */}
      <section className="container-fg pb-16 md:pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-lg border border-red bg-steel-900 p-8 text-center md:p-14">
            <div className="pointer-events-none absolute inset-0 bg-diagonal-red opacity-20" aria-hidden />
            <div className="relative">
              <SectionLabel className="justify-center">Reserveren</SectionLabel>
              <h2 className="mt-4 font-display text-4xl md:text-6xl">
                Poseerruimte <span className="text-red">€ 9,99</span>
              </h2>
              <p className="mx-auto mt-4 max-w-md text-muted">
                Zelfde prijs als een dagkaart — inclusief toegang tot de rest van de
                gym. Na het poseren mag je in dezelfde sessie doortrainen.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a href={site.links.sportivity} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  <span>Boek nu</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </a>
                <a href="/contact" className="btn btn-secondary">
                  <span>Neem contact op</span>
                  <span className="btn-arrow" aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Galerij */}
      <section className="container-fg pb-24">
        <div className="mb-8">
          <SectionLabel nummer="03">Impressie</SectionLabel>
          <h2 className="mt-5 font-display text-h2">De ruimte</h2>
        </div>
        <RevealStagger className="grid grid-cols-2 gap-4 md:grid-cols-3">
          {galerij.map((f) => (
            <RevealItem key={f.src} className="overflow-hidden rounded-md border border-steel-700">
              <Picture
                src={f.src}
                alt={f.alt}
                width={f.breedte}
                height={f.hoogte}
                sizes="(min-width:768px) 33vw, 50vw"
                className="aspect-[4/3] w-full"
                imgClassName="h-full w-full object-cover"
              />
            </RevealItem>
          ))}
        </RevealStagger>
      </section>
    </main>
  );
}
