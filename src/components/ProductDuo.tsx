import type { CSSProperties } from "react";

type LinkField = {
  title?: string;
  href?: string;
};

type ProductCardItem = {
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

type ProductDuoProps = {
  cards?: ProductCardItem[];
};

function ProductCard({
  product_name = "Product",
  tagline = "",
  description = "",
  primary_cta = { title: "Learn more", href: "#" },
  secondary_cta,
  image,
  image_alt_text = "Product image",
  theme = "Light",
  background_color,
}: ProductCardItem) {
  const isDark = theme === "Dark";
  const bg = background_color || (isDark ? "#000000" : "#f5f5f7");
  const textColor = isDark ? "#f5f5f7" : "#1d1d1f";
  const linkColor = isDark ? "#2997ff" : "#0066cc";
  const imageUrl = typeof image === "string" ? image : image?.url;

  return (
    <div style={{ ...styles.card, backgroundColor: bg }}>
      <div style={styles.cardContent}>
        <h3 style={{ ...styles.productName, color: textColor }}>
          {product_name}
        </h3>
        {tagline && (
          <p style={{ ...styles.tagline, color: textColor }}>{tagline}</p>
        )}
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
    </div>
  );
}

export function ProductDuo({ cards = [] }: ProductDuoProps) {
  const normalizedCards = Array.isArray(cards) ? cards : [];

  return (
    <section style={styles.section}>
      <div style={styles.grid}>
        {normalizedCards.map((card, index) => (
          <ProductCard
            key={`${card.product_name ?? "card"}-${index}`}
            {...card}
          />
        ))}
      </div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  section: {
    padding: "12px 12px 0",
    fontFamily:
      '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: 12,
    maxWidth: 1680,
    margin: "0 auto",
  },
  card: {
    borderRadius: 18,
    overflow: "hidden",
    textAlign: "center",
    padding: "48px 24px 0",
    minHeight: 580,
    display: "flex",
    flexDirection: "column",
  },
  cardContent: {
    flex: "0 0 auto",
  },
  productName: {
    margin: "0 0 4px",
    fontSize: "clamp(28px, 4vw, 40px)",
    fontWeight: 700,
    lineHeight: 1.1,
    letterSpacing: "-0.02em",
  },
  tagline: {
    margin: "6px 0 0",
    fontSize: "clamp(16px, 2vw, 21px)",
    fontWeight: 400,
    lineHeight: 1.24,
  },
  description: {
    margin: "8px auto 0",
    maxWidth: 480,
    fontSize: 14,
    lineHeight: 1.47,
  },
  ctaRow: {
    display: "flex",
    justifyContent: "center",
    gap: 24,
    marginTop: 14,
  },
  cta: {
    fontSize: 17,
    fontWeight: 400,
    textDecoration: "none",
  },
  imageWrap: {
    flex: 1,
    display: "flex",
    alignItems: "flex-end",
    justifyContent: "center",
    marginTop: 28,
    overflow: "hidden",
  },
  img: {
    maxWidth: "100%",
    maxHeight: 400,
    display: "block",
    objectFit: "contain",
  },
};
