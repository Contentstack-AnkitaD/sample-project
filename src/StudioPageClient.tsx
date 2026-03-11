"use client";

import {
  StudioComponent,
  type StudioComponentSpecOptions,
} from "@contentstack/studio-react";
import { StudioRefreshOnSave } from "./StudioRefreshOnSave";
import { ensureStudioComponentsRegistered } from "./studioComponents";

ensureStudioComponentsRegistered();

interface StudioPageClientProps {
  studioProps: StudioComponentSpecOptions;
  styleSheet: string;
}

export function StudioPageClient({
  studioProps,
  styleSheet,
}: StudioPageClientProps) {
  return (
    <>
      {styleSheet && (
        <style dangerouslySetInnerHTML={{ __html: styleSheet }} />
      )}
      <StudioRefreshOnSave />
      <StudioComponent specOptions={studioProps} />
    </>
  );
}
