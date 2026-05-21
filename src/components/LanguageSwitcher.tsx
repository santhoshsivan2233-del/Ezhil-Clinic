"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const switchLocale = (next: "en" | "ta") => {
    router.replace(pathname, { locale: next });
  };

  return (
    <div className="flex rounded-lg border border-gray-200 bg-gray-50 p-0.5 text-xs font-semibold">
      <button
        type="button"
        onClick={() => switchLocale("en")}
        className={`rounded-md px-2.5 py-1.5 transition ${
          locale === "en"
            ? "bg-white text-maroon shadow-sm"
            : "text-gray-600 hover:text-maroon"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => switchLocale("ta")}
        className={`rounded-md px-2.5 py-1.5 transition ${
          locale === "ta"
            ? "bg-white text-maroon shadow-sm"
            : "text-gray-600 hover:text-maroon"
        }`}
      >
        தமிழ்
      </button>
    </div>
  );
}
