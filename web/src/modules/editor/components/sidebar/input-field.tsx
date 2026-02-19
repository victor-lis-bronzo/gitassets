"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useEditor } from "../../providers/editor-provider";

interface InputFieldProps {
  name: string;
}

export function InputField({ name }: InputFieldProps) {
  const { form } = useEditor();
  const { register, formState: { errors } } = form;
  
  const error = errors[name];

  const renderInput = () => {
    const value = form.watch(name);

    if (typeof value === "boolean") {
      return (
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            {...register(name)}
            className="accent-primary h-4 w-4"
          />
          <span className="text-sm text-muted-foreground">
            Ativar/Desativar
          </span>
        </div>
      );
    }

    return (
      <div className="space-y-1 px-1">
        <Input
          {...register(name)}
          className="w-full bg-muted/50 border-border/50 focus:ring-2 focus:ring-primary/50 focus:ring-offset-0 focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50"
        />
        {error && (
          <span className="text-[10px] text-destructive font-medium">
            {error.message?.toString()}
          </span>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-2 py-1">
      {/* @ts-ignore */}
      <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
        {name.replace(/_/g, " ")}
      </Label>
      {renderInput()}
    </div>
  );
}
