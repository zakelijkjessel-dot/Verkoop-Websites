import { site } from "@/content/site";

const BASE = "https://factorygym.nl";

export function ExerciseGymJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "ExerciseGym",
    "@id": `${BASE}/#gym`,
    name: site.naam,
    legalName: site.juridisch.naam,
    url: BASE,
    image: `${BASE}/og.jpg`,
    logo: `${BASE}${site.logo}`,
    telephone: "+31416776659",
    email: site.email,
    priceRange: "€9,99 - €40",
    currenciesAccepted: "EUR",
    address: {
      "@type": "PostalAddress",
      streetAddress: site.adres.straat,
      postalCode: site.adres.postcode,
      addressLocality: site.adres.plaats,
      addressCountry: "NL",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "00:00",
        closes: "23:59",
      },
    ],
    sameAs: [site.socials.facebook, site.socials.instagram],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function BreadcrumbJsonLd({ titel, pad }: { titel: string; pad: string }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" },
      { "@type": "ListItem", position: 2, name: titel, item: `${BASE}${pad}` },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
