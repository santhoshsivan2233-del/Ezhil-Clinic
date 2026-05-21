"use client";

import Image from "next/image";
import { imageBlurs } from "@/config/clinic";

type ClinicImageProps = {
  src: string;
  alt: string;
  fill?: boolean;
  className?: string;
  priority?: boolean;
  sizes?: string;
  blurKey?: string;
};

export function ClinicImage({
  src,
  alt,
  fill,
  className = "",
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  blurKey,
}: ClinicImageProps) {
  const blurDataURL = blurKey ? imageBlurs[blurKey] : undefined;

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      sizes={sizes}
      placeholder={blurDataURL ? "blur" : "empty"}
      blurDataURL={blurDataURL}
      className={className}
      {...(fill ? {} : { width: 800, height: 600 })}
    />
  );
}
