"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { EditorProvider } from "../providers/editor-provider";
import { EditorRootProps } from "../_types/editor";

export function EditorRoot({
  initialFields,
  onSave,
  children,
  className,
}: EditorRootProps) {
  return (
    <EditorProvider initialFields={initialFields} onSave={onSave}>
      <div className={cn("flex w-full max-h-svh overflow-hidden max-md:flex-col-reverse max-md:overflow-auto", className)}>
        {children}
      </div>
    </EditorProvider>
  );
}