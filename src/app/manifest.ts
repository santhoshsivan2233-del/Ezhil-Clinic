import type { MetadataRoute } from "next";
import { clinic } from "@/config/clinic";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: clinic.name,
    short_name: "Ezhil Clinic",
    description: clinic.tagline,
    start_url: "/en",
    display: "standalone",
    background_color: "#f8f7f5",
    theme_color: "#8b1538",
    lang: "en-IN",
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
