import { clsx } from "@/lib/clsx";
import { Button } from "./Button";
import { Badge } from "./Badge";
import type { Abonnement } from "@/content/abonnementen";

export function PriceCard({ abo }: { abo: Abonnement }) {
  return (
    <div
      className={clsx(
        "relative flex h-full flex-col rounded-md border p-7 transition-colors duration-300",
        abo.uitgelicht
          ? "border-red bg-steel-900 shadow-[0_0_50px_-12px_var(--red-glow)]"
          : "border-steel-700 bg-steel-900 hover:border-red"
      )}
    >
      {abo.uitgelicht && abo.badge && (
        <div className="absolute -top-3 left-7">
          <Badge>{abo.badge}</Badge>
        </div>
      )}

      <h3 className="text-xl tracking-wide">{abo.naam}</h3>

      <div className="mt-4 flex items-end gap-1">
        <span className="font-display text-5xl leading-none text-white">
          {abo.prijs}
        </span>
        {abo.prijsSub && (
          <span className="mb-1 text-sm text-white/50">{abo.prijsSub}</span>
        )}
      </div>

      <ul className="mt-6 flex-1 space-y-3 border-t border-steel-700 pt-6">
        {abo.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm text-muted">
            <span className="mt-1 block h-1.5 w-1.5 shrink-0 bg-red" aria-hidden />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7">
        <Button
          href={abo.href}
          variant={abo.uitgelicht ? "primary" : "secondary"}
          className="w-full"
        >
          {abo.knop}
        </Button>
      </div>
    </div>
  );
}
