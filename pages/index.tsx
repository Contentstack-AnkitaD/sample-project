import {
  StudioComponent,
  extractStyles,
  type StudioComponentSpecOptions,
} from "@contentstack/studio-react";
import Head from "next/head";
import { GetServerSidePropsContext } from "next";
import { studioClient } from "../src/studio";
import { jsonSafe } from "../src/serialize";
import { StudioRefreshOnSave } from "../src/StudioRefreshOnSave";

interface HomeProps {
  studioProps: StudioComponentSpecOptions;
  styleSheet: string;
}

export default function Home({ studioProps, styleSheet }: HomeProps) {
  return (
    <>
      <Head>
        {styleSheet && <style dangerouslySetInnerHTML={{ __html: styleSheet }} />}
      </Head>
      <StudioRefreshOnSave />
      <StudioComponent specOptions={studioProps} />
    </>
  );
}

export async function getServerSideProps(context: GetServerSidePropsContext) {
  try {
    const { query: searchQuery } = context;
    const compositionUid =
      (process.env.NEXT_PUBLIC_STUDIO_COMPOSITION_UID as string) || "page";

    const studioProps = await studioClient.fetchCompositionData({
      searchQuery,
      compositionUid,
    });

    const styleSheet = extractStyles(
      studioProps.spec != null ? [studioProps.spec] : []
    );

    return {
      props: {
        studioProps: jsonSafe(studioProps),
        styleSheet,
      },
    };
  } catch (error) {
    console.error("Error fetching composition data", error);
    return { notFound: true };
  }
}
