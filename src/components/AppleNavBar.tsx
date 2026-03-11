import type { CSSProperties } from "react";

type LinkField = {
  title?: string;
  href?: string;
};

type NavLinkItem = {
  link?: LinkField;
};

type AppleNavBarProps = {
  logo_url?: string;
  nav_links?: NavLinkItem[];
};

import appleLogo from "../assets/apple-logo.png";

const DEFAULT_NAV_LINKS: NavLinkItem[] = [
  { link: { title: "Store", href: "/" } },
  { link: { title: "Mac", href: "/mac" } },
  { link: { title: "iPad", href: "/ipad" } },
  { link: { title: "iPhone", href: "/iphone" } },
  { link: { title: "Watch", href: "/watch" } },
  { link: { title: "AirPods", href: "/airpods" } },
  { link: { title: "TV & Home", href: "/tv-home" } },
  { link: { title: "Entertainment", href: "/entertainment" } },
  { link: { title: "Accessories", href: "/accessories" } },
  { link: { title: "Support", href: "/support" } },
];

export function AppleNavBar({
  logo_url = "https://www.apple.com/in/",
  nav_links = DEFAULT_NAV_LINKS,
}: AppleNavBarProps) {
  const links = Array.isArray(nav_links) ? nav_links : DEFAULT_NAV_LINKS;

  return (
    <nav style={styles.nav}>
      <div style={styles.inner}>
        <a href={logo_url} style={styles.logoLink} aria-label="Apple">
          <img
            src={typeof appleLogo === "string" ? appleLogo : appleLogo.src}
            alt="Apple"
            style={styles.logoImg}
          />
        </a>
        <ul style={styles.ul}>
          {links.map((item, i) => (
            <li key={`${item.link?.title}-${i}`} style={styles.li}>
              <a href={item.link?.href || "#"} style={styles.a}>
                {item.link?.title}
              </a>
            </li>
          ))}
        </ul>
        <div style={styles.icons}>
          <button style={styles.iconBtn} aria-label="Search">
            <svg width="15" height="44" viewBox="0 0 15 44">
              <path
                d="M14.298 27.202l-3.87-3.87c.701-.929 1.122-2.081 1.122-3.332 0-3.032-2.468-5.5-5.5-5.5S.55 16.968.55 20c0 3.032 2.468 5.5 5.5 5.5 1.251 0 2.403-.421 3.332-1.122l3.87 3.87a.749.749 0 001.046 0 .749.749 0 000-1.046zM1.55 20c0-2.481 2.019-4.5 4.5-4.5s4.5 2.019 4.5 4.5-2.019 4.5-4.5 4.5-4.5-2.019-4.5-4.5z"
                fill="#f5f5f7"
              />
            </svg>
          </button>
          <button style={styles.iconBtn} aria-label="Shopping bag">
            <svg width="14" height="44" viewBox="0 0 14 44">
              <path
                d="M11.3 16.05H2.7A1.7 1.7 0 001 17.75v10.5A1.7 1.7 0 002.7 29.95h8.6a1.7 1.7 0 001.7-1.7v-10.5a1.7 1.7 0 00-1.7-1.7zM7 14.05a2.5 2.5 0 00-2.5 2.5h1a1.5 1.5 0 013 0h1A2.5 2.5 0 007 14.05z"
                fill="none"
                stroke="#f5f5f7"
                strokeWidth="1"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
}

const styles: Record<string, CSSProperties> = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 9999,
    backgroundColor: "rgba(29,29,31,0.92)",
    backdropFilter: "saturate(180%) blur(20px)",
    WebkitBackdropFilter: "saturate(180%) blur(20px)",
    fontFamily:
      '"SF Pro Text", -apple-system, BlinkMacSystemFont, "Helvetica Neue", sans-serif',
  },
  inner: {
    maxWidth: 1024,
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: 44,
    padding: "0 16px",
  },
  logoLink: {
    display: "flex",
    alignItems: "center",
    textDecoration: "none",
    flexShrink: 0,
  },
  logoImg: {
    height: 18,
    width: "auto",
    filter: "invert(1)",
  },
  ul: {
    display: "flex",
    listStyle: "none",
    margin: 0,
    padding: 0,
    gap: 0,
    flex: 1,
    justifyContent: "center",
  },
  li: {
    padding: "0 10px",
  },
  a: {
    color: "#f5f5f7",
    textDecoration: "none",
    fontSize: 12,
    fontWeight: 400,
    letterSpacing: "0.008em",
    opacity: 0.8,
    transition: "opacity 0.3s",
  },
  icons: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    flexShrink: 0,
  },
  iconBtn: {
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "0 4px",
    display: "flex",
    alignItems: "center",
  },
};
