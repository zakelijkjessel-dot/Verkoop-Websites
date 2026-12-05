// Privacy en Gegevensverwerking — letterlijk overgenomen van de oude site.
// Enige wijziging: placeholder "[e-mailadres van Factory Gym]" -> info@factorygym.nl.
import { site } from "./site";

export type Blok =
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type Artikel = { id: string; titel: string; blokken: Blok[] };

export const privacyIntro =
  "Factory Gym hecht veel waarde aan de bescherming van jouw persoonsgegevens en houdt zich aan de Algemene Verordening Gegevensbescherming (AVG).";

export const privacyArtikelen: Artikel[] = [
  {
    id: "verzameling",
    titel: "1. Verzameling van persoonsgegevens",
    blokken: [
      { type: "p", text: "Wij verzamelen uitsluitend de volgende persoonsgegevens:" },
      { type: "ul", items: ["Naam", "E-mailadres"] },
      { type: "p", text: "Deze gegevens worden verzameld via:" },
      {
        type: "ul",
        items: [
          "Het contactformulier op onze website",
          "Het inschrijfformulier voor abonnementen",
        ],
      },
    ],
  },
  {
    id: "doeleinden",
    titel: "2. Doeleinden van de gegevensverwerking",
    blokken: [
      { type: "p", text: "Wij gebruiken jouw gegevens voor de volgende doeleinden:" },
      {
        type: "ul",
        items: [
          "Om contact met je op te nemen naar aanleiding van je vraag via het contactformulier",
          "Voor administratieve verwerking van je abonnement",
          "Voor analyse van websiteverkeer via Google Analytics 4 (GA4), waarbij geen persoonlijke gegevens worden opgeslagen",
        ],
      },
    ],
  },
  {
    id: "bewaartermijn",
    titel: "3. Bewaartermijn",
    blokken: [
      {
        type: "p",
        text: "Jouw persoonsgegevens worden niet langer bewaard dan noodzakelijk is voor de doeleinden waarvoor ze zijn verzameld, tenzij wij wettelijk verplicht zijn deze langer te bewaren.",
      },
    ],
  },
  {
    id: "delen",
    titel: "4. Delen van gegevens met derden",
    blokken: [
      {
        type: "p",
        text: "Wij verstrekken jouw persoonsgegevens niet aan derden, tenzij dit noodzakelijk is voor de uitvoering van onze diensten of om te voldoen aan een wettelijke verplichting.",
      },
    ],
  },
  {
    id: "beveiliging",
    titel: "5. Beveiliging van persoonsgegevens",
    blokken: [
      {
        type: "p",
        text: "Wij nemen passende technische en organisatorische maatregelen om jouw persoonsgegevens te beschermen tegen verlies, onbevoegde toegang of enige vorm van onrechtmatige verwerking.",
      },
    ],
  },
  {
    id: "rechten",
    titel: "6. Jouw rechten",
    blokken: [
      {
        type: "p",
        text: `Je hebt het recht om je persoonsgegevens in te zien, te corrigeren, te laten verwijderen of bezwaar te maken tegen de verwerking ervan. Neem hiervoor contact met ons op via ${site.email}.`,
      },
      {
        type: "p",
        text: "Voor vragen over ons privacybeleid kun je contact opnemen via onze contactgegevens op de website.",
      },
    ],
  },
];
