"use client";

import { useRouter } from "next/router";
import { useEffect } from "react";

/**
 * Listens for Studio "refetch-spec" (fired after Save). When the preview gets
 * the spec from the parent via postMessage, it can show placeholders instead of
 * resolved entry values. Triggering a full page refetch re-runs getServerSideProps
 * so the canvas shows the same server-fetched, resolved data as after a manual refresh.
 */
export function StudioRefreshOnSave() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;
    let off: (() => void) | undefined;
    import("@contentstack/studio-client").then(({ composableStudioEventEmitter }) => {
      if (cancelled || !composableStudioEventEmitter?.on) return;
      const handler = () => {
        router.replace(router.asPath, undefined, { scroll: false });
      };
      composableStudioEventEmitter.on("refetch-spec", handler);
      off = () => composableStudioEventEmitter.off?.("refetch-spec", handler);
    });
    return () => {
      cancelled = true;
      off?.();
    };
  }, [router]);

  return null;
}
