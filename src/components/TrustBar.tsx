"use client";

import { useTranslations } from "next-intl";
import { Shield, Syringe, Sparkles, Clock } from "lucide-react";

const icons = [Shield, Syringe, Sparkles, Clock];
const keys = ["trust1", "trust2", "trust3", "trust4"] as const;

export function TrustBar() {
  const t = useTranslations("home");

  return (
    <section className="border-y border-gray-200 bg-white py-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4">
        {keys.map((key, i) => {
          const Icon = icons[i];
          return (
            <div
              key={key}
              className="flex flex-col items-center gap-2 rounded-xl p-3 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-maroon/10 text-maroon">
                <Icon className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium text-gray-800">{t(key)}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
