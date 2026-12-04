import { SectionLabel } from "@/components/ui/SectionLabel";
import { Picture } from "@/components/ui/Picture";
import { Reveal } from "@/components/ui/Reveal";
import type { Foto } from "@/content/fotos";
import { clsx } from "@/lib/clsx";

export function PageHero({
  eyebrow,
  titel,
  subtitel,
  foto,
  children,
}: {
  eyebrow: string;
  titel: string;
  subtitel?: string;
  foto?: Foto;
  children?: React.ReactNode;
}) {
  const isImage = !!foto;
  return (
    <section
      className={clsx(
        "relative isolate overflow-hidden",
        isImage
          ? "flex min-h-[68vh] items-end pb-14 pt-36 md:pb-20 md:pt-40"
          : "pb-14 pt-36 md:pb-16 md:pt-44"
      )}
    >
      {isImage ? (
        <>
          <Picture
            src={foto!.src}
            alt={foto!.alt}
            width={foto!.breedte}
            height={foto!.hoogte}
            priority
            sizes="100vw"
            className="absolute inset-0 -z-10 h-full w-full"
            imgClassName="h-full w-full object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/50" />
        </>
      ) : (
        <div className="pointer-events-none absolute inset-0 -z-10 bg-diagonal-red opacity-20" aria-hidden />
      )}

      <div className="container-fg">
        <Reveal>
          <SectionLabel>{eyebrow}</SectionLabel>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-5 font-display text-h1 leading-[0.9]">{titel}</h1>
        </Reveal>
        {subtitel && (
          <Reveal delay={0.1}>
            <p className="mt-5 max-w-2xl text-lg text-muted-strong">{subtitel}</p>
          </Reveal>
        )}
        {children && <div className="mt-8">{children}</div>}
      </div>
    </section>
  );
}
