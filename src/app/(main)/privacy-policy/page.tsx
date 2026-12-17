import InfoCard from '@/components/general/infocard'
import SectionHeader from '@/components/general/sectionHeader'
import { privacyPageContent, privacyPageFooterCards } from '@/utils/constant'
import { FRONTEND_URL } from '@/utils/endpoints';
import { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL(FRONTEND_URL),

  title:
    "Privacy Policy | Cosmogenix Skin & Hair Clinic",

  description:
    "Learn how Cosmogenix protects your personal information, consultation details, and skincare journey with transparent privacy practices and secure patient care standards.",

  keywords: [
    "Cosmogenix privacy policy",
    "privacy policy skincare clinic",
    "patient data protection",
    "skin clinic privacy",
    "hair clinic privacy",
    "Cosmogenix legal",
    "secure skincare consultations",
    "patient confidentiality",
    "Dr. Karan Nagar clinic",
    "Greater Noida skin clinic",
    "website privacy policy",
  ],

  alternates: {
    canonical: `${FRONTEND_URL}/privacy-policy`,
  },

  openGraph: {
    title:
      "Privacy Policy | Cosmogenix Skin & Hair Clinic",

    description:
      "Read the Cosmogenix privacy policy and understand how your information is protected with care, transparency, and security.",

    url: `${FRONTEND_URL}/privacy-policy`,

    siteName: "Cosmogenix",

    type: "website",

    locale: "en_US",

    images: [
      {
        url: `${FRONTEND_URL}/assets/banner.png`,
        width: 1200,
        height: 630,
        alt: "Cosmogenix Privacy Policy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Privacy Policy | Cosmogenix Skin & Hair Clinic",

    description:
      "Explore how Cosmogenix handles patient information, consultations, and personal data with confidentiality and care.",

    images: [`${FRONTEND_URL}/assets/banner.png`],
  },

  robots: {
    index: true,
    follow: true,
  },
};

function page() {
  return (
    <div className='max-w-7xl mx-auto lg:my-10 my-6 px-4 md:px-6 lg:px-8'>
        <SectionHeader title='Your Privacy matters'/>
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:my-10 my-4 gap-6 items-stretch">
          <div className="col-span-3 flex bg-[#fbf6f1] w-full h-full border border-[#e8dfd7] shadow-sm rounded-2xl p-6 ">
            <div className="grid grid-cols-1 my-6 gap-10">
              {privacyPageContent.map((item, index) => (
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
        <div className="grid  col-span-2  bg-[#fbf6f1] w-full h-full border border-[#e8dfd7] shadow-sm rounded-2xl p-6 grid-cols-1 lg:grid-cols-3 lg:my-10 my-4 gap-6 items-stretch">
          {privacyPageFooterCards.map((item, index) => (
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
  )
}

export default page