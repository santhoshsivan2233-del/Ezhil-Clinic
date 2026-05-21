"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Menu, X, Phone } from "lucide-react";
import { clinic } from "@/config/clinic";
import { LanguageSwitcher } from "./LanguageSwitcher";

const navItems = [
  { href: "/", key: "home" },
  { href: "/services", key: "services" },
  { href: "/about", key: "about" },
  { href: "/gallery", key: "gallery" },
  { href: "/contact", key: "contact" },
] as const;

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const clinicName = locale === "ta" ? clinic.nameTamil : clinic.name;

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-3"
          aria-label={clinicName}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-building.png?v=4"
            alt="Ezhil Clinic building"
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 rounded-lg object-cover bg-slate-200 ring-2 ring-maroon/50 shadow-sm"
            decoding="async"
            onError={(e) => {
              const el = e.currentTarget;
              if (!el.src.includes("logo.png")) {
                el.src = "/images/logo.png?v=4";
              }
            }}
          />
          <div className="min-w-0 flex flex-col">
            <span className="truncate text-lg font-bold tracking-tight text-maroon sm:text-xl">
              {clinicName}
            </span>
            <span className="truncate text-[10px] font-medium uppercase tracking-wider text-slate-brand sm:text-xs">
              {locale === "ta" ? clinic.taglineTamil : clinic.tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-maroon text-white"
                    : "text-gray-700 hover:bg-gray-100 hover:text-maroon"
                }`}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <a
            href={`tel:${clinic.phone}`}
            className="hidden items-center gap-1.5 rounded-lg bg-maroon px-3 py-2 text-sm font-semibold text-white transition hover:bg-maroon-dark sm:inline-flex"
          >
            <Phone className="h-4 w-4" />
            {clinic.phoneDisplay}
          </a>
          <button
            type="button"
            className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-gray-100 bg-white px-4 py-3 md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-gray-800 hover:bg-gray-50"
            >
              {t(item.key)}
            </Link>
          ))}
          <a
            href={`tel:${clinic.phone}`}
            className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-maroon px-4 py-3 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4" />
            {clinic.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
