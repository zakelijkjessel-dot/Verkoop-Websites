import type { Metadata } from "next";
import { LegalDoc } from "@/components/sections/LegalDoc";
import { privacyIntro, privacyArtikelen } from "@/content/privacy";

export const metadata: Metadata = {
  title: "Privacy en Gegevensverwerking",
  description:
    "Hoe Factory Gym Waalwijk omgaat met jouw persoonsgegevens, conform de AVG.",
};

export default function PrivacyPage() {
  return (
    <LegalDoc
      eyebrow="Privacy"
      pad="/privacy/"
      titel="Privacy en Gegevensverwerking"
      intro={privacyIntro}
      artikelen={privacyArtikelen}
    />
  );
}
