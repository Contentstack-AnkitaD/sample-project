import type { CSSProperties } from "react";

type LandingHeroProps = {
  eyebrow?: string;
  title?: string;
  description?: string;
  ctaLabel?: string;
  ctaHref?: string;
  imageUrl?: string;
  imageAlt?: string;
};

export function LandingHero({
  eyebrow = "Starter website",
  title = "Build faster with Next.js and Contentstack",
  description = "Use this hero as a custom Studio component and bind each prop to your entry fields.",
  ctaLabel = "Get started",
  ctaHref = "/",
  imageUrl,
  imageAlt = "Landing hero image",
}: LandingHeroProps) {
  return (
    <section style={styles.hero}>
      <div>
        <p style={styles.eyebrow}>{eyebrow}</p>
        <h1 style={styles.h1}>{title}</h1>
        <p style={styles.description}>{description}</p>
        <a href={ctaHref} style={styles.cta}>
          {ctaLabel}
        </a>
      </div>

      {imageUrl ? (
        <div style={styles.imageWrap}>
          <img src={imageUrl} alt={imageAlt} style={styles.img} />
        </div>
      ) : null}
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  hero: {
    maxWidth: 1120,
    margin: "0 auto",
    padding: "56px 24px",
    display: "grid",
    gridTemplateColumns: "1.1fr 0.9fr",
    gap: 28,
    alignItems: "center",
  },
  eyebrow: {
    margin: "0 0 10px",
    fontSize: 12,
    fontWeight: 700,
    textTransform: "uppercase",
    letterSpacing: "0.08em",
    color: "#4338ca",
  },
  h1: {
    margin: "0 0 14px",
    fontSize: "clamp(30px, 5vw, 56px)",
    lineHeight: 1.1,
    letterSpacing: "-0.02em",
    color: "#0f172a",
  },
  description: {
    margin: "0 0 24px",
    fontSize: 18,
    lineHeight: 1.7,
    color: "#334155",
  },
  cta: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
    padding: "12px 18px",
    background: "#312e81",
    color: "#fff",
    textDecoration: "none",
    fontWeight: 600,
  },
  imageWrap: {
    borderRadius: 14,
    border: "1px solid #e2e8f0",
    overflow: "hidden",
    background: "#fff",
    boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)",
  },
  img: {
    width: "100%",
    display: "block",
    height: "auto",
    objectFit: "cover",
  },
};
