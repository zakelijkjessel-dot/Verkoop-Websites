import { Counter } from "@/components/ui/Counter";
import { cijfers } from "@/content/site";

export function Cijfers() {
  return (
    <section className="border-y border-steel-800 bg-ink">
      <div className="container-fg grid grid-cols-2 gap-y-10 py-16 md:grid-cols-4 md:py-20">
        {cijfers.map((c, i) => (
          <div
            key={c.label}
            className={`px-2 text-center md:px-6 ${
              i !== 0 ? "md:border-l md:border-steel-800" : ""
            }`}
          >
            <div className="font-display text-5xl text-white md:text-6xl lg:text-7xl">
              <Counter to={c.waarde} suffix={c.suffix} />
            </div>
            <div className="mt-2 text-xs font-semibold uppercase tracking-[0.12em] text-white/50">
              {c.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
