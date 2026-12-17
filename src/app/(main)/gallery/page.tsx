import GalleryContainer from '@/components/gallery/galleryContainer'
import { FRONTEND_URL } from '@/utils/endpoints';
import { Metadata } from 'next';
export const metadata: Metadata = {
  metadataBase: new URL(FRONTEND_URL),

  title:
    "Gallery | Cosmogenix Skin & Hair Clinic by Dr. Karan Nagar",

  description:
    "Explore the Cosmogenix gallery featuring premium clinic interiors, advanced skin and hair treatments, aesthetic transformations, and the refined experience curated by Dr. Karan Nagar in Greater Noida.",

  keywords: [
    "Cosmogenix gallery",
    "skin clinic gallery",
    "hair clinic gallery",
    "Dr. Karan Nagar",
    "luxury skincare clinic",
    "aesthetic clinic photos",
    "skin treatment results",
    "hair treatment gallery",
    "clinic interiors",
    "premium beauty clinic",
    "Greater Noida skin clinic",
    "advanced skincare treatments",
    "Cosmogenix experience",
  ],

  alternates: {
    canonical: `${FRONTEND_URL}/gallery`,
  },

  openGraph: {
    title:
      "Gallery | Cosmogenix Skin & Hair Clinic by Dr. Karan Nagar",

    description:
      "Discover the refined world of Cosmogenix through treatment spaces, skincare experiences, and premium aesthetic care.",

    url: `${FRONTEND_URL}/gallery`,

    siteName: "Cosmogenix",

    type: "website",

    locale: "en_US",

    images: [
      {
        url: `${FRONTEND_URL}/assets/patient/patient1.png`,
        width: 1200,
        height: 630,
        alt: "Cosmogenix Gallery",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Gallery | Cosmogenix Skin & Hair Clinic by Dr. Karan Nagar",

    description:
      "View the Cosmogenix gallery showcasing premium skincare, haircare, clinic interiors, and aesthetic experiences.",

    images: [`${FRONTEND_URL}/assets/patient/patient1.png`],
  },

  robots: {
    index: true,
    follow: true,
  },
};

function page() {
  return (
    <div className=' mx-auto  px-4  space-y-24'>
    <GalleryContainer/>
    </div>
  )
}

export default page