import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/page-metadata";
import { clinic } from "@/config/clinic";
import { ClinicImage } from "@/components/ClinicImage";
import { Link } from "@/i18n/navigation";
import { CheckCircle, Phone } from "lucide-react";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildPageMetadata(locale, "about", "/about");
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");
  const tCta = await getTranslations("cta");
  const isTa = locale === "ta";

  const whyKeys = ["why1", "why2", "why3", "why4"] as const;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="grid items-start gap-10 lg:grid-cols-2">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-2xl shadow-xl ring-1 ring-gray-200 lg:mx-0">
          <ClinicImage
            src="/images/doctor.webp"
            alt={
              isTa
                ? "டாக்டர். மு. செல்வராஜ் M.D. Paed D.C.H. குழந்தை மருத்துவ நிபுணர் எழில் மருத்துவமனை"
                : "Dr. M. Selvaraj MD Paed DCH child specialist at Ezhil Clinic Coimbatore"
            }
            blurKey="doctor"
            fill
            priority
            className="object-cover object-top"
            sizes="(max-width: 1024px) 100vw, 400px"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            {t("title")}
          </h1>
          <p className="mt-2 text-lg font-medium text-maroon">
            {isTa ? clinic.doctor.nameTamil : clinic.doctor.name}
          </p>
          <p className="text-gray-600">
            {isTa ? clinic.doctor.credentialsTamil : clinic.doctor.credentials}
          </p>
          <p className="mt-6 text-gray-700 leading-relaxed">{t("bio1")}</p>
          <p className="mt-4 text-gray-700 leading-relaxed">{t("bio2")}</p>
          <p className="mt-4 text-gray-700 leading-relaxed">{t("bio3")}</p>
          <a
            href={`tel:${clinic.phone}`}
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-maroon px-5 py-3 text-sm font-semibold text-white hover:bg-maroon-dark"
          >
            <Phone className="h-4 w-4" />
            {tCta("call")} — {clinic.phoneDisplay}
          </a>
        </div>
      </div>

      <section className="mt-16 rounded-2xl bg-maroon/5 p-8">
        <h2 className="text-xl font-bold text-gray-900">{t("whyTitle")}</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {whyKeys.map((key) => (
            <li key={key} className="flex items-start gap-3">
              <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-maroon" />
              <span className="text-gray-700">{t(key)}</span>
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className="mt-8 inline-block text-sm font-semibold text-maroon hover:underline"
        >
          {isTa ? "தொடர்பு பக்கத்திற்கு →" : "Go to Contact →"}
        </Link>
      </section>
    </div>
  );
}
