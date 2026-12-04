import { clsx } from "@/lib/clsx";

// Rode diagonale streep als sectiescheiding — signatuur van de site.
export function StripeDivider({
  className,
  onLight = false,
}: {
  className?: string;
  onLight?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={clsx("relative h-px w-full", className)}
    >
      <div
        className={clsx(
          "absolute inset-0",
          onLight ? "bg-ink/10" : "bg-steel-700"
        )}
      />
      <div className="absolute left-0 top-0 h-px w-24 bg-red" />
    </div>
  );
}

// Diagonale rode streep die schuin door een blok loopt (decoratief).
export function DiagonalStripe({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={clsx(
        "pointer-events-none absolute block h-[2px] bg-red",
        className
      )}
    />
  );
}
