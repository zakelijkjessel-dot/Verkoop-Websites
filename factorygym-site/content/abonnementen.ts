import { site } from "./site";

export type Abonnement = {
  id: string;
  naam: string;
  prijs: string;
  prijsSub?: string;
  features: string[];
  knop: string;
  href: string;
  uitgelicht?: boolean;
  badge?: string;
};

export const abonnementen: Abonnement[] = [
  {
    id: "pro",
    naam: "Pro Member",
    prijs: "€ 40",
    prijsSub: "p/m",
    features: [
      "Onbeperkt toegang",
      "24/7 open",
      "365 dagen per jaar",
      "300+ toestellen",
    ],
    knop: "Word lid!",
    href: site.links.sportivity,
    uitgelicht: true,
    badge: "Onbeperkt",
  },
  {
    id: "medium",
    naam: "Medium Member",
    prijs: "€ 33,95",
    prijsSub: "p/m",
    features: [
      "2x per week toegang",
      "24/7 toegang",
      "365 dagen per jaar",
      "300+ toestellen",
    ],
    knop: "Word lid!",
    href: site.links.sportivity,
  },
  {
    id: "10ritten",
    naam: "10 Ritten Kaart",
    prijs: "€ 75",
    features: [
      "10x toegang",
      "24/7 open",
      "365 dagen per jaar",
      "300+ toestellen",
    ],
    knop: "Ervaar!",
    href: site.links.sportivity,
  },
  {
    id: "dagkaart",
    naam: "Dagkaart",
    prijs: "€ 9,99",
    features: [
      "Eenmalige toegang",
      "24/7 open",
      "365 dagen per jaar",
      "300+ toestellen",
    ],
    knop: "Probeer!",
    href: site.links.sportivity,
  },
];

export const abonnementenVanaf = "€ 33,95";

// Zo werkt het — tijdlijn
export const stappen = [
  {
    nr: 1,
    titel: "Kies je abonnement",
    tekst: "Per maand of per jaar — van 10-rittenkaart tot halfjaarabonnement.",
  },
  {
    nr: 2,
    titel: "Betaal veilig",
    tekst: "Je wordt doorgestuurd naar Sportivity om veilig te betalen.",
  },
  {
    nr: 3,
    titel: "Bevestiging per mail",
    tekst: "Je krijgt een bevestiging met toegang tot je account.",
  },
  {
    nr: 4,
    titel: "Download de app",
    tekst: "Maak je wachtwoord aan, download de app en scan de QR-code bij de deur.",
  },
];
