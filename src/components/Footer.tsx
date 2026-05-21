"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link } from "@/i18n/navigation";
import { clinic } from "@/config/clinic";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Footer() {
  const t = useTranslations("footer");
  const tNav = useTranslations("nav");
  const locale = useLocale();
  const isTa = locale === "ta";

  return (
    <footer className="mt-auto border-t border-gray-200 bg-slate-brand text-gray-100">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="text-xl font-bold text-white">
            {isTa ? clinic.nameTamil : clinic.name}
          </p>
          <p className="mt-2 text-sm text-gray-300">{t("tagline")}</p>
          <p className="mt-4 text-xs text-gray-400">{t("closed")}</p>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-300">
            {tNav("contact")}
          </p>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {isTa ? clinic.addressTamil : clinic.address}
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 shrink-0 text-accent" />
              <a href={`tel:${clinic.phone}`} className="hover:text-white">
                {clinic.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 shrink-0 text-accent" />
              <a href={`mailto:${clinic.email}`} className="hover:text-white">
                {clinic.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              {isTa ? clinic.hoursTamil : clinic.hours}
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-300">
            Quick Links
          </p>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/services" className="text-gray-300 hover:text-white">
                {tNav("services")}
              </Link>
            </li>
            <li>
              <Link href="/about" className="text-gray-300 hover:text-white">
                {tNav("about")}
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="text-gray-300 hover:text-white">
                {tNav("gallery")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="text-gray-300 hover:text-white">
                {tNav("contact")}
              </Link>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-600 px-4 py-4 text-center text-xs text-gray-400">
        © {new Date().getFullYear()} {clinic.name}. {t("rights")}
      </div>
    </footer>
  );
}
