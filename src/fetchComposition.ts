import {
  extractStyles,
  type StudioComponentSpecOptions,
} from "@contentstack/studio-react";
import { studioClient } from "./studio";
import { jsonSafe } from "./serialize";

export interface CompositionData {
  studioProps: StudioComponentSpecOptions;
  styleSheet: string;
  compositionUid: string;
}

export async function fetchComposition(
  compositionUid: string,
  searchParams: Record<string, string | string[] | undefined>
): Promise<CompositionData | null> {
  try {
    console.log("[fetchComposition]", { compositionUid, searchParams });

    const studioProps = await studioClient.fetchCompositionData({
      searchQuery: searchParams,
      compositionUid,
    });

    const styleSheet = extractStyles(
      studioProps.spec != null ? [studioProps.spec] : []
    );

    return {
      studioProps: jsonSafe(studioProps),
      styleSheet,
      compositionUid,
    };
  } catch (error) {
    console.error("Error fetching composition data", error);
    return null;
  }
}
