import type { CSSProperties } from "react";

type LinkField = {
  title?: string;
  href?: string;
};

type PromoBannerProps = {
  message?: string;
  link?: LinkField;
  background_color?: string;
  text_color?: string;
};

export function PromoBanner({
  message = "Save on Mac and iPad with education pricing.",
  link = { title: "Shop", href: "#" },
  background_color = "#f5f5f7",
  text_color = "#1d1d1f",
}: PromoBannerProps) {
  return (
    <div
      style={{
        ...styles.banner,
        backgroundColor: background_color,
        color: text_color,
      }}
    >
      <p style={styles.text}>
        {message}{" "}
        {link?.title && (
          <a
            href={link.href || "#"}
            style={{ ...styles.link, color: "#2997ff" }}
          >
            {link.title} {">"}
          </a>
        )}
      </p>
    </div>
  );
}

const styles: Record<string, CSSProperties> = {
  banner: {
    padding: "12px 24px",
    textAlign: "center",
    fontFamily:
      '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
  },
  text: {
    margin: 0,
    fontSize: 14,
    lineHeight: 1.47,
  },
  link: {
    textDecoration: "underline",
    fontWeight: 400,
  },
};
