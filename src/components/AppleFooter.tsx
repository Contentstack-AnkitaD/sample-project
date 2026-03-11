import type { CSSProperties } from "react";

type LinkField = {
  title?: string;
  href?: string;
};

type FooterLinkItem = {
  link?: LinkField;
};

type FooterColumn = {
  heading?: string;
  links?: FooterLinkItem[];
};

type AppleFooterProps = {
  columns?: FooterColumn[];
  footnotes?: string[];
  copyright?: string;
  country_label?: string;
  country_href?: string;
};

const DEFAULT_COLUMNS: FooterColumn[] = [
  {
    heading: "Shop and Learn",
    links: [
      { link: { title: "Store", href: "https://www.apple.com/in/shop" } },
      { link: { title: "Mac", href: "https://www.apple.com/in/mac/" } },
      { link: { title: "iPad", href: "https://www.apple.com/in/ipad/" } },
      { link: { title: "iPhone", href: "https://www.apple.com/in/iphone/" } },
      { link: { title: "Watch", href: "https://www.apple.com/in/watch/" } },
      { link: { title: "AirPods", href: "https://www.apple.com/in/airpods/" } },
      { link: { title: "TV & Home", href: "https://www.apple.com/in/tv-home/" } },
      { link: { title: "AirTag", href: "https://www.apple.com/in/airtag/" } },
      { link: { title: "Accessories", href: "https://www.apple.com/in/shop/accessories" } },
    ],
  },
  {
    heading: "Services",
    links: [
      { link: { title: "Apple Music", href: "https://www.apple.com/in/apple-music/" } },
      { link: { title: "Apple TV+", href: "https://www.apple.com/in/apple-tv-plus/" } },
      { link: { title: "Apple Arcade", href: "https://www.apple.com/in/apple-arcade/" } },
      { link: { title: "iCloud", href: "https://www.apple.com/in/icloud/" } },
      { link: { title: "Apple Books", href: "https://www.apple.com/in/apple-books/" } },
      { link: { title: "Apple Podcasts", href: "https://www.apple.com/in/apple-podcasts/" } },
      { link: { title: "App Store", href: "https://www.apple.com/in/app-store/" } },
    ],
  },
  {
    heading: "Apple Store",
    links: [
      { link: { title: "Find a Store", href: "https://www.apple.com/in/retail/" } },
      { link: { title: "Genius Bar", href: "https://www.apple.com/in/retail/geniusbar/" } },
      { link: { title: "Today at Apple", href: "https://www.apple.com/in/today/" } },
      { link: { title: "Apple Trade In", href: "https://www.apple.com/in/shop/goto/trade_in" } },
      { link: { title: "Financing", href: "https://www.apple.com/in/shop/goto/financing" } },
      { link: { title: "Order Status", href: "https://www.apple.com/in/shop/goto/order/list" } },
      { link: { title: "Shopping Help", href: "https://www.apple.com/in/shop/help" } },
    ],
  },
  {
    heading: "For Business",
    links: [
      { link: { title: "Apple and Business", href: "https://www.apple.com/in/business/" } },
      { link: { title: "Shop for Business", href: "https://www.apple.com/in/retail/business/" } },
    ],
  },
  {
    heading: "For Education",
    links: [
      { link: { title: "Apple and Education", href: "https://www.apple.com/in/education/" } },
      { link: { title: "Shop for Education", href: "https://www.apple.com/in-edu/store" } },
    ],
  },
  {
    heading: "Apple Values",
    links: [
      { link: { title: "Accessibility", href: "https://www.apple.com/in/accessibility/" } },
      { link: { title: "Environment", href: "https://www.apple.com/in/environment/" } },
      { link: { title: "Privacy", href: "https://www.apple.com/in/privacy/" } },
      { link: { title: "Supply Chain", href: "https://www.apple.com/in/supply-chain/" } },
    ],
  },
];

const DEFAULT_FOOTNOTES = [
  "* Pricing is after education discount. Education pricing is available to current and newly accepted university students and their parents, as well as teachers and staff at all levels.",
  "** No Cost EMI available with different tenure options on select bank credit cards. Terms and conditions apply.",
  "1. AirPods Pro require an iPhone or iPad with the latest version of iOS or iPadOS.",
];

