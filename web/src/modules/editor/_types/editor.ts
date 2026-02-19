import { UseFormReturn } from "react-hook-form";

export type CardFields = Record<string, string | number | boolean>;

export interface EditorContextType {
  fields: CardFields;
  setField: (key: string, value: string | number | boolean) => void;
  isSaving: boolean;
  save: () => Promise<void>;
  form: UseFormReturn<CardFields>;
}

export interface EditorRootProps {
  initialFields: CardFields;
  onSave?: (fields: CardFields) => Promise<void>;
  children: React.ReactNode;
  className?: string;
}

export interface EditorSidebarProps {
  className?: string;
  children?: React.ReactNode;
}

export interface EditorPreviewProps {
  className?: string;
  children?: React.ReactNode;
}
