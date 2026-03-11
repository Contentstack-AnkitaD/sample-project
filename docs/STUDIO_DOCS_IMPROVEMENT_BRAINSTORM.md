# Contentstack Studio Documentation – Audit & Improvement Brainstorm

This document reviews the **official Contentstack Studio documentation** (as of Feb 2025), identifies **shortcomings**, and proposes **improvements** so developers can follow a clear, step-by-step path without getting lost.

---

## Threat level legend

| Level | Label | Meaning |
|-------|--------|--------|
| **P0** | **Critical** | Blocks adoption or causes complete failure; copy-paste or first-run fails. Fix first. |
| **P1** | **High** | Major friction; developers get stuck or waste significant time. Fix soon. |
| **P2** | **Medium** | Noticeable gaps; workarounds exist but experience is confusing or incomplete. |
| **P3** | **Low** | Polish and discoverability; quality-of-life improvements and small corrections. |

---

## Shortcomings at a glance (by threat level)

| Level | Issue | Section |
|-------|--------|--------|
| **P0** | No single “golden path” for SSR + custom components | 2.1 |
| **P0** | Framework and API details incomplete or wrong (App Router, extractStyles, serialization, lazy init) | 2.2 |
| **P1** | Component registration doc disconnected from SSR | 2.3 |
| **P1** | Prerequisites and order of operations vague | 2.4 |
| **P1** | Live Preview and “refetch on save” under-documented | 2.5 |
| **P2** | “Get Started” numbering and optionality confusing | 2.6 |
| **P2** | Build a New Page is CSR-heavy (no SSR pattern) | 2.7 |
| **P3** | Missing quick reference and troubleshooting | 2.8 |

---

## Official documentation links

Use these when reading or citing the official docs:

| Topic | URL |
|-------|-----|
| Get Started with Studio | https://www.contentstack.com/docs/studio/get-started-with-studio |
| Set Up Studio for a SSR Project | https://www.contentstack.com/docs/studio/set-up-studio-for-a-ssr-project |
| Set Up Studio for a CSR Project | https://www.contentstack.com/docs/studio/set-up-studio-for-a-csr-project |
| Register Custom Components | https://www.contentstack.com/docs/studio/register-custom-components |
| Studio Overview | https://www.contentstack.com/docs/studio/studio-overview |
| About Studio | https://www.contentstack.com/docs/studio/about-studio |
| Components | https://www.contentstack.com/docs/studio/components |
| Build a New Page | https://www.contentstack.com/docs/studio/build-a-new-page |
| Manage a Composition | https://www.contentstack.com/docs/studio/manage-a-composition |
| Deploy a Composition | https://www.contentstack.com/docs/studio/deploy-a-composition |
| Create a Project | https://www.contentstack.com/docs/studio/create-a-project |
| Work with Studio CLI | https://www.contentstack.com/docs/studio/work-with-studio-cli |
| Styling Your Compositions | https://www.contentstack.com/docs/studio/styling-your-compositions |
| Live Preview and Visual Editing with Studio | https://www.contentstack.com/docs/studio/live-preview-and-visual-editing-with-studio |
| Delivery Tokens / Preview Tokens | https://www.contentstack.com/docs/developers/create-tokens/about-delivery-tokens |
| Add an Environment | https://www.contentstack.com/docs/developers/set-up-environments/add-an-environment |

---

## Part 1: What the Official Docs Cover

