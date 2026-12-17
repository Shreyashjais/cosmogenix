import { NextRequest, NextResponse } from "next/server";
import { shopifyFetch } from "@/lib/shopify/shopify";
import { CREATE_CART_MUTATION } from "@/lib/shopify/mutations";

interface CheckoutLine {
  merchandiseId: string;
  quantity: number;
}

interface ShopifyCartCreateResponse {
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

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const lines: CheckoutLine[] = body.lines;

    const data =
      await shopifyFetch<ShopifyCartCreateResponse>(
        CREATE_CART_MUTATION,
        {
          lines,
        }
      );

    if (
      data.cartCreate.userErrors.length > 0
    ) {
      return NextResponse.json(
        {
          error:
            data.cartCreate.userErrors[0]
              .message,
        },
        {
          status: 400,
        }
      );
    }

    const checkoutUrl =
      data.cartCreate.cart?.checkoutUrl;

    if (!checkoutUrl) {
      return NextResponse.json(
        {
          error:
            "Unable to create checkout",
        },
        {
          status: 400,
        }
      );
    }

    return NextResponse.json({
      checkoutUrl,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error: "Checkout failed",
      },
      {
        status: 500,
      }
    );
  }
} 