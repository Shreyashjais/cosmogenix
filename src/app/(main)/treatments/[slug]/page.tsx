import Breadcrumbs from "@/components/general/breadcrumbs";
import DetailedServiceContainer from "@/components/services/detailedServiceContainer";
import { serviceDetailedData } from "@/utils/constant";
import { FRONTEND_URL } from "@/utils/endpoints";
import { Metadata } from "next";


interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const service = serviceDetailedData.find(
    (item) => item.slug === slug
  );

  if (!service) {
    return {
      title: "Service Not Found | Cosmogenix",
    };
  }

  return {
    metadataBase: new URL(FRONTEND_URL),
    title: `${service.title} | Cosmogenix Skin & Hair Clinic`,
    description:
      service.shortDescription,
    keywords: [
      service.title,
      ...service.category,
      "Cosmogenix",
      "Dr. Karan Nagar",
      "skin treatment Greater Noida",
      "hair treatment Greater Noida",
      "aesthetic treatments",
      "luxury skincare clinic",
      "advanced skincare",
      "laser treatment clinic",
      "premium skin clinic",
    ],

    alternates: {
      canonical: `${FRONTEND_URL}/treatments/${service.slug}`,
    },

    openGraph: {
      title: `${service.title} | Cosmogenix Skin & Hair Clinic`,

      description:
        service.shortDescription,
      url: `${FRONTEND_URL}/treatments/${service.slug}`,
      siteName: "Cosmogenix",
      type: "website",
      locale: "en_US",

      images: [
        {
          url: `${FRONTEND_URL}${service.image}`,
          width: 1200,
          height: 630,
          alt: service.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: `${service.title} | Cosmogenix`,
      description:
        service.shortDescription,

      images: [
        `${FRONTEND_URL}${service.image}`,
      ],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}
export default async function Page({
  params,
}: PageProps) {
  const { slug } = await params;

  const service = serviceDetailedData.find(
    (item) => item.slug === slug
  );

  if (!service) {
    return null;
  }

  const breadcrumbItems = [
    { label: "Home", href: "/" },
    { label: "Treatments", href: "/treatments" },
    {
      label: service.title,
      href: `/treatments/${service.slug}`,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumbs items={breadcrumbItems} />
      <DetailedServiceContainer service={service} />
    </div>
  );
}