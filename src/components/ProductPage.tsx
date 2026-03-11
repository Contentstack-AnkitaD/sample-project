import type { CSSProperties } from "react";

type LinkField = {
  title?: string;
  href?: string;
};

type ProductPageProps = {
  product_name?: string;
  headline?: string;
  description?: string;
  primary_cta?: LinkField;
  secondary_cta?: LinkField;
  image?: string | { url?: string } | null;
  image_alt_text?: string;
  theme?: "Dark" | "Light";
  background_color?: string;
  price_label?: string;
};

export function ProductPage({
  product_name = "iPhone 16e",
  headline = "A new satisfying way to think about iPhone.",
  description = "The new iPhone 16e brings Apple Intelligence to a remarkably capable iPhone at a more affordable price.",
  primary_cta = { title: "Learn more", href: "#" },
  secondary_cta = { title: "Buy", href: "#" },
  image,
  image_alt_text = "Product image",
  theme = "Dark",
  background_color,
  price_label = "From ₹59,900.00",
}: ProductPageProps) {
  const isDark = theme === "Dark";
  const bg = background_color || (isDark ? "#000000" : "#ffffff");
  const textColor = isDark ? "#f5f5f7" : "#1d1d1f";
  const subtextColor = isDark ? "#a1a1a6" : "#6e6e73";
  const linkColor = isDark ? "#2997ff" : "#0066cc";
  const imageUrl = typeof image === "string" ? image : image?.url;

  return (
    <section style={{ ...styles.section, backgroundColor: bg }}>
      <div style={styles.content}>
        <h1 style={{ ...styles.productName, color: textColor }}>
          {product_name}
        </h1>
        <h2 style={{ ...styles.headline, color: textColor }}>{headline}</h2>
        {description && (
          <p style={{ ...styles.description, color: subtextColor }}>
            {description}
          </p>
        )}
        {price_label && (
          <p style={{ ...styles.price, color: textColor }}>{price_label}</p>
        )}
        <div style={styles.ctaRow}>
          {primary_cta?.title && (
            <a
              href={primary_cta.href || "#"}
              style={{
                ...styles.primaryCta,
                backgroundColor: linkColor,
              }}
            >
              {primary_cta.title}
            </a>
          )}
          {secondary_cta?.title && (
            <a
              href={secondary_cta.href || "#"}
              style={{ ...styles.secondaryCta, color: linkColor }}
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
    padding: "80px 24px 0",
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
    margin: "0 0 8px",
    fontSize: "clamp(48px, 8vw, 80px)",
    fontWeight: 700,
    lineHeight: 1.03,
    letterSpacing: "-0.035em",
  },
  headline: {
    margin: "0 0 12px",
    fontSize: "clamp(24px, 4vw, 32px)",
    fontWeight: 400,
    lineHeight: 1.16,
  },
  description: {
    margin: "0 auto 16px",
    maxWidth: 600,
    fontSize: 19,
    lineHeight: 1.47,
  },
  price: {
    margin: "0 0 20px",
    fontSize: 17,
    fontWeight: 400,
  },
  ctaRow: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    marginTop: 8,
  },
  primaryCta: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "12px 24px",
    borderRadius: 980,
    color: "#ffffff",
    fontSize: 17,
    fontWeight: 400,
    textDecoration: "none",
    minWidth: 120,
  },
  secondaryCta: {
    fontSize: 21,
    fontWeight: 400,
    textDecoration: "none",
  },
  imageWrap: {
    maxWidth: 900,
    margin: "48px auto 0",
  },
  img: {
    width: "100%",
    height: "auto",
    display: "block",
    objectFit: "contain",
  },
};
