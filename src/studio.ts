import contentstack from "@contentstack/delivery-sdk";
import { studioSdk } from "@contentstack/studio-react";

let stackInstance: ReturnType<typeof contentstack.stack> | null = null;
let studioClientInstance: ReturnType<typeof studioSdk.init> | null = null;

/**
 * Contentstack Delivery SDK stack – used to fetch published and preview content.
 * Configure via environment variables (see .env.example).
 * Lazy-initialized so the build (e.g. Contentstack Launch) does not require env vars at build time.
 */
function getStackInstance() {
  if (stackInstance) return stackInstance;
  const apiKey = process.env.NEXT_PUBLIC_CONTENTSTACK_API_KEY ?? "";
  const deliveryToken =
    process.env.NEXT_PUBLIC_CONTENTSTACK_DELIVERY_TOKEN ?? "";
  const environment =
    process.env.NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT ?? "main";
  const previewToken =
    process.env.NEXT_PUBLIC_CONTENTSTACK_PREVIEW_TOKEN ?? "";
  if (!apiKey) {
    throw new Error(
      "API key for Stack is required. Set NEXT_PUBLIC_CONTENTSTACK_API_KEY (and other Contentstack env vars) in your deployment environment."
    );
  }
  // Host must be hostname:port only (no scheme). Full URLs can make the SDK resolve "http" as hostname → ENOTFOUND.
  const appUrl =
    process.env.NEXT_PUBLIC_APP_URL ||
    (typeof process.env.VERCEL_URL === "string" && process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:4000");
  const host = (() => {
    try {
      const u = new URL(appUrl);
      return u.port ? `${u.hostname}:${u.port}` : u.hostname;
    } catch {
      return "localhost:4000";
    }
  })();
  console.info(" ## host", host);
  stackInstance = contentstack.stack({
    apiKey,
    deliveryToken,
    host: "dev22-cdn.csnonprod.com",
    environment,
    live_preview: {
      preview_token: previewToken,
      enable: true,
      host,
    },
  });
  return stackInstance;
}

/**
 * Studio SDK client – used to fetch composition data (layout, metadata, content)
 * for rendering in SSR pages. Lazy-initialized so build succeeds without env vars.
 */
export const studioClient = {
  fetchCompositionData: (
    ...args: Parameters<ReturnType<typeof studioSdk.init>["fetchCompositionData"]>
  ) => {
    if (!studioClientInstance) {
      studioClientInstance = studioSdk.init({ stackSdk: getStackInstance() });
    }
    return studioClientInstance.fetchCompositionData(...args);
  },
};

/** Use when you need the raw Contentstack stack (e.g. for custom queries). Only call at runtime. */
export function getStack() {
  return getStackInstance();
}
