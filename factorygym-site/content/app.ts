import { site } from "./site";

// De Factory Gym App (= de Sportivity-app). Gratis voor leden.
export const appInfo = {
  titel: "Factory Gym App",
  intro:
    "Onbeperkt toegang tot Factory Gym, dag en nacht, 365 dagen per jaar. Binnenkomen doe je door de QR-code uit de app te scannen bij de deur.",
  mockup: "/images/app/factorygymapp.png",
  badges: {
    googlePlay: {
      src: "/images/app/google-play.png",
      alt: "Download de Sportivity-app in de Google Play Store",
      href: site.links.googlePlay,
    },
    appStore: {
      src: "/images/app/app-store.png",
      alt: "Download de Sportivity-app in de App Store",
      href: site.links.appStore,
    },
  },
  // Wat kun je met de app (gratis voor leden)
  functies: [
    { titel: "Lesroosters en openingstijden", icoon: "calendar" },
    { titel: "Activiteiten en voortgang bijhouden", icoon: "chart" },
    { titel: "3D-demo's van 2000+ oefeningen", icoon: "cube" },
    { titel: "Kant-en-klare of eigen workouts", icoon: "dumbbell" },
    { titel: "150+ achievements", icoon: "trophy" },
    { titel: "Upgraden naar PRO", icoon: "star" },
  ] as const,
};
