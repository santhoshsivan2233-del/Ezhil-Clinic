import { clinic, seoKeywords } from "@/config/clinic";

export function getLocalBusinessJsonLd(locale: string) {
  const isTa = locale === "ta";
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    name: isTa ? clinic.nameTamil : clinic.name,
    alternateName: isTa ? clinic.name : clinic.nameTamil,
    description: isTa ? clinic.taglineTamil : clinic.tagline,
    url: clinic.siteUrl,
    telephone: clinic.phone,
    email: clinic.email,
    image: [
      `${clinic.siteUrl}/images/clinic-exterior.webp`,
      `${clinic.siteUrl}/images/doctor.webp`,
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "1A, Sriram Layout Rd, opp. Bharat Gas",
      addressLocality: "Saibaba Colony, Coimbatore",
      addressRegion: "Tamil Nadu",
      postalCode: "641011",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 11.0285,
      longitude: 76.9458,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "10:30",
        closes: "13:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "17:30",
        closes: "22:00",
      },
    ],
    medicalSpecialty: [
      "Pediatrics",
      "Dermatology",
      "Vaccination",
      "SkinCare",
    ],
    keywords: seoKeywords.join(", "),
    physician: {
      "@type": "Physician",
      name: clinic.doctor.name,
      medicalSpecialty: "Pediatrics",
    },
  };
}