| Doc | Topics |
|-----|--------|
| [Get Started with Studio](https://www.contentstack.com/docs/studio/get-started-with-studio) | Prerequisites, create project, optional SDK setup, optional project settings, optional component/token registration, create composition (linked/freeform), use composition UID in code, CLI, canvas, preview/deploy |
| [Set Up Studio for a SSR Project](https://www.contentstack.com/docs/studio/set-up-studio-for-a-ssr-project) | Prerequisites, install SDKs, generate tokens, init Delivery SDK, init Studio SDK, fetch spec in `getServerSideProps`, render with `StudioComponent` + styles, full `pages/index.tsx` example |
| [Register Custom Components](https://www.contentstack.com/docs/studio/register-custom-components) | How registration works (numbered list a bit jumbled), create simple component, register with `registerComponents`, adding props, Live Edit (`CslpTag`, `$prop`), canvas wrapping, hide from library, discoverability (thumbnail, description, displayName), sections, default styles/tokens, best practices |
| [Studio Overview](https://www.contentstack.com/docs/studio/studio-overview) | Core concepts (composition, code component, default vs registered), visual workflow, CMS binding, design system, Live Preview/Visual Builder |
| [Components](https://www.contentstack.com/docs/studio/components) | Types (default vs registered), working with props, canvas, reusing, best practices |
| [Build a New Page](https://www.contentstack.com/docs/studio/build-a-new-page) | Freeform vs linked composition, rendering specific route (CSR example), wildcard route (CSR), reusable templates (linked), preview entry |
| [Manage a Composition](https://www.contentstack.com/docs/studio/manage-a-composition) | Composition types, URLs, create, use in CSR/SSR (code snippets), edit, delete, organizing, best practices |
| [Deploy a Composition](https://www.contentstack.com/docs/studio/deploy-a-composition) | Save vs deploy, steps to deploy, notes on publish |

---

## Part 2: Shortcomings in the Official Documentation

*Ordered by threat level: P0 (Critical) → P1 (High) → P2 (Medium) → P3 (Low).*

---

### [P0 CRITICAL] 2.1 No single “golden path” for SSR + custom components

- **Get Started** treats SDK setup, project settings, and component registration as **optional** and doesn’t tie them into one “from zero to working page” flow. See [Get Started with Studio](https://www.contentstack.com/docs/studio/get-started-with-studio).
- **SSR setup** doc never mentions:
  - **Registering custom components** (where to call `registerComponents`, that it must run before `StudioComponent`).
  - **Next.js App Router** (only Pages Router with `getServerSideProps` is shown).
  - **Next.js config** (`transpilePackages` for `@contentstack/*`), which is often required for ESM/SSR.
- A developer doing “SSR + my own components” must jump across multiple docs and infer order and integration.

**Result:** Developer doesn’t know: “Do I register components in the same app that does SSR? Where exactly do I call `registerComponents`? Why doesn’t my composition render?”

---

### [P0 CRITICAL] 2.2 Framework and API details are incomplete or wrong

- **SSR doc** uses **Pages Router** only (`getServerSideProps`, `pages/index.tsx`). Many new projects use **App Router**; there’s no `app/page.tsx` + Server Component + client `StudioPageClient` example. See [Set Up Studio for a SSR Project](https://www.contentstack.com/docs/studio/set-up-studio-for-a-ssr-project).
- **extractStyles** is shown as `extractStyles(studioProps.spec)`. In practice it may expect an **array** (e.g. `extractStyles(studioProps.spec != null ? [studioProps.spec] : [])`). Not documenting this can cause runtime errors.
- **Props from server to client:** Next.js requires **serializable** props. The docs don’t mention replacing `undefined` with `null` (e.g. `jsonSafe`) when passing `studioProps` from server to client.
- **Lazy init** of stack/studio client (so build works without env vars) is not shown; copy-paste of init at top level can break build or require env at build time.

**Result:** Copy-pasted code can fail at build or runtime; developer has to guess App Router or correct `extractStyles`/serialization.

---

### [P1 HIGH] 2.3 Component registration doc is disconnected from SSR

- **Register Custom Components** doesn’t say:
  - That in **SSR**, the **same app** that fetches the composition must also run `registerComponents` (e.g. in the client component that renders `StudioComponent`), and that it should run **once** before first render. See [Register Custom Components](https://www.contentstack.com/docs/studio/register-custom-components).
  - That the **`type`** in registration must **exactly match** the type stored in the composition; otherwise the component won’t render or the wrong one might render.
- **Prop schema** is only briefly shown (`string`, `defaultValue`). Missing:
  - Full list of **prop types** (e.g. `href`, `imageurl`, `array`, `object`) and when to use each.
  - **Nested structures**: `array` of `object`, `object.properties`, and `control: "large"` for long text.
- **Sections** are shown as a string (`sections: "Custom Headings"`) but in practice can be an **array** (`sections: ["Landing Page", "Apple India"]`). Inconsistency causes confusion.

**Result:** Developer registers a component but doesn’t know where to call it in an SSR app, or how to define complex props (links, images, arrays of objects).

---

### [P1 HIGH] 2.4 Prerequisites and order of operations are vague

- **Get Started** lists: front-end project with SDK, roles/permissions, stack. It doesn’t say:
  - **Order:** Create stack → create Studio project → create composition → configure front-end (env, base URL, preview URL) → then open Live Preview. See [Get Started with Studio](https://www.contentstack.com/docs/studio/get-started-with-studio).
  - **Where** to get Composition UID (listing page) and **where** to put it (env vs code).
  - That **Live Preview** requires the **preview URL** to match the app’s route (e.g. `/studio/<composition-uid>`), and that wrong paths cause 404. See [Live Preview and Visual Editing with Studio](https://www.contentstack.com/docs/studio/live-preview-and-visual-editing-with-studio).
- **SSR doc** says “Studio Project with at least one published composition” but doesn’t point to how to create that composition or set the project’s base URL first. See [Set Up Studio for a SSR Project](https://www.contentstack.com/docs/studio/set-up-studio-for-a-ssr-project) and [Manage a Composition](https://www.contentstack.com/docs/studio/manage-a-composition).

**Result:** Developer has tokens and code but doesn’t know the exact order of “create project → create composition → set base URL → set preview URL → run app → open preview.”

---

### [P1 HIGH] 2.5 Live Preview and “refetch on save” are under-documented

- **Get Started** and **Overview** mention Live Preview but don’t explain:
  - That the **base URL** in Studio project settings must be the app’s origin (e.g. `http://localhost:4000`). See [Get Started with Studio](https://www.contentstack.com/docs/studio/get-started-with-studio) and [Live Preview and Visual Editing with Studio](https://www.contentstack.com/docs/studio/live-preview-and-visual-editing-with-studio).
  - That the **preview URL for a composition** must be a real route (e.g. `http://localhost:4000/studio/<composition-uid>`); using a path that doesn’t exist returns 404.
  - That after **Save** in Studio, the iframe can **refetch** the composition; this is often done by listening to `refetch-spec` from `@contentstack/studio-client` and calling the framework’s refresh (e.g. `router.refresh()` in Next.js). No official doc shows this pattern.

**Result:** Developer enables Live Preview but gets 404 or stale content after save, and doesn’t find an official “refetch on save” example.

---

### [P2 MEDIUM] 2.6 “Get Started” numbering and optionality are confusing

- The “Follow these steps” list mixes **required** (create project, create composition) with **optional** (SDK setup, project settings, register components, use UID in code). A first-time user can’t tell what’s mandatory for “see my page in the app.”
- The **Register** section says “Drag it into the Canvas… Your component appears… Use registerComponents()… Write a React component” – the order is misleading (you must write and register in code first; then it appears in Studio). See [Register Custom Components](https://www.contentstack.com/docs/studio/register-custom-components).

**Result:** User thinks they can design in Canvas first and register later, or skips registration and then wonders why custom components don’t show.

---

### [P2 MEDIUM] 2.7 Build a New Page is CSR-heavy

- **Build a New Page** focuses on **CSR** (React Router, `useCompositionData`, wildcard route). There’s no equivalent **SSR** flow: e.g. one dynamic route in App Router that takes composition UID from path and fetches on the server. See [Build a New Page](https://www.contentstack.com/docs/studio/build-a-new-page).
- **Manage a Composition** shows both CSR and SSR snippets but the SSR snippet is again Pages Router–only and doesn’t show dynamic UID from route or slug→UID mapping. See [Manage a Composition](https://www.contentstack.com/docs/studio/manage-a-composition).

**Result:** SSR developers don’t have a “build a new page” pattern that matches their stack (App Router + server fetch).

---

### [P3 LOW] 2.8 Missing quick reference and troubleshooting

- No **single-page quick reference** (env vars, file roles, order of operations, common prop types).
- No **troubleshooting** section: e.g. “Composition doesn’t render” (check UID, check component registration, check `type` match), “404 in Live Preview” (check base URL and preview URL), “Build fails” (transpile packages, env at runtime only).

**Result:** Developers search the docs and still can’t quickly find “what do I need where” or “why is this broken.”

---

## Part 3: Proposed Improvements (Structure & Content)

*Each improvement maps to the same threat level as its corresponding shortcoming. Tackle P0 first, then P1, then P2/P3.*

---

### [P0] 3.1 One “Quick start: SSR + custom components” path

Add a **single guide** (or heavily revise Get Started + SSR) that presents one linear path:

1. **Prerequisites** (stack, Node version, Studio access).
2. **Contentstack & Studio**
   - Create/link stack, create Delivery + Preview tokens.
   - Create Studio project, link stack.
   - Create at least one composition (freeform or linked), note its **Composition UID**.
   - In Studio project settings: set **Environment/Language**, confirm **Base URL** (e.g. `http://localhost:4000`). Set **Preview URL** for the composition to `{baseUrl}/studio/<composition-uid>`.
3. **App**
   - Clone/install (e.g. `npm install`).
   - Copy `.env.example` → `.env.local`; fill API key, delivery token, preview token, environment, default composition UID.
   - Add `transpilePackages` for `@contentstack/*` in `next.config.js` (with a one-line explanation).
   - Run app, open `/` and `/studio/<composition-uid>` to verify.
4. **Custom components**
   - Implement one React component and its prop schema.
   - Register it with `registerComponents` (type, component, displayName, sections, props).
   - Call registration **once** before rendering (e.g. in the same client component that renders `StudioComponent`, with a guard so it runs once).
   - Add the component in Studio to the composition, bind props, save, refresh app to see it.

This gives a single “do these in this order” checklist so no one gets lost between “create project” and “see my page with my component.”

---

### [P0] 3.2 Document App Router explicitly (SSR)

- Add an **“SSR with Next.js App Router”** section (or a separate page) that shows:
  - **Server Component (page):** `fetchComposition(compositionUid, searchParams)` (which uses `studioClient.fetchCompositionData` + `extractStyles` + serialization).
  - **Client Component:** `ensureStudioComponentsRegistered()` then `<StudioComponent specOptions={studioProps} />` and style injection.
  - **Dynamic route:** e.g. `app/studio/[[...slug]]/page.tsx` where composition UID comes from `slug[0]` or query, with fallback to env default.
  - **Slug → UID mapping:** optional pattern (e.g. `/iphone` → `iphone-page`) for marketing URLs.
- Include the exact **extractStyles** signature (array vs single spec) and **jsonSafe** (or equivalent) for server→client props.
- Show **lazy init** for stack and studio client so build doesn’t require env.

**Result:** SSR + App Router developers have a copy-paste-friendly, correct pattern.

---

### [P1] 3.3 Component registration: one place, full reference

- **Single “Register custom components” section** (or doc) that:
  - States clearly: “In an SSR app, call `registerComponents` in the **client** bundle, **before** any `StudioComponent` render, and only once (e.g. inside the component that renders `StudioComponent`).”
  - Includes a **prop type reference table**: `string`, `href`, `imageurl`, `array`, `object`, and for arrays/objects: `items`, `properties`, `control: "large"`.
  - Shows **sections** as array: `sections: ["Section A", "Section B"]`.
  - Emphasizes: **`type`** in registration must match the component type stored in the composition.
  - Adds a short “Registration + SSR” subsection that links to the SSR/App Router flow and shows the guard pattern (`componentsRegistered`).

**Result:** One place to learn “where, when, and how” to register, and how it fits with SSR.

---

### [P1] 3.4 Live Preview and refetch on save

- Add a **“Live Preview and Visual Builder”** subsection (or page) that explains:
  - **Base URL** = app origin (e.g. `http://localhost:4000` for dev).
  - **Preview URL per composition** = full URL that loads that composition (e.g. `http://localhost:4000/studio/my-page`). Must be a valid route in the app.
  - **Refetch after Save:** “If your app runs inside Studio’s iframe, Studio can emit a `refetch-spec` event. Listen with `composableStudioEventEmitter.on('refetch-spec', handler)` from `@contentstack/studio-client` and trigger a refresh (e.g. Next.js `router.refresh()`).” Include a minimal code example.

**Result:** No more 404 or “save didn’t update the preview” without a documented solution.

---

### [P1] 3.5 Prerequisites and order checklist

- In **Get Started** (or a dedicated “Before you start” page), add a **numbered checklist**:
  1. Stack exists; Delivery + Preview tokens created.
  2. Studio project created and linked to stack.
  3. At least one composition created and published; Composition UID noted.
  4. Project settings: Environment/Language and Base URL set; Preview URL for composition set to a valid app route.
  5. Front-end: env vars set, SDK installed, (if Next.js) `transpilePackages` added, app runs and serves that route.
  6. (Optional) Custom components registered in the app; composition uses them and is saved/published.
- Add a **“Where to find what”** table: Composition UID (composition listing), Base URL (stack/environment settings), Preview URL (Studio composition/preview settings).

**Result:** Clear order and place to look for each value.

---

### [P2/P3] 3.6 Fix small inaccuracies

- **extractStyles:** Document whether it takes `spec` or `[spec]` and show the safe pattern (e.g. `spec != null ? [spec] : []`).
- **Register doc:** Fix the “How component registration works” list so the order is: write React component → call `registerComponents` with type/component/props → component appears in Studio → drag to canvas and configure.
- **Sections:** Use array form consistently and mention that multiple sections are allowed.

**Result:** Copy-paste and first-time setup work without hidden surprises.

---

### [P3] 3.7 Quick reference and troubleshooting

- **Quick reference page:** One page with:
  - Table of env vars and where they come from.
  - Table of main files/modules (e.g. `studio.ts`, `studioComponents.ts`, `fetchComposition`, `StudioPageClient`, `StudioRefreshOnSave`) and their role.
  - Prop type cheat sheet; when to use linked vs freeform composition.
- **Troubleshooting section** (or page) with:
  - **Composition doesn’t render / blank page:** Check composition UID, check that every component in the composition is registered and `type` matches; check console for missing component type.
  - **404 in Live Preview:** Check Base URL and that Preview URL is exactly a route your app serves (e.g. `/studio/<uid>`).
  - **Build fails (e.g. ESM/Studio packages):** Add `transpilePackages` for `@contentstack/*`; avoid initializing stack/studio at top level if env is not available at build time.
  - **Preview doesn’t update after Save:** Implement refetch on `refetch-spec` (see Live Preview section).

**Result:** Developers can self-serve for the most common issues and know where to look for each setting.

---

## Part 4: Suggested Doc Structure (Improved)

A more user-friendly structure could look like:

1. **About Studio** – What it is, compositions, components, Live Preview (overview only).
2. **Before you start** – Prerequisites + ordered checklist (stack → project → composition → project settings → app env and run).
3. **Quick start: SSR (Next.js App Router)** – One end-to-end path: install → env → next.config → stack/studio init (lazy) → fetch composition (server) → render + register components (client) → dynamic route + optional slug→UID.
4. **Quick start: CSR** – Parallel path for client-only apps (existing content can be adapted).
5. **Register custom components** – Where/when to register (especially with SSR), full prop schema reference, sections, `type` matching, one complete example + one with array/object props.
6. **Live Preview and refetch on save** – Base URL, Preview URL, refetch-spec pattern with code.
7. **Composition types and URLs** – Linked vs freeform, when to use which, URL slug vs path; how your app resolves UID (env, path, slug map).
8. **Build a new page (SSR)** – Dynamic route by UID; optional slug→UID mapping; single “composition renderer” page.
9. **Build a new page (CSR)** – Existing wildcard + `useCompositionData` content.
10. **Deploy and publish** – Save vs deploy, publish composition and related entries (unchanged from current).
11. **Quick reference** – Env vars, file roles, prop types.
12. **Troubleshooting** – Common failures and fixes.

This keeps “get started” as a single, step-wise path (with one page per main stack: SSR vs CSR) and turns the rest into reference and “next steps.”

---

## Part 5: Summary

| Level | Problem | Improvement |
|-------|--------|-------------|
| **P0** | No single path for SSR + custom components | One “Quick start: SSR” guide with ordered steps and registration in the same app. |
| **P0** | Only Pages Router, no App Router; extractStyles/serialization/lazy init unclear | Add App Router SSR; document exact APIs (array for extractStyles, jsonSafe, lazy init). |
| **P1** | Registration disconnected from SSR | Document “where/when” to register and that `type` must match composition. |
| **P1** | Prop schema incomplete | Full prop type reference and nested array/object + `control: "large"`. |
| **P1** | Prerequisites and order vague | Numbered checklist and “where to find what” table. |
| **P1** | Live Preview / refetch under-documented | Base URL, Preview URL, and refetch-spec pattern with example. |
| **P2** | Get Started optionality confusing | Separate “optional” clearly; fix registration step order (3.6). |
| **P2** | Build a New Page only CSR | Add SSR “build a new page” (dynamic route, slug→UID). |
| **P3** | No quick ref or troubleshooting | One quick-reference page and one troubleshooting section. |

Using this audit and these proposals, you can either improve your **own** Studio docs (e.g. the `COMPOSABLE_STUDIO_GUIDE.md` in this repo) or feed the same points into an improved version of the **official** documentation so developers can follow a clear, step-by-step process without getting lost.

---

## Quick link index

- [Get Started with Studio](https://www.contentstack.com/docs/studio/get-started-with-studio)
- [Set Up Studio for a SSR Project](https://www.contentstack.com/docs/studio/set-up-studio-for-a-ssr-project)
- [Set Up Studio for a CSR Project](https://www.contentstack.com/docs/studio/set-up-studio-for-a-csr-project)
- [Register Custom Components](https://www.contentstack.com/docs/studio/register-custom-components)
- [Studio Overview](https://www.contentstack.com/docs/studio/studio-overview)
- [Build a New Page](https://www.contentstack.com/docs/studio/build-a-new-page)
- [Manage a Composition](https://www.contentstack.com/docs/studio/manage-a-composition)
- [Deploy a Composition](https://www.contentstack.com/docs/studio/deploy-a-composition)
- [Live Preview and Visual Editing with Studio](https://www.contentstack.com/docs/studio/live-preview-and-visual-editing-with-studio)
