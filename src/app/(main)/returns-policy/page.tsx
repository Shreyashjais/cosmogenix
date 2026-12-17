import InfoCard from '@/components/general/infocard'
import SectionHeader from '@/components/general/sectionHeader'
import {  returnsPolicyContent, returnsPolicyFooterCards } from '@/utils/constant'
import { FRONTEND_URL } from '@/utils/endpoints';
import { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL(FRONTEND_URL),

  title:
    "Returns & Refund Policy | Cosmogenix Luxury Skincare",

  description:
    "Read the Cosmogenix returns and refund policy for skincare and haircare products. Learn about eligibility, damaged items, refunds, replacements, and customer support guidelines.",

  keywords: [
    "Cosmogenix return policy",
    "Cosmogenix refund policy",
    "skincare refund policy",
    "haircare return policy",
    "beauty product returns",
    "Cosmogenix customer support",
    "premium skincare products",
    "refund skincare products",
    "return luxury beauty products",
    "Dr. Karan Nagar products",
    "Cosmogenix policies",
  ],

  alternates: {
    canonical: `${FRONTEND_URL}/returns-policy`,
  },

  openGraph: {
    title:
      "Returns & Refund Policy | Cosmogenix Luxury Skincare",

    description:
      "Understand Cosmogenix policies regarding returns, refunds, replacements, and customer support for premium skincare and haircare products.",

    url: `${FRONTEND_URL}/returns-policy`,

    siteName: "Cosmogenix",

    type: "website",

    locale: "en_US",

    images: [
      {
        url: `${FRONTEND_URL}/assets/banner.png`,
        width: 1200,
        height: 630,
        alt: "Cosmogenix Returns Policy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Returns & Refund Policy | Cosmogenix Luxury Skincare",

    description:
      "Learn more about Cosmogenix returns, refunds, replacements, and customer support policies.",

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
        <SectionHeader title='Returns Policy'/>
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:my-10 my-4 gap-6 items-stretch">
          <div className="col-span-3 flex bg-[#fbf6f1] w-full h-full border border-[#e8dfd7] shadow-sm rounded-2xl p-6 ">
            <div className="grid grid-cols-1 my-6 gap-10">
              {returnsPolicyContent.map((item, index) => (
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
          {returnsPolicyFooterCards.map((item, index) => (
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