import { SectionLabel } from "@/components/ui/SectionLabel";
import { RevealStagger, RevealItem, Reveal } from "@/components/ui/Reveal";
import { reviews } from "@/content/reviews";
import { site } from "@/content/site";

// Verborgen tot er ECHTE reviews zijn: rendert niets zolang de lijst leeg is.
// Plaats <Reviews /> op een pagina zodra content/reviews.ts gevuld is.
export function Reviews({ nummer }: { nummer?: string }) {
  if (reviews.length === 0) return null;

  return (
    <section className="container-fg py-20 md:py-28">
      <div className="mb-10 md:mb-14">
        <Reveal>
          <SectionLabel nummer={nummer}>Reviews</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 font-display text-h2">Wat leden zeggen</h2>
        </Reveal>
      </div>

      <RevealStagger className="grid gap-5 md:grid-cols-3">
        {reviews.map((r, i) => (
          <RevealItem key={i} className="h-full">
            <figure className="flex h-full flex-col rounded-md border border-steel-700 bg-steel-900 p-6">
              {r.sterren && (
                <div className="mb-3 text-red" aria-label={`${r.sterren} van 5 sterren`}>
                  {"★".repeat(r.sterren)}
                  <span className="text-white/20">{"★".repeat(5 - r.sterren)}</span>
                </div>
              )}
              <blockquote className="flex-1 text-muted">&ldquo;{r.tekst}&rdquo;</blockquote>
              <figcaption className="mt-5 text-sm font-semibold text-white">
                {r.naam}
                {r.bron && <span className="ml-2 font-normal text-white/50">· {r.bron}</span>}
              </figcaption>
            </figure>
          </RevealItem>
        ))}
      </RevealStagger>

      <div className="mt-8">
        <a
          href={site.links.googleReviews}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-secondary"
        >
          <span>Bekijk reviews op Google</span>
          <span className="btn-arrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
