"use client";

import { useLocale } from "next-intl";
import { galleryImages } from "@/config/clinic";
import { ClinicImage } from "./ClinicImage";

export function GalleryGrid({ limit }: { limit?: number }) {
  const locale = useLocale();
  const images = limit ? galleryImages.slice(0, limit) : galleryImages;

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {images.map((img, index) => (
        <figure
          key={img.src}
          className="group overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-gray-100 transition hover:shadow-lg"
        >
          <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
            <ClinicImage
              src={img.src}
              alt={locale === "ta" ? img.altTa : img.altEn}
              blurKey={img.blurKey}
              fill
              priority={index < 2 && !limit}
              className="object-cover transition duration-500 group-hover:scale-[1.03]"
              sizes={
                limit
                  ? "(max-width: 640px) 100vw, 33vw"
                  : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              }
            />
          </div>
          <figcaption className="border-t border-gray-50 px-4 py-3 text-sm font-semibold text-gray-800">
            {locale === "ta" ? img.captionTa : img.captionEn}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
