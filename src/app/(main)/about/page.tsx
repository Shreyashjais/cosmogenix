import AboutHero from "@/components/about/aboutHero";
import AboutStats from "@/components/about/aboutStats";
import FounderSection from "@/components/about/founderSection";
import WhyChooseCosmogenix from "@/components/about/whyChooseCosmogenix";
import ClinicExperience from "@/components/about/clinicExperience";
import AppointmentCTA from "@/components/general/ctaSection";
import { FRONTEND_URL } from "@/utils/endpoints";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(FRONTEND_URL),

  title:
    "About Cosmogenix | Luxury Skin & Hair Care by Dr. Karan Nagar",

  description:
    "Discover Cosmogenix — a premium skin and hair care destination led by Dr. Karan Nagar in Greater Noida. Experience science-backed treatments, refined aesthetics, and personalized skincare designed for modern beauty and confidence.",

  keywords: [
    "Cosmogenix",
    "Dr. Karan Nagar",
    "skin specialist in Greater Noida",
    "hair specialist in Greater Noida",
    "luxury skincare clinic",
    "premium skin clinic",
    "hair treatment clinic",
    "advanced skincare",
    "science backed skincare",
    "aesthetic skin treatments",
    "skin and hair clinic",
    "skin doctor Greater Noida",
    "hair care treatments",
    "anti aging skincare",
    "acne treatment Greater Noida",
  ],

  alternates: {
    canonical: `${FRONTEND_URL}/about`,
  },

  openGraph: {
    title:
      "About Cosmogenix | Luxury Skin & Hair Care by Dr. Karan Nagar",

    description:
      "Explore the philosophy behind Cosmogenix — where advanced skin and hair care meets refined luxury, personalized treatments, and science-led beauty.",

    url: `${FRONTEND_URL}/about`,

    siteName: "Cosmogenix",

    type: "website",

    locale: "en_US",

    images: [
      {
        url: `${FRONTEND_URL}/assets/banner.png`,
        width: 1200,
        height: 630,
        alt: "About Cosmogenix",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "About Cosmogenix | Luxury Skin & Hair Care by Dr. Karan Nagar",

    description:
      "Learn more about Cosmogenix — a premium destination for advanced skin and hair treatments in Greater Noida.",

    images: [`${FRONTEND_URL}/assets/banner.png`],
  },

  robots: {
    index: true,
    follow: true,
  },
};

function Page() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-24">
      <AboutHero />
      <AboutStats />
      <FounderSection />
      <WhyChooseCosmogenix />
      <ClinicExperience />
      <AppointmentCTA />
    </div>
  );
}

export default Page;
