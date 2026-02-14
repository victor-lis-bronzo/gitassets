"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEditor } from "../../providers/editor-provider";

interface InputFieldProps {
  name: string;
  value: any;
}

export function InputField({ name, value }: InputFieldProps) {
  const { setField } = useEditor();

  const renderInput = () => {
    if (typeof value === "boolean") {
      return (
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={value}
            onChange={(e) => setField(name, e.target.checked)}
            className="accent-primary h-4 w-4"
          />
          <span className="text-sm text-muted-foreground">
            Ativar/Desativar
          </span>
        </div>
      );
    }

    return (
      <Input
        value={value}
        onChange={(e) => setField(name, e.target.value)}
        className="bg-muted/50 border-border/50 focus:border-primary"
      />
    );
  };

  return (
    <div className="space-y-2">
      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
        {name.replace(/_/g, " ")}
      </Label>
      {renderInput()}
    </div>
  );
}
