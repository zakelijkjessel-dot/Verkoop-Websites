import { clsx } from "@/lib/clsx";

type MarqueeProps = {
  items: string[];
  variant?: "red" | "ghost" | "outline";
  speedSeconds?: number;
  className?: string;
  separator?: React.ReactNode;
};

// Oneindige marquee. Inhoud staat twee keer zodat de lus naadloos is.
export function Marquee({
  items,
  variant = "red",
  speedSeconds = 30,
  className,
  separator,
}: MarqueeProps) {
  const sep = separator ?? <span className="mx-6 opacity-50">•</span>;

  const content = (
    <div className="flex shrink-0 items-center">
      {items.map((item, i) => (
        <span key={i} className="flex items-center whitespace-nowrap">
          <span>{item}</span>
          {sep}
        </span>
      ))}
    </div>
  );

  const wrapClasses = clsx(
    "relative flex w-full overflow-hidden",
    variant === "red" && "bg-red text-white",
    variant === "ghost" && "border-y border-steel-700 text-white/80",
    className
  );

  const textClasses = clsx(
    variant === "outline"
      ? "font-display uppercase leading-none text-[18vw] md:text-[13vw] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)]"
      : "font-display uppercase tracking-[0.04em] text-sm md:text-base py-3"
  );

  return (
    <div className={wrapClasses} aria-hidden="true">
      <div
        className={clsx("flex animate-marquee", textClasses)}
        style={{ animationDuration: `${speedSeconds}s` }}
      >
        {content}
        {content}
      </div>
    </div>
  );
}
