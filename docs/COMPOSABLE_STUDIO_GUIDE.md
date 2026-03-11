# Composable Studio – Complete Guide

This document covers everything about **Contentstack Composable Studio** as used in this project: setup, usage, component registration, data flow, and configuration.

---

## 1. What is Composable Studio?

**Composable Studio** (Contentstack Studio) is a visual page builder that:

- Lets editors design pages by dragging **custom React components** into a composition.
- Stores **layout + content bindings** as a “composition” in Contentstack.
- Your app **fetches the composition** on the server and **renders it with the same components** via `@contentstack/studio-react`.
- Supports **Live Preview**: when the app runs (e.g. `localhost:4000`), Studio can embed it and show real-time preview; saving in Studio triggers a refetch so the page updates.

So: **you register components in code → editors use them in Studio → your Next.js app fetches and renders the composition (SSR).**

---

## 2. Prerequisites

- **Node.js** 18+ (22+ recommended for `@contentstack/delivery-sdk`)
- A **Contentstack stack** with **Live Preview** enabled
- A **Studio project** linked to that stack, with at least one **published composition**
- **Delivery** and **Preview** tokens for the stack

---

## 3. Setup Steps

### 3.1 Install dependencies

```bash
npm install
```

Key packages:

- `@contentstack/delivery-sdk` – fetch published/preview content
- `@contentstack/studio-react` – `studioSdk.init`, `fetchCompositionData`, `extractStyles`, `StudioComponent`, `registerComponents`

### 3.2 Environment configuration

1. Copy the example env file:

   ```bash
   cp .env.example .env.local
   ```

2. Fill in `.env.local`:

   | Variable | Description |
   |----------|-------------|
   | `NEXT_PUBLIC_CONTENTSTACK_API_KEY` | Stack API key (Stack → Settings) |
   | `NEXT_PUBLIC_CONTENTSTACK_DELIVERY_TOKEN` | Delivery token (Stack → Tokens → Delivery Token) |
   | `NEXT_PUBLIC_CONTENTSTACK_PREVIEW_TOKEN` | Preview token (“Create Preview Token” on the Delivery Token) |
   | `NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT` | Environment name (e.g. `main`) |
   | `NEXT_PUBLIC_STUDIO_COMPOSITION_UID` | Default composition UID for homepage (from Studio composition list) |

### 3.3 Next.js config (transpile Studio packages)

In `next.config.js`, Studio packages are transpiled so ESM works during SSR/build:

```js
transpilePackages: [
  "@contentstack/studio-react",
  "@contentstack/delivery-sdk",
  "@contentstack/studio-core",
  "@contentstack/studio-client",
  "@contentstack/studio-messenger",
  "@contentstack/studio-message-types",
  "@contentstack/studio-registry",
  "@contentstack/studio-internal",
  "@contentstack/studio-react-components",
],
```

### 3.4 Run the app

```bash
npm run dev
```

- **Homepage:** `http://localhost:4000` – renders the composition whose UID is in `NEXT_PUBLIC_STUDIO_COMPOSITION_UID`.
- **By slug:** `http://localhost:4000/iphone`, `/mac`, etc. – mapped to composition UIDs in code (e.g. `iphone-page`).
- **By UID:** `http://localhost:4000/studio/your-composition-uid` – direct composition UID (used by Studio preview).

---

## 4. Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│  Contentstack Studio (UI)                                        │
│  – Editor adds your custom components to a composition            │
│  – Binds props to content (entries, fields)                      │
│  – Saves/publishes composition                                   │
└───────────────────────────────┬─────────────────────────────────┘
                                 │
                                 ▼
┌─────────────────────────────────────────────────────────────────┐
│  Your Next.js app (SSR)                                          │
│  1. Page (server): fetchComposition(compositionUid, searchParams) │
│  2. studioClient.fetchCompositionData() → spec + metadata        │
│  3. extractStyles(spec) → CSS string                             │
│  4. Pass spec + styles to client component                      │
│  5. Client: ensureStudioComponentsRegistered()                   │
│  6. Client: <StudioComponent specOptions={studioProps} />        │
│  7. Studio renders your registered components with bound props   │
└─────────────────────────────────────────────────────────────────┘
```

---

## 5. Stack and Studio client (`src/studio.ts`)

- **Stack** – `@contentstack/delivery-sdk` is initialized with:
  - `apiKey`, `deliveryToken`, `environment`
  - `live_preview: { preview_token, enable: true }` for Live Preview
- **Studio client** – `studioSdk.init({ stackSdk })` gives a client used to call `fetchCompositionData(...)`.
- Both are **lazy-initialized** so the build does not require env vars at build time.

---

## 6. Fetching a composition (`src/fetchComposition.ts`)

```ts
const studioProps = await studioClient.fetchCompositionData({
  searchQuery: searchParams,  // e.g. ?entry_uid=xxx for bound content
  compositionUid,
});

