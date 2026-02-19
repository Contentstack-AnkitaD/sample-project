import contentstack from "@contentstack/delivery-sdk";
import { studioSdk } from "@contentstack/studio-react";

/**
 * Contentstack Delivery SDK stack – used to fetch published and preview content.
 * Configure via environment variables (see .env.example).
 */
const stack = contentstack.stack({
  apiKey: process.env.NEXT_PUBLIC_CONTENTSTACK_API_KEY ?? "",
  deliveryToken: process.env.NEXT_PUBLIC_CONTENTSTACK_DELIVERY_TOKEN ?? "",
  environment: process.env.NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT ?? "main",
  live_preview: {
    preview_token: process.env.NEXT_PUBLIC_CONTENTSTACK_PREVIEW_TOKEN ?? "",
    enable: true,
  },
});

/**
 * Studio SDK client – used to fetch composition data (layout, metadata, content)
 * for rendering in SSR pages.
 */
export const studioClient = studioSdk.init({
  stackSdk: stack,
});

export { stack };
