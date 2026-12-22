import ProductListing from "@/components/productsListing/productListing";
import { getProducts } from "@/lib/shopify/products";
import { mapShopifyProduct } from "@/lib/shopify/shopifyProductsMapper";
import { FRONTEND_URL } from "@/utils/endpoints";
import { Metadata } from "next";

export const metadata: Metadata = {
  metadataBase: new URL(FRONTEND_URL),

  title:
    "Luxury Skincare & Haircare Products | Cosmogenix",

  description:
    "Explore premium skincare and haircare products by Cosmogenix. Discover science-backed formulations, luxurious textures, and modern beauty essentials curated by Dr. Karan Nagar.",

  keywords: [
    "Cosmogenix products",
    "luxury skincare products",
    "premium haircare products",
    "science backed skincare",
    "buy skincare online",
    "skin care products India",
    "hair care products India",
    "premium beauty products",
    "hydrating lip oil",
    "advanced skincare",
    "medical grade skincare",
    "Cosmogenix skincare",
    "Dr. Karan Nagar products",
  ],

  alternates: {
    canonical: `${FRONTEND_URL}/products`,
  },

  openGraph: {
    title:
      "Luxury Skincare & Haircare Products | Cosmogenix",

    description:
      "Shop refined skincare and haircare essentials crafted for radiant skin, healthy hair, and elevated self-care experiences.",

    url: `${FRONTEND_URL}/products`,

    siteName: "Cosmogenix",

    type: "website",

    locale: "en_US",

    images: [
      {
        url: `${FRONTEND_URL}/assets/banner.png`,
        width: 1200,
        height: 630,
        alt: "Cosmogenix Products",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Luxury Skincare & Haircare Products | Cosmogenix",

    description:
      "Discover premium skincare and haircare products by Cosmogenix designed for modern beauty and confidence.",

    images: [`${FRONTEND_URL}/assets/banner.png`],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default async function Page() {
  const shopifyProducts = await getProducts();

  const products = shopifyProducts.map(mapShopifyProduct);


  console.log(products, "printing product")
  

  return (
    <ProductListing
      title="Products"
      href="/products"
      products={products}
      searchPlaceholder="Search for lip balms, glosses and tints..."
    />
  );
}