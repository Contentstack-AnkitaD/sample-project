# Contentstack Studio – SSR (Next.js) sample

This is a **Next.js SSR** app wired to **Contentstack Studio**: compositions are fetched on the server and rendered with correct styles and Live Preview support.

## Prerequisites

- **Node.js** 18+ (22+ recommended for `@contentstack/delivery-sdk`)
- A **Contentstack stack** with Live Preview enabled
- A **Studio project** linked to that stack, with at least one **published composition**
- **Delivery** and **Preview** tokens for that stack

## Quick start

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy the example env file and fill in your Contentstack and Studio values:

```bash
cp .env.example .env.local
```

Edit `.env.local`:

| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_CONTENTSTACK_API_KEY` | Stack API key (Stack → Settings) |
| `NEXT_PUBLIC_CONTENTSTACK_DELIVERY_TOKEN` | Delivery token (Stack → Tokens → Delivery Token) |
| `NEXT_PUBLIC_CONTENTSTACK_PREVIEW_TOKEN` | Preview token (create with “Create Preview Token” on Delivery Token) |
| `NEXT_PUBLIC_CONTENTSTACK_ENVIRONMENT` | Environment name (e.g. `main`) |
| `NEXT_PUBLIC_STUDIO_COMPOSITION_UID` | Default composition UID for the homepage (from Studio composition list) |

### 3. Run the app

```bash
npm run dev
```

- **Homepage:** [http://localhost:4000](http://localhost:4000) – renders the composition whose UID is set in `NEXT_PUBLIC_STUDIO_COMPOSITION_UID`.
- **By UID:** [http://localhost:4000/studio/your-composition-uid](http://localhost:4000/studio/your-composition-uid) – replace `your-composition-uid` with a composition UID from Studio.

## Project layout

- **`src/studio.ts`** – Contentstack stack and Studio SDK client (Delivery + Live Preview).
- **`pages/index.tsx`** – Homepage: fetches one composition in `getServerSideProps` and renders it with `StudioComponent` + extracted styles.
- **`pages/studio/[[...slug]].tsx`** – Dynamic route: uses path (or query) to choose composition UID and render it via Studio.
- **`src/studioComponents.ts`** – Registers custom Studio components used by landing pages.
- **`src/components/LandingHero.tsx`** – Custom hero component.
- **`src/components/FeatureGrid.tsx`** – Custom features grid component.

## Building a landing page with custom Studio components

This project now includes two custom components registered for Studio:

- `landing-hero`
- `feature-grid`

Use them to build your landing page in Studio and bind props to content entries:

1. Open the composition whose UID matches `NEXT_PUBLIC_STUDIO_COMPOSITION_UID`.
2. Add **Landing Hero** and **Feature Grid** from the **Landing Page** section.
3. For each prop (title, description, items, image, etc.), use Studio's binding UI to connect to fields from your custom content model entries.
4. Save and publish, then open `/` to see SSR output.

These components are registered in both `/` and `/studio/[...slug]`, so the same setup works in Studio preview and in server-rendered pages.

## How it works

1. **Stack** – `@contentstack/delivery-sdk` is initialized with API key, delivery token, environment, and preview token (for Live Preview).
2. **Studio client** – `@contentstack/studio-react`’s `studioSdk.init({ stackSdk })` gives a client used only on the server.
3. **SSR** – In `getServerSideProps`, `studioClient.fetchCompositionData({ searchQuery, compositionUid })` returns the spec; `extractStyles(spec)` gives the CSS string for that composition.
4. **Render** – The page passes the spec into `<StudioComponent specOptions={studioProps} />` and injects the extracted styles into `<Head>` so the first paint is correct and SEO-friendly.

## Studio project settings

In Contentstack Studio, set the project’s **base URL** (and environment/locale) to your app’s URL so Live Preview and Visual Builder open the right page.

- **Base URL:** `http://localhost:4000` (no extra path; the app runs on port 4000).
- **Preview URL for a composition:** must be `http://localhost:4000/studio/<composition-uid>`, e.g. `http://localhost:4000/studio/linked-sample` for the “Linked-Sample” composition. Do not use paths like `/sample-p` — they are not valid routes and will return 404.

## Build and deploy

```bash
npm run build
npm start
```

Deploy the built app (e.g. Vercel, Node server) as usual. Point Studio’s base URL to your production URL for Live Preview in production.

## References

- [Set up Studio for an SSR project](https://www.contentstack.com/docs/studio/set-up-studio-for-a-ssr-project)
- [Get started with Studio](https://www.contentstack.com/docs/studio/get-started-with-studio)
