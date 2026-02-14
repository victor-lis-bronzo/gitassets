"use client";

import React, { createContext, useContext, useState } from "react";
import { EditorContextType, EditorRootProps, CardFields } from "../_types/editor";

const EditorContext = createContext<EditorContextType | undefined>(undefined);

export function EditorProvider({
  initialFields,
  onSave,
  children,
}: Pick<EditorRootProps, "initialFields" | "onSave" | "children">) {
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
      {children}
    </EditorContext.Provider>
  );
}

export const useEditor = () => {
  const context = useContext(EditorContext);
  if (!context) {
    throw new Error("Editor components must be used within Editor.Root");
  }
  return context;
};
