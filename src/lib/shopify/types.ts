export interface ShopifyMoney {
    amount: string;
    currencyCode: string;
  }
  
  export interface ShopifyProductImage {
    url: string;
  }
  
  export interface ShopifyVariant {
    id: string;
    availableForSale: boolean;
  }
  
  export interface ShopifyProduct {
    id: string;
    title: string;
    handle: string;
    description: string;
  
    featuredImage: ShopifyProductImage | null;
  
    images: {
      edges: {
        node: ShopifyProductImage;
      }[];
    };
  
    variants: {
      edges: {
        node: ShopifyVariant;
      }[];
    };
  
    priceRange: {
      minVariantPrice: ShopifyMoney;
    };
  }
  
  export interface ShopifyProductsResponse {
    products: {
      edges: {
        node: ShopifyProduct;
      }[];
    };
  }
  
  export interface ShopifyProductByHandleResponse {
    product: ShopifyProduct | null;
  }

  export interface ShopifyVariantAvailability {
    id: string;
    availableForSale: boolean;
  }
  
  export interface ShopifyVariantsAvailabilityResponse {
    nodes: ShopifyVariantAvailability[];
  }