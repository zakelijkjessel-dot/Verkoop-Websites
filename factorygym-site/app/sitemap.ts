import type { MetadataRoute } from "next";

const BASE = "https://factorygym.nl";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { p: "/", priority: 1.0 },
    { p: "/abonnementen/", priority: 0.9 },
    { p: "/poseerruimte/", priority: 0.8 },
    { p: "/personal-training/", priority: 0.8 },
    { p: "/impressie/", priority: 0.7 },
    { p: "/over-ons/", priority: 0.7 },
    { p: "/contact/", priority: 0.7 },
    { p: "/privacy/", priority: 0.3 },
    { p: "/algemene-voorwaarden/", priority: 0.3 },
  ];
  const now = new Date();
  return paths.map(({ p, priority }) => ({
    url: BASE + p,
    lastModified: now,
    changeFrequency: "monthly",
    priority,
  }));
}
