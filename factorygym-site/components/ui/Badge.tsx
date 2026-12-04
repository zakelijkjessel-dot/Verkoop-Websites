import { clsx } from "@/lib/clsx";

export function Badge({
  children,
  variant = "red",
  className,
}: {
  children: React.ReactNode;
  variant?: "red" | "outline";
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-2 px-3 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.12em] rounded-sm",
        variant === "red"
          ? "bg-red text-white"
          : "border border-steel-700 text-white/70",
        className
      )}
    >
      {children}
    </span>
  );
}
