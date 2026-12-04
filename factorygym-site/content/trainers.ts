export type Trainer = {
  slug: string;
  naam: string;
  rol: string;
  foto: string;
  // Alleen tonen als gevuld — niets verzinnen.
  specialisatie?: string;
  bio?: string;
};

export const trainers: Trainer[] = [
  {
    slug: "linda-sengers",
    naam: "Linda Sengers",
    rol: "Personal Trainer",
    foto: "/images/trainers/trainer-linda-sengers",
    specialisatie: "",
    bio: "",
  },
  {
    slug: "pawel-jedras",
    naam: "Pawel Jedras",
    rol: "Personal Trainer",
    foto: "/images/trainers/trainer-pawel-jedras",
    specialisatie: "",
    bio: "",
  },
  {
    slug: "kim-daane",
    naam: "Kim Daane",
    rol: "Personal Trainer",
    foto: "/images/trainers/trainer-kim-daane",
    specialisatie: "",
    bio: "",
  },
];

export function trainerBySlug(slug?: string) {
  if (!slug) return undefined;
  return trainers.find((t) => t.slug === slug);
}

export function trainerByNaam(naam?: string) {
  if (!naam) return undefined;
  const n = naam.toLowerCase().trim();
  return trainers.find(
    (t) => t.naam.toLowerCase() === n || t.slug === n.replace(/\s+/g, "-")
  );
}
