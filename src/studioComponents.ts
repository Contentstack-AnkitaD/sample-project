import { registerComponents, registerBreakpoints } from "@contentstack/studio-react";
import { FeatureGrid } from "./components/FeatureGrid";
import { LandingHero } from "./components/LandingHero";
import { PromoBanner } from "./components/PromoBanner";
import { ProductHero } from "./components/ProductHero";
import { ProductDuo } from "./components/ProductDuo";
import { StoreAnnouncement } from "./components/StoreAnnouncement";
import { AppleNavBar } from "./components/AppleNavBar";
import { AppleFooter } from "./components/AppleFooter";
import { ProductPage } from "./components/ProductPage";
import CustomComponentFigma from "./components/CustomComponentFigma/CustomComponentFigma";
import SamsungMockup from "./components/SamsungMockup/SamsungMockup";
import ProductCard from "./components/ProductCard/ProductCard";
import PageRootWithStyles from "./components/PageRootWithStyles/PageRootWithStyles";


let componentsRegistered = false;

/**
 * Register custom Studio components exactly once per runtime.
 * These become available in Studio and are also used during SSR rendering.
 */

/**
 * Example file for testing the responsive-options sync command.
 *
 * Usage from composo-cli root:
 *   npx ts-node src/index.js studio responsive-options sync --file-path=examples/responsive-options/breakpoints.example.ts
 *
 * Or copy this file to your app (e.g. src/studio/breakpoints.ts) and run:
 *   <config.bin> studio responsive-options sync
 *   <config.bin> studio responsive-options sync --file-path=src/studio/breakpoints.ts
 */

// Standard breakpoints aligned with Chrome DevTools responsive dropdown (device/viewport presets).
// Queries are non-overlapping so exactly one breakpoint matches at a time.
registerBreakpoints([
  {
    id: "default",
    displayName: "Desktop",
    previewSize: { width: 1440, height: 900 },
  },
  {
    id: "desktop-hd",
    displayName: "Desktop HD",
    previewSize: { width: 1920, height: 1080 },
    query: "(min-width: 1920px)",
  },
  {
    id: "laptop",
    displayName: "Laptop",
    previewSize: { width: 1280, height: 800 },
    query: "(min-width: 1280px) and (max-width: 1919px)",
  },
  {
    id: "laptop-s",
    displayName: "Laptop (small)",
    previewSize: { width: 1024, height: 768 },
    query: "(min-width: 1024px) and (max-width: 1279px)",
  },
  {
    id: "ipad-pro-129",
    displayName: "iPad Pro 12.9\"",
    previewSize: { width: 1024, height: 1366 },
    query: "(min-width: 1024px) and (max-width: 1279px)",
  },
  {
    id: "ipad-air",
    displayName: "iPad Air",
    previewSize: { width: 820, height: 1180 },
    query: "(min-width: 820px) and (max-width: 1023px)",
  },
  {
    id: "ipad-mini",
    displayName: "iPad Mini",
    previewSize: { width: 768, height: 1024 },
    query: "(min-width: 768px) and (max-width: 819px)",
  },
  {
    id: "iphone-14-pro-max",
    displayName: "iPhone 14 Pro Max",
    previewSize: { width: 430, height: 932 },
    query: "(min-width: 431px) and (max-width: 767px)",
  },
  {
    id: "iphone-14-pro",
    displayName: "iPhone 14 Pro",
    previewSize: { width: 393, height: 852 },
    query: "(min-width: 394px) and (max-width: 430px)",
  },
  {
    id: "pixel-5",
    displayName: "Pixel 5",
    previewSize: { width: 393, height: 851 },
    query: "(min-width: 394px) and (max-width: 430px)",
  },
  {
    id: "galaxy-s20",
    displayName: "Galaxy S20",
    previewSize: { width: 412, height: 915 },
    query: "(min-width: 394px) and (max-width: 430px)",
  },
  {
    id: "iphone-se",
    displayName: "iPhone SE",
    previewSize: { width: 375, height: 667 },
    query: "(min-width: 361px) and (max-width: 393px)",
  },
  {
    id: "galaxy-s8-plus",
    displayName: "Galaxy S8+",
    previewSize: { width: 360, height: 740 },
    query: "(min-width: 321px) and (max-width: 360px)",
  },
  {
    id: "mobile-s",
    displayName: "Mobile (small)",
    previewSize: { width: 320, height: 568 },
    query: "(max-width: 320px)",
  },
]);


