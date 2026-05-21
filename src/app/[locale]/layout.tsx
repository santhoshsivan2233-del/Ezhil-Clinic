import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Inter, Noto_Sans_Tamil } from "next/font/google";
import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { clinic, seoKeywords } from "@/config/clinic";
import { getTranslations } from "next-intl/server";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoTamil = Noto_Sans_Tamil({
  subsets: ["tamil"],
  variable: "--font-noto-tamil",
  weight: ["400", "600", "700"],
  display: "swap",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  const title = t("title");
  const description = t("description");

  return {
    metadataBase: new URL(clinic.siteUrl),
    title: {
      default: title,
      template: `%s | ${clinic.name}`,
    },
    description,
    keywords: seoKeywords,
    authors: [{ name: clinic.doctor.name }],
    creator: clinic.name,
    category: "healthcare",
    alternates: {
      canonical: `${clinic.siteUrl}/${locale}`,
      languages: {
        en: `${clinic.siteUrl}/en`,
        ta: `${clinic.siteUrl}/ta`,
        "x-default": `${clinic.siteUrl}/en`,
      },
    },
    openGraph: {
      title,
      description,
      url: `${clinic.siteUrl}/${locale}`,
      siteName: clinic.name,
      locale: locale === "ta" ? "ta_IN" : "en_IN",
      type: "website",
      images: [
        {
          url: "/images/clinic-exterior.webp",
          width: 1400,
          height: 1050,
          alt: "Ezhil Clinic Saibaba Colony Coimbatore",
        },
        {
          url: "/images/doctor.webp",
          width: 900,
          height: 1125,
          alt: "Dr. M. Selvaraj child specialist",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/clinic-exterior.webp"],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [{ url: "/icon.png?v=5", sizes: "48x48", type: "image/png" }],
      apple: [{ url: "/apple-icon.png?v=5", sizes: "180x180", type: "image/png" }],
      shortcut: "/icon.png?v=5",
    },
    other: {
      "geo.region": "IN-TN",
      "geo.placename": "Coimbatore",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const t = await getTranslations({ locale, namespace: "cta" });

  return (
    <html lang={locale} className={`${inter.variable} ${notoTamil.variable} h-full`}>
      <head>
        <link rel="icon" href="/icon.png?v=5" type="image/png" sizes="48x48" />
        <link rel="apple-touch-icon" href="/apple-icon.png?v=5" sizes="180x180" />
        <link
          rel="preload"
          href="/images/clinic-exterior.webp"
          as="image"
          type="image/webp"
          fetchPriority="high"
        />
      </head>
      <body className="flex min-h-full flex-col antialiased">
        <NextIntlClientProvider messages={messages}>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton label={t("whatsapp")} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
