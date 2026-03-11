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

export interface FetchCompositionOptions {
  /** URL-based lookup – e.g. "/iphone" or "/". Takes priority over compositionUid when both are provided. */
  url?: string;
  /** UID-based lookup. Used as a fallback when no url is supplied (e.g. studio preview by UID). */
  compositionUid?: string;
}

export async function fetchComposition(
  query: FetchCompositionOptions,
  searchParams: Record<string, string | string[] | undefined>
): Promise<CompositionData | null> {
  const { url } = query;

  // When Studio is actively editing a composition it sends `cs-composable-uid`
  // in the search params. Prefer that over any statically-configured UID so
  // the SDK's edit-mode short-circuit fires correctly (including freeform
  // compositions that have no fixed route).
  const activeComposableUid = searchParams["cs-composable-uid"] as
    | string
    | undefined;
  const compositionUid = activeComposableUid ?? query.compositionUid;

  try {
    console.log("[fetchComposition]", { url, compositionUid, searchParams });

    // Build the query for the SDK: prefer URL-based lookup, fall back to UID.
    const sdkQuery =
      url && compositionUid
        ? { url, compositionUid, searchQuery: searchParams }
        : url
        ? { url, searchQuery: searchParams }
        : { compositionUid: compositionUid!, searchQuery: searchParams };

    const studioProps = await studioClient.fetchCompositionData(sdkQuery);

    const styleSheet = extractStyles(
      studioProps.spec != null ? [studioProps.spec] : []
    );

    return {
      studioProps: jsonSafe(studioProps),
      styleSheet,
      compositionUid: compositionUid ?? url ?? "",
    };
  } catch (error) {
    console.error("Error fetching composition data", error);
    return null;
  }
}
