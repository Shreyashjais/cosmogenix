
function getEnv(key: string): string {
  const value = process.env[key];

  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }

  return value;
}

export const SHOPIFY_PUBLIC_TOKEN = getEnv("SHOPIFY_PUBLIC_TOKEN");
export const SHOPIFY_PRIVATE_TOKEN = getEnv("SHOPIFY_PRIVATE_TOKEN");

export const SHOPIFY_ENDPOINT = "cosmogenix.myshopify.com";
export const CALENDLY_URL = "https://calendly.com/shreyashjais09/consultation";
export const FRONTEND_URL = "http://localhost:3000";
