import type { CSSProperties } from "react";

type LinkField = {
  title?: string;
  href?: string;
};

type ProductHeroProps = {
  product_name?: string;
  tagline?: string;
  description?: string;
  primary_cta?: LinkField;
  secondary_cta?: LinkField;
  image?: string | { url?: string } | null;
  image_alt_text?: string;
  theme?: "Dark" | "Light";
  background_color?: string;
};

export function ProductHero({
  product_name = "iPhone 16e",
  tagline = "Say hello to the latest generation of iPhone.",
  description = "",
  primary_cta = { title: "Learn more", href: "#" },
  secondary_cta = { title: "Shop iPhone", href: "#" },
  image,
  image_alt_text = "Product image",
  theme = "Dark",
  background_color,
}: ProductHeroProps) {
  const isDark = theme === "Dark";
  const bg = background_color || (isDark ? "#000000" : "#f5f5f7");
  const textColor = isDark ? "#f5f5f7" : "#1d1d1f";
  const linkColor = isDark ? "#2997ff" : "#0066cc";
  const imageUrl = typeof image === "string" ? image : image?.url;

  return (
    <section style={{ ...styles.section, backgroundColor: bg }}>
      <div style={styles.content}>
        <h2 style={{ ...styles.productName, color: textColor }}>
          {product_name}
        </h2>
        <p style={{ ...styles.tagline, color: textColor }}>{tagline}</p>
        {description && (
          <p
            style={{
              ...styles.description,
              color: isDark ? "#a1a1a6" : "#6e6e73",
            }}
          >
            {description}
          </p>
        )}
        <div style={styles.ctaRow}>
          {primary_cta?.title && (
            <a
              href={primary_cta.href || "#"}
              style={{ ...styles.cta, color: linkColor }}
            >
              {primary_cta.title} {">"}
            </a>
          )}
          {secondary_cta?.title && (
            <a
              href={secondary_cta.href || "#"}
              style={{ ...styles.cta, color: linkColor }}
            >
              {secondary_cta.title} {">"}
            </a>
          )}
        </div>
      </div>
      {imageUrl && (
        <div style={styles.imageWrap}>
          <img src={imageUrl} alt={image_alt_text} style={styles.img} />
        </div>
      )}
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  section: {
    padding: "56px 24px 0",
    textAlign: "center",
    overflow: "hidden",
    fontFamily:
      '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
  },
  content: {
    maxWidth: 820,
    margin: "0 auto",
  },
  productName: {
    margin: "0 0 4px",
    fontSize: "clamp(40px, 7vw, 56px)",
    fontWeight: 700,
    lineHeight: 1.05,
    letterSpacing: "-0.025em",
  },
  tagline: {
    margin: "6px 0 0",
    fontSize: "clamp(20px, 3vw, 28px)",
    fontWeight: 400,
    lineHeight: 1.2,
  },
  description: {
    margin: "12px 0 0",
    fontSize: 17,
    lineHeight: 1.47,
  },
  ctaRow: {
    display: "flex",
    justifyContent: "center",
    gap: 30,
    marginTop: 18,
  },
  cta: {
    fontSize: 21,
    fontWeight: 400,
    textDecoration: "none",
  },
  imageWrap: {
    maxWidth: 700,
    margin: "40px auto 0",
  },
  img: {
    width: "100%",
    height: "auto",
    display: "block",
    objectFit: "contain",
  },
};
