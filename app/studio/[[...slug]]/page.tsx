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
  const compositionUid =
    slug?.[0] ?? process.env.NEXT_PUBLIC_STUDIO_COMPOSITION_UID ?? "page";
  return { title: `Studio: ${compositionUid}` };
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
    "page";

  const data = await fetchComposition(compositionUid, resolvedSearchParams);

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
