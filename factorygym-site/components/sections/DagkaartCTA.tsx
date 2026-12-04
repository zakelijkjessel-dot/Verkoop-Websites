import { site } from "@/content/site";
import { Reveal } from "@/components/ui/Reveal";

// Grote rode eind-CTA met diagonale strepen.
export function DagkaartCTA() {
  return (
    <section className="container-fg py-16 md:py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-lg bg-red px-6 py-16 text-center md:px-12 md:py-24">
          <div className="pointer-events-none absolute inset-0 bg-diagonal-red opacity-60" aria-hidden />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
              Probeer het eens zelf
            </p>
            <h2 className="mt-4 font-display text-5xl leading-none text-white md:text-8xl">
              Dagkaart <span className="whitespace-nowrap">€ 9,99</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-white/85">
              Eén dag onbeperkt trainen in de hele gym. Geen gedoe, gewoon ervaren.
            </p>
            <div className="mt-8 flex justify-center">
              <a
                href={site.links.sportivity}
                target="_blank"
                rel="noopener noreferrer"
                className="btn bg-ink text-white hover:bg-steel-800"
              >
                <span>Probeer</span>
                <span className="btn-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
