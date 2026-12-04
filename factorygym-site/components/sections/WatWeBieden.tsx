import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/ui/Reveal";
import { FeatureCards } from "./FeatureCards";
import { watWeBieden } from "@/content/faciliteiten";

export function WatWeBieden() {
  return (
    <section className="container-fg py-20 md:py-28">
      <div className="mb-10 flex flex-col gap-4 md:mb-14 md:flex-row md:items-end md:justify-between">
        <div>
          <Reveal>
            <SectionLabel nummer="03">Wat we bieden</SectionLabel>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-h2">Alles om te groeien</h2>
          </Reveal>
        </div>
      </div>
      <FeatureCards kaarten={watWeBieden} columns={4} />
    </section>
  );
}
