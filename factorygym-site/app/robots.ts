import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/stijl/", "/bedankt/"],
    },
    sitemap: "https://factorygym.nl/sitemap.xml",
    host: "https://factorygym.nl",
  };
}