export function ensureStudioComponentsRegistered() {
  if (componentsRegistered) return;

  registerComponents([
    {
      type: "landing-hero",
      component: LandingHero,
      displayName: "Landing Hero",
      description: "Hero section for landing pages.",
      sections: ["Landing Page"],
      props: {
        eyebrow: { type: "string", defaultValue: "Starter website" },
        title: {
          type: "string",
          defaultValue: "Build faster with Next.js and Contentstack",
        },
        description: {
          type: "string",
          control: "large",
          defaultValue:
            "Use this hero as a custom Studio component and bind props to your content entries.",
        },
        ctaLabel: { type: "string", defaultValue: "Get started" },
        ctaHref: { type: "href", defaultValue: "/" },
        imageUrl: { type: "imageurl" },
        imageAlt: { type: "string", defaultValue: "Landing hero image" },
      },
    },
    {
      type: "feature-grid",
      component: FeatureGrid,
      displayName: "Feature Grid",
      description: "Card grid for key features or benefits.",
      sections: ["Landing Page"],
      props: {
        sectionTitle: {
          type: "string",
          defaultValue: "Why teams use this starter",
        },
        items: {
          type: "array",
          items: {
            type: "object",
            properties: {
              title: "string",
              description: { type: "string", control: "large" },
            },
          },
        },
      },
    },

    // ── Apple India Components ────────────────────────────────────────

    {
      type: "promo-banner",
      component: PromoBanner,
      displayName: "Promo Banner",
      description:
        "Slim promotional banner strip, ideal for announcements or offers.",
      sections: ["Apple India"],
      props: {
        message: {
          type: "string",
          defaultValue:
            "Save on Mac and iPad with education pricing.",
        },
        link: {
          type: "object",
          properties: {
            title: { type: "string" },
            href: { type: "href" },
          },
        },
        background_color: { type: "string", defaultValue: "#f5f5f7" },
        text_color: { type: "string", defaultValue: "#1d1d1f" },
      },
    },
    {
      type: "product-hero",
      component: ProductHero,
      displayName: "Product Hero",
      description:
        "Full-width hero section spotlighting a single product with CTAs.",
      sections: ["Apple India"],
      props: {
        product_name: { type: "string", defaultValue: "iPhone 16e" },
        tagline: {
          type: "string",
          defaultValue:
            "Say hello to the latest generation of iPhone.",
        },
        description: { type: "string", control: "large" },
        primary_cta: {
          type: "object",
          properties: {
            title: { type: "string" },
            href: { type: "href" },
          },
        },
        secondary_cta: {
          type: "object",
          properties: {
            title: { type: "string" },
            href: { type: "href" },
          },
        },
        image: { type: "imageurl" },
        image_alt_text: { type: "string", defaultValue: "Product image" },
        theme: { type: "string", defaultValue: "Dark" },
        background_color: { type: "string" },
      },
    },
    {
      type: "product-duo",
      component: ProductDuo,
      displayName: "Product Duo",
      description:
        "Two side-by-side product cards in an Apple-style grid layout.",
      sections: ["Apple India"],
      props: {
        cards: {
          type: "array",
          items: {
            type: "object",
            properties: {
              product_name: { type: "string" },
              tagline: { type: "string", control: "large" },
              description: { type: "string", control: "large" },
              primary_cta: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  href: { type: "href" },
                },
              },
              secondary_cta: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  href: { type: "href" },
                },
              },
              image: { type: "imageurl" },
              image_alt_text: { type: "string" },
              theme: { type: "string" },
              background_color: { type: "string" },
            },
          },
        },
      },
    },
    {
      type: "store-announcement",
      component: StoreAnnouncement,
      displayName: "Store Announcement",
      description:
        "Full-width announcement banner for store openings or events.",
      sections: ["Apple India"],
      props: {
        label: { type: "string", defaultValue: "Apple Borivali" },
        headline: {
          type: "string",
          defaultValue: "Opens on 26 February.",
        },
        cta: {
          type: "object",
          properties: {
            title: { type: "string" },
            href: { type: "href" },
          },
        },
        background_color: { type: "string", defaultValue: "#f5f5f7" },
        text_color: { type: "string", defaultValue: "#1d1d1f" },
        image: { type: "imageurl" },
        image_alt_text: { type: "string", defaultValue: "Store image" },
      },
    },
    {
      type: "apple-navbar",
      component: AppleNavBar,
      displayName: "Apple NavBar",
      description:
        "Sticky top navigation bar with Apple logo, product links, and icons.",
      sections: ["Apple India"],
      props: {
        logo_url: { type: "string", defaultValue: "https://www.apple.com/in/" },
        nav_links: {
          type: "array",
          items: {
            type: "object",
            properties: {
              link: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  href: { type: "href" },
                },
              },
            },
          },
        },
      },
    },
    {
      type: "apple-footer",
      component: AppleFooter,
      displayName: "Apple Footer",
      description:
        "Multi-column footer with links, footnotes, and legal info.",
      sections: ["Apple India"],
      props: {
        columns: {
          type: "array",
          items: {
            type: "object",
            properties: {
              heading: { type: "string" },
              links: {
                type: "array",
                items: {
                  type: "object",
                  properties: {
                    link: {
                      type: "object",
                      properties: {
                        title: { type: "string" },
                        href: { type: "href" },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        footnotes: {
          type: "array",
          items: { type: "string", control: "large" },
        },
        copyright: { type: "string" },
        country_label: { type: "string", defaultValue: "India" },
        country_href: {
          type: "href",
          defaultValue: "https://www.apple.com/choose-country-region/",
        },
      },
    },
    {
      type: "product-page",
      component: ProductPage,
      displayName: "Product Page",
      description:
        "Full product landing page hero with name, headline, description, price, CTAs, and image.",
      sections: ["Apple India"],
      props: {
        product_name: { type: "string", defaultValue: "iPhone 16e" },
        headline: {
          type: "string",
          defaultValue:
            "A new satisfying way to think about iPhone.",
        },
        description: { type: "string", control: "large" },
        primary_cta: {
          type: "object",
          properties: {
            title: { type: "string" },
            href: { type: "href" },
          },
        },
        secondary_cta: {
          type: "object",
          properties: {
            title: { type: "string" },
            href: { type: "href" },
          },
        },
        image: { type: "imageurl" },
        image_alt_text: { type: "string", defaultValue: "Product image" },
        theme: { type: "string", defaultValue: "Dark" },
        background_color: { type: "string" },
        price_label: { type: "string", defaultValue: "From ₹59,900.00" },
      },
    },
    {
      type: "CustomComponentFigma",
      component: CustomComponentFigma,
      displayName: "Custom Component Figma",
      description: "Component generated from Figma design.",
      sections: ["Apple India"],
      props: {
        text: {
          type: "string",
          displayName: "Text Content",
          defaultValue: "CUSTOM COMPONENT FIGMA",
        },
      },
    },
    {
      type: "SamsungMockup",
      component: SamsungMockup,
      displayName: "Samsung Mockup",
      description: "Samsung product mockup with product cards.",
      sections: ["Apple India"],
      props: {
        products: {
          type: "array",
          items: {
            type: "object",
            properties: {
              badgeText: { type: "string" },
              productTitle: { type: "string" },
              productColor: { type: "string" },
              colorOptions: {
                type: "array",
                items: { type: "object", properties: { colorClass: { type: "string" } } },
              },
              storageText: { type: "string" },
              price: { type: "string" },
              mrp: { type: "string" },
              buyButtonLabel: { type: "string" },
              buyButtonLink: { type: "href" },
              learnMoreLabel: { type: "string" },
              learnMoreLink: { type: "href" },
              phoneWrapperClass: { type: "string" },
              phoneScreenClass: { type: "string" },
            },
          },
        },
      },
    },
    {
      type: "ProductCard",
      component: ProductCard,
      displayName: "Product Card",
      description: "Single product card for phone/mockup.",
      sections: ["Apple India"],
      props: {
        badgeText: { type: "string" },
        productTitle: { type: "string" },
        productColor: { type: "string" },
        colorOptions: {
          type: "array",
          items: { type: "object", properties: { colorClass: { type: "string" } } },
        },
        storageText: { type: "string" },
        price: { type: "string" },
        mrp: { type: "string" },
        buyButtonLabel: { type: "string" },
        buyButtonLink: { type: "href" },
        learnMoreLabel: { type: "string" },
        learnMoreLink: { type: "href" },
        phoneWrapperClass: { type: "string" },
        phoneScreenClass: { type: "string" },
      },
    },
    {
      type: "PageRootWithStyles",
      component: PageRootWithStyles,
      displayName: "Carousel Image Section",
      description: "Section with styled image (CSLP tags for CMS integration).",
      sections: ["Apple India"],
      props: {
        src: {
          type: "imageurl",
          displayName: "Image Source",
          defaultValue: "https://composo-image.contentstack.com/525199c2-1ebc-4b7f-9a93-4bdc728b8d72",
        },
        alt: {
          type: "string",
          displayName: "Image Alt Text",
          defaultValue: "Original Image",
        },
      },
    },
  ]);

  componentsRegistered = true;
}
