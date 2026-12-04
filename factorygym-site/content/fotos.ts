// Foto's van Factory Gym. De data wordt gegenereerd door
// scripts/process-images.mjs (zie content/_fotos.generated.ts).
import { generatedFotos } from "./_fotos.generated";

export type FotoCategorie =
  | "vloer"
  | "machines"
  | "vrije-gewichten"
  | "cardio"
  | "poseerruimte"
  | "mensen"
  | "trainers";

export type Foto = {
  src: string; // basispad zonder maat/extensie (public/)
  categorie: FotoCategorie;
  breedte: number;
  hoogte: number;
  alt: string;
  hero?: boolean;
};

export const fotos: Foto[] = generatedFotos;

// Hero-slideshow (scherpste, breedste vloerfoto's)
export const heroFotos: Foto[] = fotos.filter((f) => f.hero);

// Filters voor de impressiepagina (alleen categorieën met foto's)
const FILTER_VOLGORDE: { id: FotoCategorie; label: string }[] = [
  { id: "vloer", label: "Vloer" },
  { id: "machines", label: "Machines" },
  { id: "vrije-gewichten", label: "Vrije gewichten" },
  { id: "cardio", label: "Cardio" },
  { id: "poseerruimte", label: "Poseerruimte" },
];

// Foto's voor de impressiegalerij (geen losse trainerportretten)
export function galerijFotos(): Foto[] {
  return fotos.filter((f) => f.categorie !== "trainers");
}

export const galerijFilters: { id: FotoCategorie | "alles"; label: string }[] = [
  { id: "alles", label: "Alles" },
  ...FILTER_VOLGORDE.filter((f) =>
    galerijFotos().some((g) => g.categorie === f.id)
  ),
];

export function fotosInCategorie(cat: FotoCategorie): Foto[] {
  return fotos.filter((f) => f.categorie === cat);
}

export function eersteInCategorie(cat: FotoCategorie): Foto | undefined {
  return fotos.find((f) => f.categorie === cat);
}

export function fotoById(id: string): Foto | undefined {
  return fotos.find((f) => f.src.endsWith("/" + id));
}
