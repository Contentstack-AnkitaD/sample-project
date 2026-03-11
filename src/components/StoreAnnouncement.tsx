import type { CSSProperties } from "react";

type LinkField = {
  title?: string;
  href?: string;
};

type StoreAnnouncementProps = {
  label?: string;
  headline?: string;
  cta?: LinkField;
  background_color?: string;
  text_color?: string;
  image?: string | { url?: string } | null;
  image_alt_text?: string;
};

export function StoreAnnouncement({
  label = "Apple Borivali",
  headline = "Opens on 26 February.",
  cta = { title: "Learn more", href: "#" },
  background_color = "#f5f5f7",
  text_color = "#1d1d1f",
  image,
  image_alt_text = "Store image",
}: StoreAnnouncementProps) {
  const imageUrl = typeof image === "string" ? image : image?.url;

  return (
    <section style={{ ...styles.section, backgroundColor: background_color }}>
      <div style={styles.content}>
        {label && (
          <p style={{ ...styles.label, color: "#6e6e73" }}>{label}</p>
        )}
        <h2 style={{ ...styles.title, color: text_color }}>{headline}</h2>
        {cta?.title && (
          <a href={cta.href || "#"} style={styles.cta}>
            {cta.title} {">"}
          </a>
        )}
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
    margin: "12px 12px 0",
    borderRadius: 18,
    padding: "48px 24px 0",
    textAlign: "center",
    overflow: "hidden",
    fontFamily:
      '"SF Pro Display", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
  },
  content: {
    maxWidth: 820,
    margin: "0 auto",
  },
  label: {
    margin: "0 0 2px",
    fontSize: 17,
    fontWeight: 600,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  },
  title: {
    margin: "0 0 12px",
    fontSize: "clamp(28px, 5vw, 48px)",
    fontWeight: 700,
    lineHeight: 1.08,
    letterSpacing: "-0.025em",
  },
  cta: {
    fontSize: 21,
    fontWeight: 400,
    textDecoration: "none",
    color: "#0066cc",
  },
  imageWrap: {
    maxWidth: 980,
    margin: "32px auto 0",
  },
  img: {
    width: "100%",
    height: "auto",
    display: "block",
    objectFit: "contain",
  },
};
