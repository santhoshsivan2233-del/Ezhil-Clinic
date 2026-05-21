import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/page-metadata";
import { clinic } from "@/config/clinic";
import { JsonLd } from "@/components/JsonLd";
import type { LucideIcon } from "lucide-react";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, "contact", "/contact");
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const isTa = locale === "ta";

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <JsonLd locale={locale} />
      <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
        {t("title")}
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-gray-600">{t("subtitle")}</p>

      <div className="mt-10 grid gap-8 lg:grid-cols-2">
        <div className="space-y-6">
          <ContactCard
            icon={Phone}
            label={t("phone")}
            value={clinic.phoneDisplay}
            href={`tel:${clinic.phone}`}
          />
          <ContactCard
            icon={MessageCircle}
            label="WhatsApp"
            value={clinic.phoneDisplay}
            href={`https://wa.me/${clinic.whatsapp}`}
            external
          />
          <ContactCard
            icon={Mail}
            label={t("email")}
            value={clinic.email}
            href={`mailto:${clinic.email}`}
          />
          <ContactCard
            icon={MapPin}
            label={t("address")}
            value={isTa ? clinic.addressTamil : clinic.address}
            href={clinic.mapUrl}
            external
          />
          <ContactCard
            icon={Clock}
            label={t("hours")}
            value={isTa ? clinic.hoursTamil : clinic.hours}
          />
        </div>

        <div className="overflow-hidden rounded-2xl shadow-lg ring-1 ring-gray-200">
          <iframe
            title={t("map")}
            src={clinic.mapEmbed}
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="min-h-[400px] w-full"
          />
        </div>
      </div>
    </div>
  );
}

function ContactCard({
  icon: Icon,
  label,
  value,
  href,
  external,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  const content = (
    <div className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-maroon/10 text-maroon">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-sm font-semibold text-gray-500">{label}</p>
        <p className="mt-1 font-medium text-gray-900">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className="block transition hover:ring-2 hover:ring-maroon/20 rounded-2xl"
      >
        {content}
      </a>
    );
  }
  return content;
}
