import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { PriceCard } from "@/components/ui/PriceCard";
import { ZoWerktHet } from "@/components/sections/ZoWerktHet";
import { AppFuncties } from "@/components/sections/AppFuncties";
import { RevealStagger, RevealItem } from "@/components/ui/Reveal";
import { abonnementen, abonnementenVanaf } from "@/content/abonnementen";

export const metadata: Metadata = {
  title: "Abonnementen & Factory Gym App",
  description:
    "Lidmaatschappen bij Factory Gym Waalwijk: Pro € 40, Medium € 33,95, 10-rittenkaart € 75 en een dagkaart van € 9,99. Van 10-rittenkaart tot halfjaarabonnement.",
};

export default function AbonnementenPage() {
  return (
    <main>
      <PageHero
        eyebrow="Abonnementen"
        pad="/abonnementen/"
        titel="Lidmaatschappen"
        subtitel={`Al vanaf ${abonnementenVanaf} p/m. Flexibele opties, van 10-rittenkaart tot halfjaarabonnement — met onbeperkte toegang tot al onze faciliteiten.`}
      />

      <section className="container-fg pb-8">
        <h2 className="sr-only">Onze lidmaatschappen</h2>
        <RevealStagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {abonnementen.map((abo) => (
            <RevealItem key={abo.id} className="h-full">
              <PriceCard abo={abo} />
            </RevealItem>
          ))}
        </RevealStagger>

        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted">
          Bij het kiezen van een abonnement word je doorgestuurd naar Sportivity
          om veilig te betalen — zo kun je altijd trainen, op elk moment van de
          dag. Vragen over het abonnement of de mogelijkheden?{" "}
          <a href="/contact" className="text-white underline hover:text-red">
            Neem contact op
          </a>
          .
        </p>
      </section>

      <ZoWerktHet />
      <AppFuncties />
    </main>
  );
}
