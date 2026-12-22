import AppointmentCTA from "@/components/general/ctaSection";
import ServiceListing from "@/components/services/serviceListing";
import { FRONTEND_URL } from "@/utils/endpoints";
import { Metadata } from "next";
export const metadata: Metadata = {
  metadataBase: new URL(FRONTEND_URL),

  title:
    "Skin, Hair & Aesthetic Treatments | Cosmogenix",

  description:
    "Explore advanced skin, hair, and aesthetic treatments at Cosmogenix by Dr. Karan Nagar in Greater Noida. Discover personalized care, science-backed procedures, and luxury clinical experiences designed for modern beauty and confidence.",

  keywords: [
    "Cosmogenix treatments",
    "skin treatments Greater Noida",
    "hair treatments Greater Noida",
    "laser treatments",
    "aesthetic clinic services",
    "skin clinic services",
    "hair clinic services",
    "advanced skincare treatments",
    "anti aging treatments",
    "acne treatment",
    "hair restoration treatments",
    "premium skin clinic",
    "Dr. Karan Nagar",
    "luxury aesthetic treatments",
  ],

  alternates: {
    canonical: `${FRONTEND_URL}/treatments`,
  },

  openGraph: {
    title:
      "Skin, Hair & Aesthetic Treatments | Cosmogenix",

    description:
      "Discover premium skin, hair, laser, and aesthetic treatments at Cosmogenix — where advanced care meets refined clinical luxury.",

    url: `${FRONTEND_URL}/treatments`,

    siteName: "Cosmogenix",

    type: "website",

    locale: "en_US",

    images: [
      {
        url: `${FRONTEND_URL}/assets/services/service1/thumbnail.png`,
        width: 1200,
        height: 630,
        alt: "Cosmogenix Services",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Skin, Hair & Aesthetic Treatments | Cosmogenix",

    description:
      "Explore advanced skincare, haircare, laser, and aesthetic treatments by Dr. Karan Nagar at Cosmogenix.",

    images: [`${FRONTEND_URL}/assets/services/service1/thumbnail.png`],
  },

  robots: {
    index: true,
    follow: true,
  },
};
function page() {
  return (
    <div>
      <ServiceListing
        title="Treatments"
        href="/treatments"
        searchPlaceholder="Search for skin, hair and laser treatments..."
      />
      <div className="max-w-7xl mx-auto">
        <AppointmentCTA />
      </div>
    </div>
  );
}

export default page;
