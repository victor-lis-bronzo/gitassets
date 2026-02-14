"use client";

import React, { createContext, useContext, useState } from "react";
import { cn } from "@/lib/utils";

type CardFields = Record<string, string | number | boolean>;

interface EditorContextType {
  fields: CardFields;
  setField: (key: string, value: string | number | boolean) => void;
  isSaving: boolean;
  save: () => void;
}

const EditorContext = createContext<EditorContextType | undefined>(undefined);

interface EditorRootProps {
  initialFields: CardFields;
  onSave?: (fields: CardFields) => Promise<void>;
  children: React.ReactNode;
  className?: string;
}

export function EditorRoot({
  initialFields,
  onSave,
  children,
  className,
}: EditorRootProps) {
  const [fields, setFields] = useState<CardFields>(initialFields);
  const [isSaving, setIsSaving] = useState(false);

  const setField = (key: string, value: string | number | boolean) => {
    setFields((prev) => ({ ...prev, [key]: value }));
  };

  const save = async () => {
    if (!onSave) return;
    setIsSaving(true);
    try {
      await onSave(fields);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <EditorContext.Provider value={{ fields, setField, isSaving, save }}>
      <div
        className={cn("flex w-full max-h-svh overflow-hidden", className)}
      >
        {children}
      </div>
    </EditorContext.Provider>
  );
}

export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context)
    throw new Error("Editor components must be used within Editor.Root");
  return context;
};
