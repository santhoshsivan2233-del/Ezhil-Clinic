import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/page-metadata";
import { GalleryGrid } from "@/components/GalleryGrid";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, "gallery", "/gallery");
}

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("gallery");

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-600">{t("subtitle")}</p>
      <div className="mt-10">
        <GalleryGrid />
      </div>
    </div>
  );
}
