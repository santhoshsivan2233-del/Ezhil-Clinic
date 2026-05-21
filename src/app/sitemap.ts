import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";

const routes = ["", "/services", "/about", "/gallery", "/contact"];
const locales = ["en", "ta"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = clinic.siteUrl;

  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${base}/${locale}${route}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
      alternates: {
        languages: {
          en: `${base}/en${route}`,
          ta: `${base}/ta${route}`,
        },
      },
    })),
  );
}
