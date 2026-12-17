import { CREATE_CART_MUTATION } from "./mutations";
import { GET_PRODUCT_BY_HANDLE_QUERY, GET_PRODUCTS_QUERY, GET_VARIANTS_AVAILABILITY_QUERY } from "./queries";
import { shopifyFetch } from "./shopify";
import { ShopifyProduct, ShopifyProductByHandleResponse, ShopifyProductsResponse, ShopifyVariantsAvailabilityResponse } from "./types";

  export async function getProducts(): Promise<ShopifyProduct[]> {
    const data = await shopifyFetch<ShopifyProductsResponse>(
      GET_PRODUCTS_QUERY
    );
    return data.products.edges.map(({ node }) => node);
  }

  
  export async function getProductByHandle(
    handle: string
  ): Promise<ShopifyProduct | null> {
    const data =
      await shopifyFetch<ShopifyProductByHandleResponse>(
        GET_PRODUCT_BY_HANDLE_QUERY,
        {
          handle,
        }
      );
  
    return data.product;
  }

  interface CreateCheckoutResponse {
    cartCreate: {
      cart: {
        id: string;
        checkoutUrl: string;
      } | null;
  
      userErrors: {
        field: string[];
        message: string;
      }[];
    };
  }
  
  export async function createCheckout(
    variantId: string,
    quantity: number = 1
  ): Promise<string> {
    const data =
      await shopifyFetch<CreateCheckoutResponse>(
        CREATE_CART_MUTATION,
        {
          lines: [
            {
              merchandiseId: variantId,
              quantity,
            },
          ],
        }
      );
  
    const checkoutUrl =
      data.cartCreate.cart?.checkoutUrl;
  
    if (!checkoutUrl) {
      throw new Error(
        "Failed to create Shopify checkout"
      );
    }
  
    return checkoutUrl;
  }


  export async function getVariantsAvailability(
    variantIds: string[]
  ) {
    const data =
      await shopifyFetch<ShopifyVariantsAvailabilityResponse>(
        GET_VARIANTS_AVAILABILITY_QUERY,
        {
          ids: variantIds,
        }
      );
  
    return data.nodes;
  }