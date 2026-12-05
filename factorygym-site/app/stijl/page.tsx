import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { StripeDivider } from "@/components/ui/StripeDivider";
import { Marquee } from "@/components/ui/Marquee";
import { Counter } from "@/components/ui/Counter";
import { PriceCard } from "@/components/ui/PriceCard";
import { Picture } from "@/components/ui/Picture";
import { abonnementen } from "@/content/abonnementen";
import { feitenBand } from "@/content/site";
import { heroFotos, fotos, fotosInCategorie } from "@/content/fotos";

const fotoCheck = [
  heroFotos[0],
  fotosInCategorie("machines")[0],
  fotosInCategorie("vrije-gewichten")[0],
  fotosInCategorie("poseerruimte")[0],
].filter(Boolean);

export const metadata: Metadata = {
  title: "Stijlgids",
  robots: { index: false, follow: false },
};

const swatches = [
  { naam: "ink", v: "#0B0B0C" },
  { naam: "steel-900", v: "#141416" },
  { naam: "steel-800", v: "#1C1C1F" },
  { naam: "steel-700", v: "#2A2A2F" },
  { naam: "steel-400", v: "#8B8B93" },
  { naam: "concrete", v: "#EEECE8" },
  { naam: "white", v: "#FFFFFF" },
  { naam: "red", v: "#FA2A20" },
  { naam: "red-hover", v: "#FF3A30" },
];

function Block({
  titel,
  children,
}: {
  titel: string;
  children: React.ReactNode;
}) {
  return (
    <section className="container-fg py-16">
      <SectionLabel>{titel}</SectionLabel>
      <div className="mt-6">{children}</div>
      <div className="mt-16">
        <StripeDivider />
      </div>
    </section>
  );
}

export default function StijlPage() {
  return (
    <main className="min-h-screen pb-24 pt-16">
      <div className="container-fg">
        <p className="section-label">Designsysteem</p>
        <h1 className="mt-4 font-display text-h1">The Factory</h1>
        <p className="mt-4 max-w-prose text-muted">
          Stijlgids om het designsysteem te controleren. Niet in het menu, niet
          geïndexeerd.
        </p>
      </div>

      <Block titel="Kleuren">
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-5">
          {swatches.map((s) => (
            <div key={s.naam} className="rounded-md border border-steel-700">
              <div
                className="h-20 rounded-t-md"
                style={{ background: s.v }}
              />
              <div className="p-3">
                <div className="text-sm font-semibold">{s.naam}</div>
                <div className="text-xs text-white/65">{s.v}</div>
              </div>
            </div>
          ))}
        </div>
      </Block>

      <Block titel="Typografie">
        <div className="space-y-6">
          <h1 className="font-display text-h1">Bigger. Faster. Stronger.</h1>
          <h2 className="font-display text-h2">Kom in beweging.</h2>
          <h3 className="font-display text-3xl">Personal training</h3>
          <p className="max-w-prose text-muted">
            Gewone tekst in Inter. Train wanneer jij wilt — dag en nacht, 365
            dagen per jaar. Binnenkomen doe je met de Factory Gym App.
          </p>
          <div className="flex flex-wrap items-end gap-8">
            <span className="font-display text-6xl text-red">300+</span>
            <span className="font-display text-6xl">1500 m²</span>
            <span className="font-display text-6xl">24/7</span>
          </div>
        </div>
      </Block>

      <Block titel="Knoppen">
        <div className="space-y-8">
          <div className="flex flex-wrap items-center gap-4">
            <Button href="#" external>
              Probeer een dagkaart · € 9,99
            </Button>
            <Button href="#" external variant="secondary">
              Bekijk abonnementen
            </Button>
          </div>
          <div className="bg-concrete p-8">
            <div className="flex flex-wrap items-center gap-4">
              <Button href="#" external>
                Word lid
              </Button>
              <Button href="#" external variant="secondary" onLight>
                Neem contact op
              </Button>
            </div>
          </div>
        </div>
      </Block>

      <Block titel="Labels en badges">
        <div className="flex flex-wrap items-center gap-6">
          <SectionLabel nummer="01">Abonnementen</SectionLabel>
          <Badge>Onbeperkt</Badge>
          <Badge variant="outline">24/7 open</Badge>
        </div>
      </Block>

      <Block titel="Cijfers (tellen op)">
        <div className="flex flex-wrap gap-12">
          <div>
            <Counter to={300} suffix="+" className="font-display text-6xl text-red" />
            <div className="mt-1 text-sm text-white/65">Toestellen</div>
          </div>
          <div>
            <Counter to={700} suffix="+" className="font-display text-6xl" />
            <div className="mt-1 text-sm text-white/65">Leden</div>
          </div>
        </div>
      </Block>

      <Block titel="Prijskaarten">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {abonnementen.map((abo) => (
            <PriceCard key={abo.id} abo={abo} />
          ))}
        </div>
      </Block>

      <Block titel={`Foto's — look (${fotos.length} totaal)`}>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {fotoCheck.map((f) => (
            <div key={f.src} className="overflow-hidden rounded-md border border-steel-700">
              <Picture
                src={f.src}
                alt={f.alt}
                width={f.breedte}
                height={f.hoogte}
                sizes="(min-width:768px) 25vw, 50vw"
                className="aspect-[4/3]"
              />
            </div>
          ))}
        </div>
      </Block>

      <div className="py-8">
        <Marquee items={[...feitenBand]} />
      </div>

      <div className="bg-ink py-12">
        <Marquee items={["Join The Movement"]} variant="outline" separator={<span className="mx-10" />} />
      </div>
    </main>
  );
}
