import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { ContactBlok } from "@/components/sections/ContactBlok";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Neem contact op met Factory Gym Waalwijk. Vragen over lidmaatschappen, trainingen of de faciliteiten? Of probeer het zelf met een dagkaart van € 9,99.",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        pad="/contact/"
        titel="Probeer het eens zelf."
        subtitel="Ervaar Factory Gym met een dagkaart van € 9,99. Ons team beantwoordt graag je vragen over lidmaatschappen, trainingen en faciliteiten."
      >
        <a href={site.links.sportivity} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
          <span>Probeer</span>
          <span className="btn-arrow" aria-hidden="true">→</span>
        </a>
      </PageHero>

      <ContactBlok nummer="01" showReviews />
    </main>
  );
}
