import Link from "next/link";
import type { Kaart } from "@/content/faciliteiten";
import { Picture } from "@/components/ui/Picture";
import { RevealStagger, RevealItem } from "@/components/ui/Reveal";
import { clsx } from "@/lib/clsx";

export function FeatureCards({
  kaarten,
  columns = 4,
}: {
  kaarten: Kaart[];
  columns?: 2 | 3 | 4;
}) {
  const grid =
    columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columns === 3
      ? "sm:grid-cols-3"
      : "sm:grid-cols-2";

  return (
    <RevealStagger className={clsx("grid gap-5", grid)}>
      {kaarten.map((k) => (
        <RevealItem key={k.id}>
          <Link
            href={k.href}
            className="group relative flex h-full flex-col overflow-hidden rounded-md border border-steel-700 bg-steel-900 transition-colors duration-300 hover:border-red"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <Picture
                src={k.foto}
                alt={k.titel}
                width={1280}
                height={960}
                sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                className="h-full w-full"
                imgClassName="h-full w-full object-cover transition-transform duration-700 ease-power group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="relative inline-block self-start text-lg uppercase tracking-wide">
                {k.titel}
                <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-red transition-transform duration-300 ease-power group-hover:scale-x-100" />
              </h3>
              <p className="mt-3 flex-1 text-sm text-muted">{k.tekst}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-white/70 transition-colors group-hover:text-white">
                Ontdek
                <span className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden>
                  →
                </span>
              </span>
            </div>
          </Link>
        </RevealItem>
      ))}
    </RevealStagger>
  );
}
