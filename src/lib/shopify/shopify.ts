
import {
  SHOPIFY_ENDPOINT,
  SHOPIFY_PUBLIC_TOKEN,
} from "@/utils/endpoints";

const domain = SHOPIFY_ENDPOINT;
const storefrontToken = SHOPIFY_PUBLIC_TOKEN;

export async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown> = {}
): Promise<T> {
  if (!domain) {
    throw new Error("SHOPIFY_ENDPOINT is not configured");
  }

  if (!storefrontToken) {
    throw new Error("SHOPIFY_PUBLIC_TOKEN is not configured");
  }

  const response = await fetch(
    `https://${domain}/api/2025-04/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": storefrontToken,
      },
      body: JSON.stringify({
        query,
        variables,
      }),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    const errorText = await response.text();

    console.error("Shopify API request failed:", {
      status: response.status,
      statusText: response.statusText,
      body: errorText,
    });

    throw new Error(
      `Shopify API request failed with status ${response.status}`
    );
  }

  const result = await response.json();

  if (result.errors) {
    console.error(
      "Shopify GraphQL errors:",
      JSON.stringify(result.errors, null, 2)
    );

    throw new Error("Shopify GraphQL Error");
  }

  if (!result.data) {
    throw new Error("Shopify API returned no data");
  }

  return result.data as T;
}
