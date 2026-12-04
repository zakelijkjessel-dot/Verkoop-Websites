// Centrale gegevens van de site. Pas hier aan, niet in componenten.

export const site = {
  naam: "Factory Gym",
  juridisch: {
    naam: "Sportschool Waalwijk B.V.",
    kvk: "63132443",
    btw: "NL855106268B01",
  },
  sinds: 2015,
  adres: {
    straat: "Tuinstraat 14",
    postcode: "5144 NT",
    plaats: "Waalwijk",
    volledig: "Tuinstraat 14, 5144 NT Waalwijk",
  },
  telefoon: {
    weergave: "0416 77 66 59",
    tel: "tel:0416776659",
  },
  whatsapp: "https://wa.me/31416776659",
  email: "info@factorygym.nl",
  openingstijden: "24/7 open, 365 dagen per jaar",
  feiten: {
    oppervlakte: "1500 m²",
    toestellen: "300+",
    leden: "700+",
  },
  slogans: {
    hoofd: "Bigger. Faster. Stronger.",
    beweging: "Join The Movement",
    start: "Get Started Today",
    change: "Make a Change",
    echt: "Echte mensen. Echte resultaten.",
    beweeg: "Kom in beweging.",
    probeer: "Probeer het eens zelf.",
  },
  socials: {
    facebook: "https://www.facebook.com/FactoryGymWaalwijk/",
    instagram: "https://www.instagram.com/factory_gym_waalwijk/",
  },
  links: {
    // Inschrijven en betalen gaat via Sportivity
    sportivity:
      "https://productie2.sportivity.com/link/registration?GUID=72330096-cfd0-4ef6-9cea-99c6983fcfe4",
    googlePlay: "https://play.google.com/store/search?q=sportivity&c=apps&hl=nl",
    appStore: "https://apps.apple.com/nl/app/sportivity/id1082629953",
    googleReviews:
      "https://www.google.com/maps/search/?api=1&query=Factory+Gym+Tuinstraat+14+Waalwijk",
    googleRoute:
      "https://www.google.com/maps/dir/?api=1&destination=Factory+Gym+Tuinstraat+14+Waalwijk",
    googleMapsEmbed:
      "https://www.google.com/maps?q=Tuinstraat+14,+5144+NT+Waalwijk&output=embed",
  },
  logo: "/images/merk/factory-gym-logo.webp",
} as const;

// Hoofdnavigatie
export const nav = [
  { label: "Home", href: "/" },
  { label: "Over ons", href: "/over-ons" },
  { label: "Impressie", href: "/impressie" },
  { label: "Poseerruimte", href: "/poseerruimte" },
  { label: "Personal training", href: "/personal-training" },
  { label: "Abonnementen", href: "/abonnementen" },
  { label: "Contact", href: "/contact" },
] as const;

// Band met feiten (marquee op home)
export const feitenBand = [
  "24/7 open",
  "300+ toestellen",
  "1500 m²",
  "700+ leden",
  "Sinds 2015",
  "Poseerruimte",
  "Personal training",
] as const;

// Grote cijfers (tellen op)
export const cijfers = [
  { waarde: 24, suffix: "/7", label: "Open, dag en nacht" },
  { waarde: 300, suffix: "+", label: "Toestellen" },
  { waarde: 1500, suffix: " m²", label: "Trainingsruimte" },
  { waarde: 700, suffix: "+", label: "Leden" },
] as const;
