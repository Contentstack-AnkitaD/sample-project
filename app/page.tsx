import { notFound } from "next/navigation";
import { fetchComposition } from "../src/fetchComposition";
import { StudioPageClient } from "../src/StudioPageClient";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Apple (India) – Clone",
  description:
    "Apple India landing page clone built with Contentstack Studio components.",
};

export const dynamic = "force-dynamic";

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;
  const compositionUid =
    (process.env.NEXT_PUBLIC_STUDIO_COMPOSITION_UID as string) || undefined;

  const data = await fetchComposition({ url: "/", compositionUid }, resolvedSearchParams);

  console.info(" ## data", data);

  if (!data) {
    notFound();
  }

  return (
    <main style={{ minHeight: "100vh" }}>
      <StudioPageClient
        studioProps={data.studioProps}
        styleSheet={data.styleSheet}
      />
    </main>
  );
}
