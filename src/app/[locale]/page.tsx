import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Hero } from "@/components/Hero";
import { TrustBar } from "@/components/TrustBar";
import { DoctorSection } from "@/components/DoctorSection";
import { GalleryGrid } from "@/components/GalleryGrid";
import { JsonLd } from "@/components/JsonLd";
import { clinic } from "@/config/clinic";
import { Baby, Sparkles, Clock, MapPin, ArrowRight } from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("home");
  const tCta = await getTranslations("cta");
  const isTa = locale === "ta";

  return (
    <>
      <JsonLd locale={locale} />
      <Hero />
      <TrustBar />
      <DoctorSection locale={locale} />
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center text-2xl font-bold text-gray-900 sm:text-3xl">
          {t("servicesTitle")}
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <Baby className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">{t("childTitle")}</h3>
            <p className="mt-3 text-gray-600">{t("childDesc")}</p>
            <Link
              href="/services#child-health"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-maroon hover:underline"
            >
              {tCta("viewServices")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-purple-50 text-purple-700">
              <Sparkles className="h-7 w-7" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">{t("skinTitle")}</h3>
            <p className="mt-3 text-gray-600">{t("skinDesc")}</p>
            <Link
              href="/services#skin-care"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-maroon hover:underline"
            >
              {tCta("viewServices")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl bg-maroon/5 p-8">
              <div className="flex items-center gap-3 text-maroon">
                <Clock className="h-6 w-6" />
                <h2 className="text-xl font-bold">{t("hoursTitle")}</h2>
              </div>
              <p className="mt-4 text-lg text-gray-700">
                {isTa ? clinic.hoursTamil : clinic.hours}
              </p>
              <p className="mt-2 text-sm text-gray-500">
                {isTa ? "ஞாயிறு விடுமுறை" : "Closed on Sundays"}
              </p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-8">
              <div className="flex items-center gap-3 text-maroon">
                <MapPin className="h-6 w-6" />
                <h2 className="text-xl font-bold">{t("locationTitle")}</h2>
              </div>
              <p className="mt-4 text-gray-700">
                {isTa ? clinic.addressTamil : clinic.address}
              </p>
              <a
                href={clinic.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-maroon hover:underline"
              >
                {tCta("directions")}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {t("galleryTitle")}
          </h2>
          <p className="mt-2 text-gray-600">{t("galleryDesc")}</p>
        </div>
        <GalleryGrid />
        <div className="mt-8 text-center">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 rounded-xl bg-maroon px-6 py-3 text-sm font-semibold text-white hover:bg-maroon-dark"
          >
            {locale === "ta" ? "மேலும் படங்கள்" : "View Full Gallery"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

