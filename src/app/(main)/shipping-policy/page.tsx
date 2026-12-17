import InfoCard from '@/components/general/infocard'
import SectionHeader from '@/components/general/sectionHeader'
import { shippingPolicyContent, shippingPolicyFooterCards } from '@/utils/constant'
import { FRONTEND_URL } from '@/utils/endpoints';
import { Metadata } from 'next';
export const metadata: Metadata = {
  metadataBase: new URL(FRONTEND_URL),

  title:
    "Shipping Policy | Cosmogenix Luxury Skincare",

  description:
    "Read the Cosmogenix shipping policy for skincare and haircare products. Learn about delivery timelines, shipping methods, order processing, tracking, and customer support.",

  keywords: [
    "Cosmogenix shipping policy",
    "skincare shipping policy",
    "haircare product delivery",
    "Cosmogenix delivery",
    "premium skincare shipping",
    "shipping beauty products",
    "Cosmogenix orders",
    "delivery timelines",
    "luxury skincare India",
    "Cosmogenix customer support",
    "Dr. Karan Nagar products",
  ],

  alternates: {
    canonical: `${FRONTEND_URL}/shipping-policy`,
  },

  openGraph: {
    title:
      "Shipping Policy | Cosmogenix Luxury Skincare",

    description:
      "Explore Cosmogenix shipping timelines, delivery details, order processing, and customer support information.",

    url: `${FRONTEND_URL}/shipping-policy`,

    siteName: "Cosmogenix",

    type: "website",

    locale: "en_US",

    images: [
      {
        url: `${FRONTEND_URL}/assets/banner.png`,
        width: 1200,
        height: 630,
        alt: "Cosmogenix Shipping Policy",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Shipping Policy | Cosmogenix Luxury Skincare",

    description:
      "Read Cosmogenix shipping information including delivery timelines, order tracking, and customer support.",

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
        <SectionHeader title='Shipping Policy'/>
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:my-10 my-4 gap-6 items-stretch">
          <div className="col-span-3 flex bg-[#fbf6f1] w-full h-full border border-[#e8dfd7] shadow-sm rounded-2xl p-6 ">
            <div className="grid grid-cols-1 my-6 gap-10">
              {shippingPolicyContent.map((item, index) => (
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
          {shippingPolicyFooterCards.map((item, index) => (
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