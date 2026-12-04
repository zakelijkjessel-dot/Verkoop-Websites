import { site } from "@/content/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { Parallax } from "@/components/ui/Parallax";
import { Reveal } from "@/components/ui/Reveal";
import { eersteInCategorie } from "@/content/fotos";

export function ProbeerZelf() {
  const foto = eersteInCategorie("machines");
  return (
    <section className="container-fg py-20 md:py-32">
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <Reveal>
            <SectionLabel nummer="01">Dagkaart</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-h2">Probeer het eens zelf.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-muted">
              Ervaar Factory Gym met onze dagkaart voor maar{" "}
              <span className="font-semibold text-white">€ 9,99</span>. Of je nu
              een fitnessliefhebber bent of net begint: onze faciliteiten en
              enthousiaste trainers staan voor je klaar. Stap binnen en ontdek
              uitdagende programma&apos;s in een inspirerende sfeer.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8">
              <Button href={site.links.sportivity}>Probeer een dagkaart</Button>
            </div>
          </Reveal>
        </div>

        {foto && (
          <div className="relative">
            <Parallax amount={40} className="aspect-[4/5] overflow-hidden rounded-md border border-steel-700">
              <Picture
                src={foto.src}
                alt={foto.alt}
                width={foto.breedte}
                height={foto.hoogte}
                sizes="(min-width:768px) 45vw, 100vw"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover"
              />
            </Parallax>
            <div className="absolute -bottom-4 -left-4 hidden h-24 w-24 border-l-2 border-b-2 border-red md:block" aria-hidden />
          </div>
        )}
      </div>
    </section>
  );
}
