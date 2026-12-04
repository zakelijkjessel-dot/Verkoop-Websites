import { clsx } from "@/lib/clsx";

// Sectielabel: — 01 / ABONNEMENTEN (met rood streepje ervoor)
export function SectionLabel({
  nummer,
  children,
  className,
}: {
  nummer?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={clsx("section-label", className)}>
      {nummer && <span className="text-red">{nummer}</span>}
      {nummer && <span className="text-white/30">/</span>}
      <span>{children}</span>
    </span>
  );
}
