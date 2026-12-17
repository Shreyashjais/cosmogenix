import { SHOPIFY_ENDPOINT, SHOPIFY_PUBLIC_TOKEN } from "@/utils/endpoints";

const domain = SHOPIFY_ENDPOINT;
const storefrontToken = SHOPIFY_PUBLIC_TOKEN;

export async function shopifyFetch<T>(
  query: string,
  variables: Record<string, unknown> = {}
): Promise<T> {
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

  const result = await response.json();

  if (result.errors) {
    console.error(JSON.stringify(result.errors, null, 2));
    throw new Error("Shopify GraphQL Error");
  }

  return result.data as T;
}