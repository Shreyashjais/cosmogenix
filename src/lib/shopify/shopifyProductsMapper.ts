import { Product, ProductData } from "@/utils/interface";
import { ShopifyProduct } from "./types";

export const mapShopifyProduct = (
  product: ShopifyProduct
): Product => ({
  id: product.id,
  title: product.title,
  slug: product.handle,
  variantId:
  product.variants.edges[0]?.node.id ?? "",
  thumbnail: product.featuredImage?.url ?? "",
  small_description: product.description,
  price: Number(
    product.priceRange.minVariantPrice.amount
  ),

  price_after_discount: Number(
    product.priceRange.minVariantPrice.amount
  ),

  rating: 5,
  inStock:
  product.variants.edges[0]?.node
    .availableForSale ?? false,
});


export const mapShopifyProductDetails = (
    product: ShopifyProduct
  ): ProductData => ({
    id: product.id,
  
    slug: product.handle,
  
    title: product.title,
    variantId:
    product.variants.edges[0]?.node.id ?? "",
  
    description: product.description,
  
    thumbnail:
      product.featuredImage?.url ?? "",
  
    images:
      product.images.edges.length > 0
        ? product.images.edges.map(
            ({ node }) => node.url
          )
        : product.featuredImage
        ? [product.featuredImage.url]
        : [],
  
    price: Number(
      product.priceRange.minVariantPrice.amount
    ),
  
    price_after_discount: Number(
      product.priceRange.minVariantPrice.amount
    ),
  
    rating: 5,
  
    inStock:
    product.variants.edges[0]?.node
      .availableForSale ?? false,
  });