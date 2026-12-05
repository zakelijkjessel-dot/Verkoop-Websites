// Reviews — leeg tot er ECHTE reviews zijn. Niets verzinnen.
// Vul deze lijst later met echte Google-/klantreviews; de Reviews-sectie
// verschijnt dan vanzelf op de pagina waar <Reviews /> is geplaatst.
export type Review = {
  naam: string;
  tekst: string;
  sterren?: 1 | 2 | 3 | 4 | 5;
  bron?: string;
};

export const reviews: Review[] = [];
