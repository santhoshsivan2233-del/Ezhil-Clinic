import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { clinic } from "@/config/clinic";
import { ClinicImage } from "./ClinicImage";
import { ArrowRight, Award } from "lucide-react";

export async function DoctorSection({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "about" });
  const tCta = await getTranslations({ locale, namespace: "cta" });
  const isTa = locale === "ta";

  return (
    <section className="bg-white py-16">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl shadow-2xl ring-1 ring-gray-200 lg:order-2 lg:mx-0">
          <ClinicImage
            src="/images/doctor.webp"
            alt={
              isTa
                ? "டாக்டர். மு. செல்வராஜ் M.D. Paed D.C.H. குழந்தை மருத்துவ நிபுணர் எழில் மருத்துவமனை கோயம்புத்தூர்"
                : "Dr. M. Selvaraj MD Paed DCH child specialist Ezhil Clinic Coimbatore"
            }
            blurKey="doctor"
            fill
            className="object-cover object-top"
            sizes="(max-width: 1024px) 90vw, 420px"
          />
        </div>
        <div className="lg:order-1">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-maroon/10 px-3 py-1 text-xs font-semibold text-maroon">
            <Award className="h-4 w-4" aria-hidden />
            {isTa ? "குழந்தை மருத்துவ நிபுணர்" : "Child Specialist"}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            {t("title")}
          </h2>
          <p className="mt-2 text-lg font-semibold text-maroon">
            {isTa ? clinic.doctor.nameTamil : clinic.doctor.name}
          </p>
          <p className="text-gray-600">
            {isTa ? clinic.doctor.credentialsTamil : clinic.doctor.credentials}
          </p>
          <p className="mt-5 leading-relaxed text-gray-700">{t("bio1")}</p>
          <p className="mt-3 leading-relaxed text-gray-700">{t("bio2")}</p>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-maroon px-5 py-3 text-sm font-semibold text-white transition hover:bg-maroon-dark"
          >
            {tCta("meetDoctor")}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