export function AppleFooter({
  columns = DEFAULT_COLUMNS,
  footnotes = DEFAULT_FOOTNOTES,
  copyright = `Copyright \u00a9 ${new Date().getFullYear()} Apple Inc. All rights reserved.`,
  country_label = "India",
  country_href = "https://www.apple.com/choose-country-region/",
}: AppleFooterProps) {
  const cols = Array.isArray(columns) ? columns : DEFAULT_COLUMNS;
  const notes = Array.isArray(footnotes) ? footnotes : DEFAULT_FOOTNOTES;

  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        {notes.length > 0 && (
          <div style={styles.footnotes}>
            {notes.map((note, i) => (
              <p key={i} style={styles.footnote}>
                {note}
              </p>
            ))}
          </div>
        )}

        <div style={styles.divider} />

        <div style={styles.columnsGrid}>
          {cols.map((col, i) => (
            <div key={`${col.heading}-${i}`} style={styles.column}>
              <h4 style={styles.colHeading}>{col.heading}</h4>
              <ul style={styles.colList}>
                {(col.links || []).map((item, j) => (
                  <li key={`${item.link?.title}-${j}`} style={styles.colLi}>
                    <a href={item.link?.href || "#"} style={styles.colLink}>
                      {item.link?.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div style={styles.divider} />

        <div style={styles.bottom}>
          <p style={styles.copyright}>{copyright}</p>
          <div style={styles.bottomLinks}>
            <a href="https://www.apple.com/in/legal/privacy/" style={styles.bottomLink}>
              Privacy Policy
            </a>
            <span style={styles.sep}>|</span>
            <a href="https://www.apple.com/in/legal/internet-services/terms/site.html" style={styles.bottomLink}>
              Terms of Use
            </a>
            <span style={styles.sep}>|</span>
            <a href="https://www.apple.com/in/legal/sales-support/" style={styles.bottomLink}>
              Sales and Refunds
            </a>
            <span style={styles.sep}>|</span>
            <a href="https://www.apple.com/in/legal/" style={styles.bottomLink}>
              Legal
            </a>
            <span style={styles.sep}>|</span>
            <a href="https://www.apple.com/in/sitemap/" style={styles.bottomLink}>
              Site Map
            </a>
          </div>
          <a href={country_href} style={styles.countryLink}>
            {country_label}
          </a>
        </div>
      </div>
    </footer>
  );
}

const styles: Record<string, CSSProperties> = {
  footer: {
    backgroundColor: "#f5f5f7",
    padding: "18px 0 34px",
    marginTop: 12,
    fontFamily:
      '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
  },
  inner: {
    maxWidth: 980,
    margin: "0 auto",
    padding: "0 22px",
  },
  footnotes: {
    paddingBottom: 14,
  },
  footnote: {
    margin: "0 0 6px",
    fontSize: 12,
    lineHeight: 1.5,
    color: "#6e6e73",
  },
  divider: {
    height: 1,
    backgroundColor: "#d2d2d7",
    margin: "8px 0 16px",
  },
  columnsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
    gap: "0 24px",
  },
  column: {
    marginBottom: 20,
  },
  colHeading: {
    margin: "0 0 8px",
    fontSize: 12,
    fontWeight: 600,
    color: "#1d1d1f",
    letterSpacing: "0.005em",
  },
  colList: {
    listStyle: "none",
    margin: 0,
    padding: 0,
  },
  colLi: {
    marginBottom: 6,
  },
  colLink: {
    fontSize: 12,
    color: "#424245",
    textDecoration: "none",
    lineHeight: 1.33,
  },
  bottom: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    gap: "4px 12px",
  },
  copyright: {
    margin: 0,
    fontSize: 12,
    color: "#6e6e73",
  },
  bottomLinks: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    flex: 1,
  },
  bottomLink: {
    fontSize: 12,
    color: "#424245",
    textDecoration: "none",
  },
  sep: {
    color: "#d2d2d7",
    fontSize: 12,
  },
  countryLink: {
    fontSize: 12,
    color: "#424245",
    textDecoration: "none",
    marginLeft: "auto",
  },
};
