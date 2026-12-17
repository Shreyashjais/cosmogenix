import AppointmentCTA from "@/components/general/ctaSection";
import SectionHeader from "@/components/general/sectionHeader";
import GoogleReviews from "@/components/reviews/googleReviews";
import PatientStories from "@/components/reviews/patientStories";
import PlatformRating from "@/components/reviews/platformRating";
import { FRONTEND_URL } from "@/utils/endpoints";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(FRONTEND_URL),

  title:
    "Patient Reviews & Testimonials | Cosmogenix by Dr. Karan Nagar",

  description:
    "Explore real patient experiences and trusted reviews for Cosmogenix by Dr. Karan Nagar. Discover why clients across Greater Noida trust our advanced skin and hair treatments, luxury care, and personalized approach.",

  keywords: [
    "Cosmogenix reviews",
    "Dr. Karan Nagar reviews",
    "skin clinic reviews",
    "hair clinic testimonials",
    "patient stories",
    "Google reviews skin clinic",
    "luxury skincare clinic reviews",
    "Greater Noida skin specialist",
    "hair treatment reviews",
    "aesthetic clinic testimonials",
    "Cosmogenix patient experiences",
    "best skin clinic Greater Noida",
  ],

  alternates: {
    canonical: `${FRONTEND_URL}/reviews`,
  },

  openGraph: {
    title:
      "Patient Reviews & Testimonials | Cosmogenix by Dr. Karan Nagar",

    description:
      "Read trusted patient reviews and success stories from Cosmogenix — where advanced skin and hair care meets refined patient experiences.",

    url: `${FRONTEND_URL}/reviews`,

    siteName: "Cosmogenix",

    type: "website",

    locale: "en_US",

    images: [
      {
        url: `${FRONTEND_URL}/assets/banner.png`,
        width: 1200,
        height: 630,
        alt: "Cosmogenix Patient Reviews",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Patient Reviews & Testimonials | Cosmogenix by Dr. Karan Nagar",

    description:
      "Discover real patient stories, Google reviews, and trusted experiences from Cosmogenix skin and hair clinic.",

    images: [`${FRONTEND_URL}/assets/banner.png`],
  },

  robots: {
    index: true,
    follow: true,
  },
};

function page() {
  return (
    <div className="max-w-7xl mx-auto lg:my-14 my-6 px-4 md:px-6 lg:px-8">
      <SectionHeader title="LOVED BY THOUSANDS" />
      <PlatformRating/>
      <GoogleReviews/>
      <PatientStories/>
      <AppointmentCTA/>
    </div>
  );
}

export default page;
