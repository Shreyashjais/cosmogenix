import Breadcrumbs from "@/components/general/breadcrumbs";
import DetailedProductContainer from "@/components/product/detailedProductContainer";
import RecentlyViewedProducts from "@/components/product/recentlyViewedSection";
import TrackRecentlyViewed from "@/components/product/trackRecentProducts";

import { getProductByHandle } from "@/lib/shopify/products";
import { mapShopifyProductDetails } from "@/lib/shopify/shopifyProductsMapper";
import { FRONTEND_URL } from "@/utils/endpoints";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const shopifyProduct = await getProductByHandle(slug);

  if (!shopifyProduct) {
    return {
      title: "Product Not Found | Cosmogenix",
    };
  }

  const product = mapShopifyProductDetails(shopifyProduct);

  return {
    metadataBase: new URL(FRONTEND_URL),

    title: `${product.title} | Cosmogenix Luxury Skincare`,

    description:
      product.description ||
      `Discover ${product.title} by Cosmogenix — premium skincare and haircare designed for modern beauty, confidence, and science-backed results.`,

    keywords: [
      product.title,
      "Cosmogenix",
      "luxury skincare",
      "premium beauty products",
      "science backed skincare",
      "haircare products",
      "skin care products India",
      "hydrating skincare",
      "advanced skincare",
      "Dr. Karan Nagar",
    ],

    alternates: {
      canonical: `${FRONTEND_URL}/products/${product.slug}`,
    },

    openGraph: {
      title: `${product.title} | Cosmogenix Luxury Skincare`,
      description:
        product.description || `Explore ${product.title} by Cosmogenix.`,
      url: `${FRONTEND_URL}/products/${product.slug}`,
      siteName: "Cosmogenix",
      type: "website",
      locale: "en_US",
      images: [
        {
          url: product.thumbnail,
          width: 1200,
          height: 630,
          alt: product.title,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: `${product.title} | Cosmogenix`,
      description:
        product.description || `Shop ${product.title} from Cosmogenix.`,
      images: [product.thumbnail],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;

  const shopifyProduct = await getProductByHandle(slug);

  if (!shopifyProduct) {
    notFound();
  }

  const product = mapShopifyProductDetails(shopifyProduct);

  const breadcrumbItems = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Products",
      href: "/products",
    },
    {
      label: product.title,
      href: `/products/${product.slug}`,
    },
  ];

  return (
     <>
    <div className="max-w-7xl mx-auto px-4 py-6 my-10">
      <TrackRecentlyViewed product={product} />

      <Breadcrumbs items={breadcrumbItems} />

      <DetailedProductContainer product={product} />
    </div>

    <RecentlyViewedProducts />
  </>
  );
}
