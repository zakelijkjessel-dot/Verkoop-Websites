import { clsx } from "@/lib/clsx";
import { Button } from "./Button";
import { Badge } from "./Badge";
import type { Abonnement } from "@/content/abonnementen";

export function PriceCard({
  abo,
  onLight = false,
}: {
  abo: Abonnement;
  onLight?: boolean;
}) {
  return (
    <div
      className={clsx(
        "relative flex h-full flex-col rounded-md border p-7 transition-colors duration-300",
        onLight ? "bg-white" : "bg-steel-900",
        abo.uitgelicht
          ? "border-red shadow-[0_0_50px_-12px_var(--red-glow)]"
          : onLight
          ? "border-ink/10 hover:border-red"
          : "border-steel-700 hover:border-red"
      )}
    >
      {abo.uitgelicht && abo.badge && (
        <div className="absolute -top-3 left-7">
          <Badge>{abo.badge}</Badge>
        </div>
      )}

      <h3 className={clsx("text-xl tracking-wide", onLight ? "text-ink" : "text-white")}>
        {abo.naam}
      </h3>

      <div className="mt-4 flex items-end gap-1">
        <span
          className={clsx(
            "font-display text-5xl leading-none",
            onLight ? "text-ink" : "text-white"
          )}
        >
          {abo.prijs}
        </span>
        {abo.prijsSub && (
          <span className={clsx("mb-1 text-sm", onLight ? "text-ink/50" : "text-white/65")}>
            {abo.prijsSub}
          </span>
        )}
      </div>

      <ul
        className={clsx(
          "mt-6 flex-1 space-y-3 border-t pt-6",
          onLight ? "border-ink/10" : "border-steel-700"
        )}
      >
        {abo.features.map((f) => (
          <li
            key={f}
            className={clsx(
              "flex items-start gap-3 text-sm",
              onLight ? "text-ink/70" : "text-muted"
            )}
          >
            <span className="mt-1 block h-1.5 w-1.5 shrink-0 bg-red" aria-hidden />
            <span>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7">
        <Button
          href={abo.href}
          variant={abo.uitgelicht ? "primary" : "secondary"}
          onLight={onLight && !abo.uitgelicht}
          className="w-full"
        >
          {abo.knop}
        </Button>
      </div>
    </div>
  );
}
