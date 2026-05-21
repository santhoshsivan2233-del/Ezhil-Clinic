"use client";

import { useTranslations, useLocale } from "next-intl";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { clinic } from "@/config/clinic";
import { ClinicImage } from "./ClinicImage";

export function Hero() {
  const t = useTranslations("home");
  const tCta = useTranslations("cta");
  const locale = useLocale();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-cream to-gray-100">
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-16">
        <div>
          <p className="mb-2 inline-block rounded-full bg-maroon/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-maroon">
            {locale === "ta" ? clinic.nameTamil : clinic.name}
          </p>
          <h1 className="text-3xl font-bold leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
            {t("heroTitle")}
          </h1>
          <p className="mt-4 text-lg text-gray-600">{t("heroSubtitle")}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`tel:${clinic.phone}`}
              className="inline-flex items-center gap-2 rounded-xl bg-maroon px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-maroon-dark"
            >
              <Phone className="h-4 w-4" aria-hidden />
              {tCta("call")}
            </a>
            <a
              href={`https://wa.me/${clinic.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-[#25D366] bg-white px-5 py-3 text-sm font-semibold text-[#128C7E] transition hover:bg-green-50"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              {tCta("whatsapp")}
            </a>
            <a
              href={clinic.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border-2 border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-800 transition hover:border-maroon hover:text-maroon"
            >
              <MapPin className="h-4 w-4" aria-hidden />
              {tCta("directions")}
            </a>
          </div>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl ring-1 ring-gray-200">
          <ClinicImage
            src="/images/clinic-exterior.webp"
            alt="Ezhil Clinic exterior building Saibaba Colony Coimbatore child health skin care"
            blurKey="clinic-exterior"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 560px"
          />
        </div>
      </div>
    </section>
  );
}
