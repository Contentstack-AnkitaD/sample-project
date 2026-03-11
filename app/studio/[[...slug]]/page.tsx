import { notFound } from "next/navigation";
import { fetchComposition } from "../../../src/fetchComposition";
import { StudioPageClient } from "../../../src/StudioPageClient";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const label =
    slug?.[0] ?? process.env.NEXT_PUBLIC_STUDIO_COMPOSITION_UID ?? "preview";
  return { title: `Studio: ${label}` };
}

export default async function StudioPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;

  const compositionUid =
    slug?.[0] ??
    (resolvedSearchParams.uid as string | undefined) ??
    process.env.NEXT_PUBLIC_STUDIO_COMPOSITION_UID ??
    undefined;

  // Studio preview supports both UID-based (free-form / section compositions)
  // and URL-based routing. When no UID is resolvable, fall back to "/" so the
  // SDK can still find a page composition by its stored URL.
  const data = await fetchComposition(
    { compositionUid, url: compositionUid ? undefined : "/" },
    resolvedSearchParams
  );

  if (!data) {
    notFound();
  }

  return (
    <StudioPageClient
      studioProps={data.studioProps}
      styleSheet={data.styleSheet}
    />
  );
}
