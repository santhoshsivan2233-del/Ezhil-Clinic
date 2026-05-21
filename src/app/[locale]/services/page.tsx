import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { childServices, skinServices } from "@/config/clinic";
import { buildPageMetadata } from "@/lib/page-metadata";
import { Baby, Sparkles, CheckCircle } from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, "services", "/services");
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("services");
  const isTa = locale === "ta";

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="max-w-2xl">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
          {t("title")}
        </h1>
        <p className="mt-4 text-lg text-gray-600">{t("subtitle")}</p>
      </div>

      <section id="child-health" className="mt-14 scroll-mt-24">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Baby className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
            {t("childSection")}
          </h2>
        </div>
        <p className="mt-4 max-w-3xl text-gray-600">{t("childIntro")}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {childServices.map((s) => (
            <li
              key={s.id}
              className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
            >
              <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
              <span className="font-medium text-gray-800">
                {isTa ? s.ta : s.en}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section id="skin-care" className="mt-16 scroll-mt-24">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
            <Sparkles className="h-6 w-6" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
            {t("skinSection")}
          </h2>
        </div>
        <p className="mt-4 max-w-3xl text-gray-600">{t("skinIntro")}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {skinServices.map((s) => (
            <li
              key={s.id}
              id={s.id}
              className="flex items-start gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-sm"
            >
              <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
              <span className="text-gray-800">{isTa ? s.ta : s.en}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
