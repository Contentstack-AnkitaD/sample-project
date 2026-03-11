import type { CSSProperties } from "react";

type FeatureItem = {
  title?: string;
  description?: string;
};

type FeatureGridProps = {
  sectionTitle?: string;
  items?: FeatureItem[];
};

export function FeatureGrid({
  sectionTitle = "Why teams use this starter",
  items = [
    { title: "SSR ready", description: "Renders fast and SEO-friendly pages." },
    {
      title: "Studio-powered",
      description:
        "Compose and edit sections visually in Contentstack Studio.",
    },
    {
      title: "Content bindings",
      description:
        "Bind component props directly to your content model fields.",
    },
  ],
}: FeatureGridProps) {
  const normalizedItems = Array.isArray(items) ? items : [];

  return (
    <section style={styles.section}>
      <div style={styles.inner}>
        <h2 style={styles.h2}>{sectionTitle}</h2>
        <div style={styles.grid}>
          {normalizedItems.map((item, index) => (
            <article
              style={styles.card}
              key={`${item.title ?? "item"}-${index}`}
            >
              <h3 style={styles.h3}>{item.title ?? "Feature"}</h3>
              <p style={styles.p}>{item.description ?? ""}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const styles: Record<string, CSSProperties> = {
  section: {
    padding: "12px 24px 64px",
  },
  inner: {
    maxWidth: 1120,
    margin: "0 auto",
  },
  h2: {
    margin: "0 0 16px",
    fontSize: "clamp(24px, 3vw, 34px)",
    color: "#0f172a",
    letterSpacing: "-0.01em",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
    gap: 14,
  },
  card: {
    border: "1px solid #e2e8f0",
    borderRadius: 12,
    padding: 18,
    background: "#fff",
    boxShadow: "0 8px 24px rgba(15, 23, 42, 0.06)",
  },
  h3: {
    margin: "0 0 8px",
    fontSize: 18,
    color: "#0f172a",
  },
  p: {
    margin: 0,
    color: "#334155",
    lineHeight: 1.6,
  },
};