const styleSheet = extractStyles(studioProps.spec != null ? [studioProps.spec] : []);

return {
  studioProps: jsonSafe(studioProps),  // make serializable for Next.js
  styleSheet,
  compositionUid,
};
```

- **`searchQuery`** – URL/search params passed through so Studio can resolve entry/field references (e.g. for Live Preview or entry-specific pages).
- **`extractStyles`** – from `@contentstack/studio-react`; produces a CSS string so the first paint is correct and SEO-friendly.
- **`jsonSafe`** – replaces `undefined` with `null` so props are JSON-serializable when passing from server to client.

---

## 7. Rendering the composition (client)

**`StudioPageClient`** (`src/StudioPageClient.tsx`):

1. Calls **`ensureStudioComponentsRegistered()`** so every component you use in compositions is registered before render.
2. Injects **extracted styles** via `<style dangerouslySetInnerHTML={{ __html: styleSheet }} />`.
3. Renders **`<StudioComponent specOptions={studioProps} />`** so the composition tree is rendered with your components.
4. Renders **`<StudioRefreshOnSave />`** to listen for Studio’s “refetch” event and refresh the page after save.

So: **same components and same registration** are used in both Studio’s preview iframe and in your SSR pages.

---

## 8. Component registration (detailed)

All custom components used in compositions **must** be registered with **`registerComponents`** from `@contentstack/studio-react`. This project does it once in **`src/studioComponents.ts`** via **`ensureStudioComponentsRegistered()`**.

### 8.1 When to call registration

- Call **before** any render that uses `<StudioComponent>`.
- In this app, it’s called inside `StudioPageClient` (client component), so it runs once per client runtime. The guard `componentsRegistered` ensures it runs only once.

### 8.2 Registration shape

Each item passed to `registerComponents([...])` has:

| Field | Required | Description |
|-------|----------|-------------|
| **`type`** | Yes | Unique string ID used in the composition spec (e.g. `"landing-hero"`, `"product-hero"`). Must match what Studio stores. |
| **`component`** | Yes | The React component (function or class). |
| **`displayName`** | Yes | Label shown in Studio UI. |
| **`description`** | Optional | Shown in Studio when selecting the component. |
| **`sections`** | Optional | Array of section names (e.g. `["Landing Page"]`, `["Apple India"]`) to group components in Studio. |
| **`props`** | Yes | Schema of the component’s props so Studio can show binding UI and validate. |

### 8.3 Prop schema (`props`)

Each key in `props` is the **prop name** your component receives. The value describes type and optional defaults/controls:

- **`type`** – one of:
  - **`"string"`** – single-line text.
  - **`"href"`** – link URL (Studio can show link picker).
  - **`"imageurl"`** – image URL (Studio can show image picker).
  - **`"array"`** – list; use **`items`** to describe each element.
  - **`"object"`** – nested object; use **`properties`** to describe keys.
- **`defaultValue`** – default when not bound in Studio.
- **`displayName`** – override label in Studio (optional).
- **`control: "large"`** – use a larger text area in Studio (e.g. for descriptions).

For **`array`**:

- **`items`** – schema for one element, e.g. `{ type: "object", properties: { title: { type: "string" }, ... } }`.

For **`object`**:

- **`properties`** – map of prop name to schema, e.g. `{ title: { type: "string" }, href: { type: "href" } }`.

Nested objects and arrays can be combined (e.g. `cards: { type: "array", items: { type: "object", properties: { ... } } }`).

### 8.4 Example: simple component

```ts
{
  type: "landing-hero",
  component: LandingHero,
  displayName: "Landing Hero",
  description: "Hero section for landing pages.",
  sections: ["Landing Page"],
  props: {
    eyebrow: { type: "string", defaultValue: "Starter website" },
    title: { type: "string", defaultValue: "Build faster with Next.js and Contentstack" },
    description: {
      type: "string",
      control: "large",
      defaultValue: "Use this hero as a custom Studio component and bind props to your content entries.",
    },
    ctaLabel: { type: "string", defaultValue: "Get started" },
    ctaHref: { type: "href", defaultValue: "/" },
    imageUrl: { type: "imageurl" },
    imageAlt: { type: "string", defaultValue: "Landing hero image" },
  },
}
```

### 8.5 Example: component with array of objects

```ts
{
  type: "product-duo",
  component: ProductDuo,
  displayName: "Product Duo",
  sections: ["Apple India"],
  props: {
    cards: {
      type: "array",
      items: {
        type: "object",
        properties: {
          product_name: { type: "string" },
          tagline: { type: "string", control: "large" },
          image: { type: "imageurl" },
          primary_cta: {
            type: "object",
            properties: {
              title: { type: "string" },
              href: { type: "href" },
            },
          },
          // ...
        },
      },
    },
  },
}
```

### 8.6 Naming: `type` vs component

- **`type`** is the **identifier in the composition spec**. It can be kebab-case (e.g. `landing-hero`, `product-hero`) or PascalCase (e.g. `CustomComponentFigma`, `ProductCard`). It must match what Studio saves.
- Your **React component** can have any name; it’s referenced by **`component: YourComponent`**.

---

## 9. Building a page in Studio (usage)

1. Open the composition whose UID matches `NEXT_PUBLIC_STUDIO_COMPOSITION_UID` (or the one used by your route).
2. In Studio, add components from the **sections** you defined (e.g. “Landing Page”, “Apple India”).
3. For each prop, use Studio’s **binding UI** to connect to fields from your content model (entries, references, etc.).
4. Save and publish. Your app will render the composition when that composition UID is requested (homepage, slug, or `/studio/<uid>`).

---

## 10. Routes in this project

| Route | Composition UID source |
|-------|------------------------|
| **`/`** | `NEXT_PUBLIC_STUDIO_COMPOSITION_UID` or `"page"` |
| **`/iphone`, `/mac`, `/ipad`, `/watch`, `/airpods`** | Map from first segment (e.g. `iphone` → `iphone-page`) in `app/[...slug]/page.tsx` |
| **`/studio/<uid>`** | Path segment `uid` (or query `uid`, or env default) |

So:

- **Homepage** and **slug routes** use a fixed mapping or env.
- **`/studio/<composition-uid>`** is the **preview URL** you configure in Studio for each composition (e.g. `http://localhost:4000/studio/linked-sample`).

