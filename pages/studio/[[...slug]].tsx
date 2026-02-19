import {
  StudioComponent,
  extractStyles,
  type StudioComponentSpecOptions,
} from "@contentstack/studio-react";
import Head from "next/head";
import { GetServerSidePropsContext } from "next";
import { studioClient } from "../../src/studio";
import { jsonSafe } from "../../src/serialize";
import { StudioRefreshOnSave } from "../../src/StudioRefreshOnSave";

interface StudioPageProps {
  studioProps: StudioComponentSpecOptions;
  styleSheet: string;
  compositionUid: string;
}

export default function StudioPage({
  studioProps,
  styleSheet,
  compositionUid,
}: StudioPageProps) {
  return (
    <>
      <Head>
        <title>Studio: {compositionUid}</title>
        {styleSheet && <style dangerouslySetInnerHTML={{ __html: styleSheet }} />}
      </Head>
      <StudioRefreshOnSave />
      <StudioComponent specOptions={studioProps} />
    </>
  );
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  try {
    const { query, params } = context;
    const slug = (params?.slug as string[] | undefined) ?? [];
    // Use first path segment as composition UID, or fallback to query.uid or env default
    const compositionUid =
      slug[0] ??
      (query.uid as string) ??
      process.env.NEXT_PUBLIC_STUDIO_COMPOSITION_UID ??
      "page";

    const studioProps = await studioClient.fetchCompositionData({
      searchQuery: query,
      compositionUid,
    });

    const styleSheet = extractStyles(
      studioProps.spec != null ? [studioProps.spec] : []
    );

    return {
      props: {
        studioProps: jsonSafe(studioProps),
        styleSheet,
        compositionUid,
      },
    };
  } catch (error) {
    console.error("Error fetching composition data", error);
    return { notFound: true };
  }
}
