import { notFound } from "next/navigation";
import { fetchComposition } from "../../src/fetchComposition";
import { StudioPageClient } from "../../src/StudioPageClient";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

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

  const url = `/${slug.join("/")}`;
  // Allow an explicit UID override via ?uid= (e.g. from studio preview links).
  const compositionUid = resolvedSearchParams.uid as string | undefined;

  const data = await fetchComposition({ url, compositionUid }, resolvedSearchParams);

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
