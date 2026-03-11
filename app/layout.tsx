import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contentstack Studio SSR",
  description:
    "Studio SSR landing page rendered with Contentstack Studio components.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
