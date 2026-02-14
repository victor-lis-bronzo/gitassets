"use client";

import React, { createContext, useContext, useTransition } from "react";
import { EditorContextType, EditorRootProps, CardFields } from "../_types/editor";
import { useForm, UseFormReturn } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

const EditorContext = createContext<(EditorContextType & { form: UseFormReturn<CardFields> }) | undefined>(undefined);

const dynamicFieldsSchema = z.record(z.string(), z.union([z.string(), z.number(), z.boolean()]));

export function EditorProvider({
  initialFields,
  onSave,
  children,
}: Pick<EditorRootProps, "initialFields" | "onSave" | "children">) {
  const [isSaving, startTransition] = useTransition();

  const form = useForm<CardFields>({
    resolver: zodResolver(dynamicFieldsSchema) as any,
    defaultValues: initialFields,
  });

  const fields = form.watch();

  const setField = (key: string, value: string | number | boolean) => {
    form.setValue(key, value, { shouldDirty: true, shouldValidate: true });
  };

  const save = async () => {
    await form.handleSubmit(async (data) => {
      if (!onSave) return;
      startTransition(async () => {
        await onSave(data);
        form.reset(data); // Mark as pristine after save
      });
    })();
  };

  return (
    <EditorContext.Provider value={{ fields, setField, isSaving, save, form }}>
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
