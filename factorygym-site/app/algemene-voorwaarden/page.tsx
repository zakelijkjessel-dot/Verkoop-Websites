import type { Metadata } from "next";
import { LegalDoc } from "@/components/sections/LegalDoc";
import { voorwaardenArtikelen } from "@/content/voorwaarden";

export const metadata: Metadata = {
  title: "Algemene Voorwaarden",
  description:
    "De algemene voorwaarden van Factory Gym — Sportschool Waalwijk B.V.",
};

export default function VoorwaardenPage() {
  return (
    <LegalDoc
      eyebrow="Juridisch"
      pad="/algemene-voorwaarden/"
      titel="Algemene Voorwaarden"
      artikelen={voorwaardenArtikelen}
    />
  );
}