---

## 11. Live Preview and “refetch on save”

- In **Contentstack Studio**, set the project’s **base URL** to your app (e.g. `http://localhost:4000`).
- Set **preview URL for a composition** to `http://localhost:4000/studio/<composition-uid>`.
- When you open Live Preview / Visual Builder, Studio loads that URL in an iframe. Your app runs, fetches the composition, and renders it with your components.
- **`StudioRefreshOnSave`** subscribes to **`composableStudioEventEmitter.on("refetch-spec", ...)`** from `@contentstack/studio-client`. When Studio fires this after Save, the app calls **`router.refresh()`** so the server component re-fetches the composition and the page updates.

---

## 12. Studio project settings (checklist)

- **Base URL:** `http://localhost:4000` (or your production URL). No extra path.
- **Preview URL for a composition:** `http://localhost:4000/studio/<composition-uid>`. Do not use invalid paths like `/sample-p` or the route will 404.

---

## 13. Build and deploy

```bash
npm run build
npm start
```

Deploy the built app as usual (e.g. Vercel, Node server). Point Studio’s base URL to your production URL if you want Live Preview in production.

---

## 14. File reference (this project)

| File | Purpose |
|------|---------|
| **`src/studio.ts`** | Stack + Studio SDK client (lazy init). |
| **`src/studioComponents.ts`** | `ensureStudioComponentsRegistered()` – all custom components and their prop schemas. |
| **`src/fetchComposition.ts`** | `fetchComposition(compositionUid, searchParams)` → `{ studioProps, styleSheet, compositionUid }`. |
| **`src/StudioPageClient.tsx`** | Client: register components, inject styles, render `StudioComponent`, add `StudioRefreshOnSave`. |
| **`src/StudioRefreshOnSave.tsx`** | Listens for `refetch-spec` and calls `router.refresh()`. |
| **`src/serialize.ts`** | `jsonSafe()` for serializable server→client props. |
| **`app/page.tsx`** | Homepage: fetch default composition, render `StudioPageClient`. |
| **`app/[...slug]/page.tsx`** | Slug→composition UID map, fetch and render. |
| **`app/studio/[[...slug]]/page.tsx`** | Direct composition UID from path/query, for Studio preview. |
| **`next.config.js`** | `transpilePackages` for Studio packages. |

---

## 15. Official references

- [Set up Studio for an SSR project](https://www.contentstack.com/docs/studio/set-up-studio-for-a-ssr-project)
- [Get started with Studio](https://www.contentstack.com/docs/studio/get-started-with-studio)

---

This guide reflects the current sample project. For API changes or new features, check the Contentstack Studio and `@contentstack/studio-react` documentation.
