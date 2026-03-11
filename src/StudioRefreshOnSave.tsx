"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

/**
 * Listens for Studio "refetch-spec" (fired after Save). Triggers a full page
 * refresh via router.refresh() so the server component re-fetches composition data.
 */
export function StudioRefreshOnSave() {
  const router = useRouter();

  useEffect(() => {
    if (typeof window === "undefined") return;

    let cancelled = false;
    let off: (() => void) | undefined;
    import("@contentstack/studio-client").then(
      ({ composableStudioEventEmitter }) => {
        if (cancelled || !composableStudioEventEmitter?.on) return;
        const handler = () => {
          router.refresh();
        };
        composableStudioEventEmitter.on("refetch-spec", handler);
        off = () =>
          composableStudioEventEmitter.off?.("refetch-spec", handler);
      }
    );
    return () => {
      cancelled = true;
      off?.();
    };
  }, [router]);

  return null;
}
