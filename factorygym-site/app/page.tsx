import { Hero } from "@/components/sections/Hero";
import { Cijfers } from "@/components/sections/Cijfers";
import { ProbeerZelf } from "@/components/sections/ProbeerZelf";
import { KomInBeweging } from "@/components/sections/KomInBeweging";
import { WatWeBieden } from "@/components/sections/WatWeBieden";
import { AbonnementenPreview } from "@/components/sections/AbonnementenPreview";
import { ImpressieStrip } from "@/components/sections/ImpressieStrip";
import { AppSectie } from "@/components/sections/AppSectie";
import { ContactBlok } from "@/components/sections/ContactBlok";
import { DagkaartCTA } from "@/components/sections/DagkaartCTA";
import { Marquee } from "@/components/ui/Marquee";
import { feitenBand } from "@/content/site";

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={[...feitenBand]} variant="red" speedSeconds={28} />
      <Cijfers />
      <ProbeerZelf />
      <KomInBeweging />
      <WatWeBieden />
      <AbonnementenPreview />
      <ImpressieStrip />
      <AppSectie />
      <ContactBlok />
      <DagkaartCTA />
    </>
  );
}
