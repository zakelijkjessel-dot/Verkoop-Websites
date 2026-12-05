import { PageHero } from "./PageHero";
import type { Artikel } from "@/content/privacy";

export function LegalDoc({
  eyebrow,
  titel,
  intro,
  pad,
  artikelen,
}: {
  eyebrow: string;
  titel: string;
  intro?: string;
  pad?: string;
  artikelen: Artikel[];
}) {
  return (
    <main>
      <PageHero eyebrow={eyebrow} titel={titel} subtitel={intro} pad={pad} />

      <div className="container-fg py-14 md:py-20">
        <div className="mx-auto max-w-prose">
          {/* Inhoudsopgave */}
          <nav aria-label="Inhoudsopgave" className="mb-12 rounded-md border border-steel-800 bg-steel-900/50 p-6">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.12em] text-white/70">
              Inhoud
            </h2>
            <ol className="space-y-2">
              {artikelen.map((a) => (
                <li key={a.id}>
                  <a
                    href={`#${a.id}`}
                    className="text-sm text-white/70 transition-colors hover:text-red"
                  >
                    {a.titel}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          {/* Artikelen */}
          <div className="space-y-12">
            {artikelen.map((a) => (
              <section key={a.id} id={a.id} className="scroll-mt-28">
                <h2 className="font-display text-2xl uppercase text-white md:text-3xl">
                  {a.titel}
                </h2>
                <div className="mt-4 space-y-4">
                  {a.blokken.map((b, i) =>
                    b.type === "p" ? (
                      <p key={i} className="text-muted">
                        {b.text}
                      </p>
                    ) : (
                      <ul key={i} className="space-y-2">
                        {b.items.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-muted">
                            <span className="mt-2 block h-1.5 w-1.5 shrink-0 bg-red" aria-hidden />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    )
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
