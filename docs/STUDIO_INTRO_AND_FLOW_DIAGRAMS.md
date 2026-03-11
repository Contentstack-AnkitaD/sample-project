# Studio Docs: Intro Rewrite & Setup Flow Diagrams

This document provides **proposed copy** for the [Studio documentation hub](https://www.contentstack.com/docs/studio) introduction and **flow diagrams** for the [SSR](https://www.contentstack.com/docs/studio/set-up-studio-for-a-ssr-project) and [CSR](https://www.contentstack.com/docs/studio/set-up-studio-for-a-csr-project) setup guides.

---

## 1. Rewritten Introduction for the Studio Hub Page

**Current (minimal):**  
*"Studio is a web experience builder that empowers developers, designers, and marketers to collaboratively create, edit, and launch visually rich digital experiences without relying heavily on code. It combines visual composition with governance and flexibility, helping teams deliver production-ready pages using reusable components and real-time data. Studio bridges the gap between design and development, accelerating time to market while ensuring enterprise-grade performance, scalability, and governance, all powered by Contentstack's composable architecture."*

Below are two options: a **short** version (for the top hero) and a **full** version (for the page body). Both are professional, clear, and more engaging while staying accurate.

---

### Option A: Short intro (hero / first paragraph)

**Use for:** The main tagline or first block under the Studio heading.

> **Studio** is a visual web experience builder that lets developers, designers, and content teams **build pages together**—without handing off static mockups or writing every layout by hand.  
>  
> You **register** your React components once in code. Editors **compose** pages in a drag-and-drop canvas and **bind** fields to your CMS. Your app **fetches** the composition and **renders** it with the same components—so what they design is what ships, with full control over performance, SEO, and your design system.  
>  
> Studio fits into your existing stack: use it with **Next.js (SSR or CSR)**, your Contentstack content, and optional **Figma** and **CLI** workflows. Build faster, keep governance, and ship consistent experiences.

**Why it works:** States who it’s for, the core loop (register → compose → bind → fetch → render), and that it plugs into real tools. No jargon without explanation.

---

### Option B: Full intro (page body, professional yet interesting)

**Use for:** The full introductory section below the hero.

> **What is Studio?**  
>  
> **Studio** is Contentstack’s visual experience builder. It sits between your **codebase** and your **content**: developers define reusable components and connect the app to Contentstack; editors arrange those components on a canvas and connect fields to entries. The result is a **composition**—a structured description of the page (layout, components, and data bindings)—that your app fetches and renders at request time.  
>  
> **Why use it?**  
>  
> - **Less back-and-forth:** Design and content live in one place. No “recreate this in code” or out-of-sync PDFs.  
> - **Governed flexibility:** Only the components you register are available; tokens and bindings keep branding and data consistent.  
> - **Real runtime:** Compositions render in your actual app (Next.js, React, etc.), so you get real performance, SEO, and behavior—not a separate preview engine.  
> - **Live Preview & Visual Builder:** Editors see changes in context; optional refetch-on-save keeps the preview in sync.  
>  
> **Who is it for?**  
>  
> - **Developers** set up the project, register components, and wire SSR or CSR.  
> - **Designers** can sync components from Figma and manage design tokens.  
> - **Content teams** build and update pages in the canvas and bind content to components.  
>  
> **What you need:** A Contentstack stack (with Live Preview if you want in-context editing), a Studio project linked to that stack, and a front-end app using the Studio React SDK. From there, choose [Set up for SSR](https://www.contentstack.com/docs/studio/set-up-studio-for-a-ssr-project) or [Set up for CSR](https://www.contentstack.com/docs/studio/set-up-studio-for-a-csr-project) and follow the flow.

**Why it works:** Defines Studio clearly, explains value in concrete terms, calls out roles and next steps with direct links. Professional tone without sounding generic.

---

### Optional: One-line tagline

For nav, cards, or meta:

- **“Visual page builder that uses your React components and Contentstack content.”**
- **“Build pages in a canvas. Render them in your app.”**

---

## 2. Flow Diagram: Set Up Studio for a SSR Project

**Where to use:** [Set Up Studio for a SSR Project](https://www.contentstack.com/docs/studio/set-up-studio-for-a-ssr-project), right after the intro or before “Install the Required SDKs.”

### Mermaid (for docs that render Mermaid)

```mermaid
flowchart TB
    subgraph prereq["Prerequisites"]
        A[Contentstack stack with Live Preview]
        B[Studio project with ≥1 published composition]
    end

    subgraph install["Install & tokens"]
        C[Install @contentstack/studio-react and @contentstack/delivery-sdk]
        D[Create Delivery Token + Preview Token in stack]
    end

    subgraph init["Initialize (e.g. src/studio.ts)"]
        E[Initialize Delivery SDK: stack with apiKey, deliveryToken, environment, live_preview]
        F[Initialize Studio SDK: studioSdk.init with stackSdk]
    end

    subgraph ssr["SSR page (e.g. getServerSideProps or App Router)"]
        G[Receive request with query/searchParams]
        H[studioClient.fetchCompositionData with compositionUid + searchQuery]
        I[extractStyles from spec]
        J[Return studioProps + styleSheet as props]
    end

    subgraph render["Render"]
        K[Inject styleSheet into Head or style tag]
        L[Render StudioComponent with specOptions = studioProps]
    end

    A --> C
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
    J --> K
    K --> L
```

### ASCII (for plain text or when Mermaid isn’t available)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ PREREQUISITES                                                                │
│  • Contentstack stack (Live Preview enabled)                                 │
│  • Studio project with at least one published composition                   │
└───────────────────────────────────────┬─────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ INSTALL & TOKENS                                                             │
│  1. npm i @contentstack/studio-react @contentstack/delivery-sdk              │
│  2. In stack: Tokens → Delivery Token → Create Preview Token → Generate     │
└───────────────────────────────────────┬─────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ INITIALIZE (e.g. src/studio.ts)                                              │
│  • contentstack.stack({ apiKey, deliveryToken, environment, live_preview })  │
│  • studioSdk.init({ stackSdk: stack })  →  studioClient                     │
└───────────────────────────────────────┬─────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ SSR PAGE (getServerSideProps or App Router server component)                 │
│  1. Get compositionUid (e.g. from env or route) + searchQuery                │
│  2. studioClient.fetchCompositionData({ compositionUid, searchQuery })       │
│  3. extractStyles(spec)  →  styleSheet                                      │
│  4. Return { studioProps, styleSheet } (serialize for client if App Router)  │
└───────────────────────────────────────┬─────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ RENDER (client)                                                              │
│  • Inject styleSheet into <Head> or <style>                                  │
│  • <StudioComponent specOptions={studioProps} />                             │
│  (Ensure custom components are registered before first render.)              │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Suggested caption for the doc

**Caption:** *End-to-end SSR flow: from prerequisites and SDK install through stack/Studio init, server-side fetch and style extraction, to rendering with StudioComponent.*

---

## 3. Flow Diagram: Set Up Studio for a CSR Project

**Where to use:** [Set Up Studio for a CSR Project](https://www.contentstack.com/docs/studio/set-up-studio-for-a-csr-project), right after the intro or before “Install the Required SDKs.”

### Mermaid (for docs that render Mermaid)

```mermaid
flowchart TB
    subgraph prereq["Prerequisites"]
        A[Stack with Live Preview enabled]
        B[Studio project linked to stack]
    end

    subgraph install["Install & tokens"]
        C[Install @contentstack/studio-react and @contentstack/delivery-sdk]
        D[Create Delivery Token + Preview Token]
    end

    subgraph init["Initialize (before app renders)"]
        E[Create stack via contentstack.stack with apiKey, deliveryToken, environment, live_preview]
        F[studioSdk.init with stackSdk]
        G[Import config in app entry point e.g. src/index.ts]
    end

    subgraph runtime["At runtime (e.g. App.tsx)"]
        H[useCompositionData with compositionUid or url]
        I[Receive specOptions, isLoading, error, hasSpec]
        J{hasSpec?}
        K[Show loading or error state]
        L[StudioComponent specOptions = specOptions]
    end

    A --> C
    B --> C
    C --> D
    D --> E
    E --> F
    F --> G
    G --> H
    H --> I
    I --> J
    J -->|No / loading / error| K
    J -->|Yes| L
```

### ASCII (for plain text or when Mermaid isn’t available)

```
┌─────────────────────────────────────────────────────────────────────────────┐
│ PREREQUISITES                                                                │
│  • Contentstack stack (Live Preview enabled)                                 │
│  • Studio project linked to stack                                            │
└───────────────────────────────────────┬─────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ INSTALL & TOKENS                                                             │
│  1. npm i @contentstack/studio-react @contentstack/delivery-sdk              │
│  2. Stack → Tokens → Delivery Token → Create Preview Token → Generate        │
└───────────────────────────────────────┬─────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ INITIALIZE (before any composition renders)                                  │
│  • Create stack (apiKey, deliveryToken, environment, live_preview)           │
│  • studioSdk.init({ stackSdk })                                               │
│  • Import config in entry point (e.g. import './studio')                     │
└───────────────────────────────────────┬─────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│ RUNTIME (e.g. App or page component)                                        │
│  • useCompositionData({ compositionUid: 'page' }) or useCompositionData({ url }) │
│  • Get specOptions, isLoading, error, hasSpec                                │
│  • If !hasSpec / loading / error → show fallback UI                         │
│  • Else → <StudioComponent specOptions={specOptions} />                      │
└─────────────────────────────────────────────────────────────────────────────┘
```

### Suggested caption for the doc

**Caption:** *End-to-end CSR flow: prerequisites and SDK install, one-time stack and Studio init in the entry point, then per-page or per-route fetch with useCompositionData and render with StudioComponent.*

---

## 4. Side-by-side: SSR vs CSR at a glance

You can add this small comparison table and/or diagram to both setup pages (or to the Studio hub) so readers pick the right guide.

| Aspect | SSR ([Set up for SSR](https://www.contentstack.com/docs/studio/set-up-studio-for-a-ssr-project)) | CSR ([Set up for CSR](https://www.contentstack.com/docs/studio/set-up-studio-for-a-csr-project)) |
|--------|------------------------------------------------------------------------------------------------|---------------------------------------------------------------------------------------------------|
| **Where spec is fetched** | Server (e.g. `getServerSideProps` or App Router server component) | Client (e.g. `useCompositionData` in React) |
| **When styles are applied** | Extracted on server; injected in initial HTML | Handled by SDK / app (no separate extract step in typical CSR) |
| **Best for** | SEO, fast first paint, Next.js SSR/SSG | SPAs, dynamic routes, client-only apps |
| **Registration** | Call `registerComponents` in client before `StudioComponent` | Same; ensure registration runs before first render |

---

## 5. How to use this in the official docs

1. **Studio hub ([Studio](https://www.contentstack.com/docs/studio))**  
   - Replace or expand the current intro with **Option A** (short) and/or **Option B** (full).  
   - Optionally add the one-line tagline in nav or meta.

2. **SSR setup page**  
   - Insert the **SSR flow diagram** (Mermaid if your docs support it; otherwise use the ASCII or export the Mermaid to an image) near the top, with the suggested caption.  
   - Optionally add the “SSR vs CSR” row from the table so readers know when to use SSR.

3. **CSR setup page**  
   - Insert the **CSR flow diagram** the same way, with the suggested caption.  
   - Optionally add the same “SSR vs CSR” table or a link to the SSR guide.

4. **Mermaid → image**  
   - If the docs don’t render Mermaid, use [Mermaid Live](https://mermaid.live/) or your CI to generate PNG/SVG and embed the image; keep the ASCII in the page or in a “Text version” expandable for accessibility.

This keeps the tone professional and interesting, and gives both setup guides a clear, scannable flow that matches the real steps in the docs.
