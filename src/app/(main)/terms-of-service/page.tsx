import InfoCard from "@/components/general/infocard";
import SectionHeader from "@/components/general/sectionHeader";
import {
  termsOfServiceContent,
  termsOfServiceFooterCards,
} from "@/utils/constant";
import { FRONTEND_URL } from "@/utils/endpoints";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(FRONTEND_URL),

  title:
    "Terms of Service | Cosmogenix Skin & Hair Clinic",

  description:
    "Read the Cosmogenix Terms of Service to understand the policies, conditions, responsibilities, and guidelines related to our skincare products, treatments, consultations, and website usage.",

  keywords: [
    "Cosmogenix terms of service",
    "Cosmogenix terms and conditions",
    "skin clinic legal policies",
    "hair clinic terms",
    "Cosmogenix policies",
    "beauty clinic terms",
    "website terms and conditions",
    "skincare product policies",
    "Dr. Karan Nagar clinic",
    "luxury skincare clinic",
    "Cosmogenix legal",
  ],

  alternates: {
    canonical: `${FRONTEND_URL}/terms-of-service`,
  },

  openGraph: {
    title:
      "Terms of Service | Cosmogenix Skin & Hair Clinic",

    description:
      "Review the Cosmogenix terms, policies, and service conditions for skincare products, treatments, and consultations.",

    url: `${FRONTEND_URL}/terms-of-service`,

    siteName: "Cosmogenix",

    type: "website",

    locale: "en_US",

    images: [
      {
        url: `${FRONTEND_URL}/assets/banner.png`,
        width: 1200,
        height: 630,
        alt: "Cosmogenix Terms of Service",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Terms of Service | Cosmogenix Skin & Hair Clinic",

    description:
      "Read the Cosmogenix Terms of Service for policies, consultations, skincare products, and website usage guidelines.",

    images: [`${FRONTEND_URL}/assets/banner.png`],
  },

  robots: {
    index: true,
    follow: true,
  },
};

function page() {
  return (
    <div className="max-w-7xl mx-auto lg:my-10 my-6 px-4 md:px-6 lg:px-8">
      <SectionHeader title="Terms of Service" />
      <div className="grid grid-cols-1 lg:grid-cols-3 lg:my-10 my-4 gap-6 items-stretch">
        <div className="col-span-3 flex bg-[#fbf6f1] w-full h-full border border-[#e8dfd7] shadow-sm rounded-2xl p-6 ">
          <div className="grid grid-cols-1 my-6 gap-10">
            {termsOfServiceContent.map((item, index) => (
              <InfoCard
                key={index}
                index={index}
                icon={item.icon}
                title={item.title}
                height={50}
                description={item.subtitle}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="grid col-span-2 bg-[#fbf6f1] w-full h-full border border-[#e8dfd7] shadow-sm rounded-2xl p-6 grid-cols-1 lg:grid-cols-3 lg:my-10 my-4 gap-6 items-stretch">
        {termsOfServiceFooterCards.map((item, index) => (
          <InfoCard
            key={index}
            index={index}
            icon={item.icon}
            title={item.title}
            height={50}
            description={item.subtitle}
          />
        ))}
      </div>
    </div>
  );
}

export default page;
