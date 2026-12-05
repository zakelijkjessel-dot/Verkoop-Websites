import Link from "next/link";
import type { Trainer } from "@/content/trainers";
import { Picture } from "@/components/ui/Picture";

export function TrainerCard({ trainer }: { trainer: Trainer }) {
  return (
    <div className="group relative flex flex-col overflow-hidden rounded-md border border-steel-700 bg-steel-900 transition-colors duration-300 hover:border-red">
      <div className="aspect-[4/5] overflow-hidden bg-ink">
        <Picture
          src={trainer.foto}
          alt={trainer.naam}
          width={800}
          height={1000}
          sizes="(min-width:768px) 33vw, 100vw"
          grade={false}
          className="h-full w-full"
          imgClassName="h-full w-full object-cover grayscale transition-all duration-500 ease-power group-hover:grayscale-0 group-hover:scale-105"
        />
      </div>
      <div className="p-6">
        <h3 className="relative inline-block self-start font-display text-2xl uppercase">
          {trainer.naam}
          <span className="absolute -bottom-1 left-0 h-0.5 w-full origin-left scale-x-0 bg-red transition-transform duration-300 ease-power group-hover:scale-x-100" />
        </h3>
        <p className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-white/65">
          {trainer.rol}
        </p>

        {trainer.specialisatie && (
          <p className="mt-3 text-sm text-muted">{trainer.specialisatie}</p>
        )}
        {trainer.bio && <p className="mt-2 text-sm text-muted">{trainer.bio}</p>}

        <div className="mt-5">
          <Link
            href={`/contact?trainer=${trainer.slug}`}
            className="btn btn-secondary w-full"
          >
            <span>Boek bij {trainer.naam.split(" ")[0]}</span>
            <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
