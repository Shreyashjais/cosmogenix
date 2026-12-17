import { NextResponse } from "next/server";

import {
  getVariantsAvailability,
} from "@/lib/shopify/products";

export async function POST(
  request: Request
) {
  try {
    const body = await request.json();

    const {
      variantIds,
    }: {
      variantIds: string[];
    } = body;

    if (
      !variantIds ||
      variantIds.length === 0
    ) {
      return NextResponse.json([]);
    }

    const variants =
      await getVariantsAvailability(
        variantIds
      );

    return NextResponse.json(
      variants
    );
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        error:
          "Failed to validate cart",
      },
      {
        status: 500,
      }
    );
  }
}