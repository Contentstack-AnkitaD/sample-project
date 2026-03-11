import { notFound } from "next/navigation";
import { fetchComposition } from "../../src/fetchComposition";
import { StudioPageClient } from "../../src/StudioPageClient";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

const SLUG_TO_COMPOSITION: Record<string, string> = {
  iphone: "iphone-page",
  mac: "mac-page",
  ipad: "ipad-page",
  watch: "watch-page",
  airpods: "airpods-page",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pageName = slug.join(" / ");
  return {
    title: `${pageName.charAt(0).toUpperCase() + pageName.slice(1)} - Apple (India)`,
  };
}

export default async function DynamicPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;

  const compositionUid =
    SLUG_TO_COMPOSITION[slug[0]] ??
    (resolvedSearchParams.uid as string | undefined) ??
    slug[0];

  const data = await fetchComposition(compositionUid, resolvedSearchParams);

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
