// "Wat we bieden" (home), "Fitness Programma" (over ons) en de poseerruimte-blokken.
// Foto-paden worden in Fase 3 gevuld (na categoriseren van de foto's).

export type Kaart = {
  id: string;
  titel: string;
  tekst: string;
  href: string;
  foto: string;
};

// Home: 4 grote kaarten
export const watWeBieden: Kaart[] = [
  {
    id: "247",
    titel: "24/7 Geopend",
    tekst:
      "Train wanneer jij wilt — dag en nacht, 365 dagen per jaar. Binnen met de Factory Gym App.",
    href: "/abonnementen",
    foto: "/images/vloer/vloer-04",
  },
  {
    id: "pt",
    titel: "Personal Training",
    tekst:
      "Begeleiding op maat voor kracht, conditie en motivatie. Voor beginners én gevorderden.",
    href: "/personal-training",
    foto: "/images/mensen/pt-01",
  },
  {
    id: "poseerruimte",
    titel: "Poseerruimte",
    tekst:
      "De enige in de Benelux. Poseer op eigen muziek, met professionele verlichting en spiegels.",
    href: "/poseerruimte",
    foto: "/images/poseerruimte/poseerruimte-01",
  },
  {
    id: "app",
    titel: "Factory Gym App",
    tekst:
      "Onbeperkt toegang, lesroosters, voortgang en 2000+ oefeningen. Gratis voor leden.",
    href: "/abonnementen",
    foto: "/images/vloer/vloer-02",
  },
];

// Over ons: Fitness Programma (4 tegels)
export const programma: Kaart[] = [
  {
    id: "bodybuilding",
    titel: "Bodybuilding",
    tekst: "Vrije gewichten, zware stations en ruimte om echt te bouwen.",
    href: "/impressie",
    foto: "/images/vrije-gewichten/vrije-gewichten-01",
  },
  {
    id: "cardio",
    titel: "Cardio",
    tekst: "Een volledig cardio-plein om je conditie op te bouwen.",
    href: "/impressie",
    foto: "/images/cardio/cardio-01",
  },
  {
    id: "fitness",
    titel: "Fitness",
    tekst: "300+ toestellen voor elk niveau, zonder lang wachten.",
    href: "/impressie",
    foto: "/images/machines/machines-01",
  },
  {
    id: "personal-training",
    titel: "Personal Training",
    tekst: "Een programma op maat, samen met een persoonlijke trainer.",
    href: "/personal-training",
    foto: "/images/mensen/pt-02",
  },
];

// Poseerruimte: 4 blokken
export const poseerBlokken = [
  {
    id: "muziek",
    titel: "Poseren op eigen muziek",
    tekst:
      "Sluit je telefoon aan op de bluetooth-speakers en poseer op je eigen muziek — ideaal voor social media.",
  },
  {
    id: "verlichting",
    titel: "Poseerverlichting",
    tekst:
      "Speciale verlichting en spiegels, voor een echte fotoshoot of gewoon voor jezelf.",
  },
  {
    id: "trainen",
    titel: "Trainen",
    tekst:
      "Na het poseren mag je in dezelfde sessie gewoon doortrainen in de rest van de gym.",
  },
  {
    id: "voordelig",
    titel: "Voordelig",
    tekst:
      "Zelfde prijs als een dagkaart (€ 9,99), inclusief toegang tot de rest van de gym.",
  },
];
