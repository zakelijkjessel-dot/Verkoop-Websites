import { clsx } from "@/lib/clsx";

// Sectielabel: — 01 / ABONNEMENTEN (met rood streepje ervoor)
export function SectionLabel({
  nummer,
  children,
  onLight = false,
  className,
}: {
  nummer?: string;
  children: React.ReactNode;
  onLight?: boolean;
  className?: string;
}) {
  return (
    <span className={clsx("section-label", onLight && "on-light", className)}>
      {nummer && <span className="text-red">{nummer}</span>}
      {nummer && (
        <span aria-hidden="true" className={onLight ? "text-ink/30" : "text-white/30"}>/</span>
      )}
      <span>{children}</span>
    </span>
  );
}
