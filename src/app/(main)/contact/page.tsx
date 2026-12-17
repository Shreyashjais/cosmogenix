import LocationGallery from "@/components/contact/locationGallery";
import ClinicInfoCard from "@/components/contact/clinicInfoCard";
import WhyChooseClinic from "@/components/contact/whyChooseClinic";
import { FRONTEND_URL } from "@/utils/endpoints";
import { Metadata } from "next";
export const metadata: Metadata = {
  metadataBase: new URL(FRONTEND_URL),

  title:
    "Contact Cosmogenix | Skin & Hair Clinic in Greater Noida",

  description:
    "Connect with Cosmogenix by Dr. Karan Nagar in Greater Noida. Visit our premium skin and hair clinic for personalized consultations, advanced treatments, and luxury skincare experiences.",

  keywords: [
    "Cosmogenix contact",
    "Dr. Karan Nagar clinic",
    "skin clinic Greater Noida",
    "hair clinic Greater Noida",
    "luxury skincare clinic",
    "contact skin specialist",
    "hair specialist Greater Noida",
    "book skin consultation",
    "advanced skincare clinic",
    "aesthetic clinic Greater Noida",
    "skin doctor near me",
    "premium hair treatment clinic",
  ],

  alternates: {
    canonical: `${FRONTEND_URL}/contact`,
  },

  openGraph: {
    title:
      "Contact Cosmogenix | Skin & Hair Clinic in Greater Noida",

    description:
      "Reach out to Cosmogenix for expert skin and hair consultations, personalized care, and premium aesthetic experiences.",

    url: `${FRONTEND_URL}/contact`,

    siteName: "Cosmogenix",

    type: "website",

    locale: "en_US",

    images: [
      {
        url: `${FRONTEND_URL}/assets/location/clinic1.png`,
        width: 1200,
        height: 630,
        alt: "Cosmogenix Clinic Contact",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Contact Cosmogenix | Skin & Hair Clinic in Greater Noida",

    description:
      "Book consultations and connect with Dr. Karan Nagar at Cosmogenix for advanced skin and hair treatments.",

    images: [`${FRONTEND_URL}/assets/location/clinic1.png`],
  },

  robots: {
    index: true,
    follow: true,
  },
};

function Page() {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 my-6 lg:my-10">
      <section>
        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <LocationGallery />
          </div>

          <div>
            <ClinicInfoCard />
          </div>
        </div>
        <WhyChooseClinic />
      </section>
    </div>
  );
}

export default Page;
