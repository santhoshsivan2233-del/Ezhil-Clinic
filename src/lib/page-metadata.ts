import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { clinic, seoKeywords } from "@/config/clinic";

export async function buildPageMetadata(
  locale: string,
  namespace: string,
  path: string,
): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "meta" });
  const pageT = await getTranslations({ locale, namespace });
  const title = `${pageT("title")} | ${clinic.name}`;
  const description = t("description");

  return {
    title,
    description,
    keywords: seoKeywords,
    alternates: {
      canonical: `${clinic.siteUrl}/${locale}${path}`,
      languages: {
        en: `${clinic.siteUrl}/en${path}`,
        ta: `${clinic.siteUrl}/ta${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${clinic.siteUrl}/${locale}${path}`,
      images: ["/images/clinic-exterior.webp"],
    },
  };
}
