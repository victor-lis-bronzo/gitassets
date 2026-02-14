"use client";

import { Button } from "@/components/ui/button";
import { FloppyDisk } from "@phosphor-icons/react/dist/ssr";
import { useEditor } from "../../providers/editor-provider";

export function SidebarFooter() {
  const { isSaving, form } = useEditor();
  const { formState: { isDirty, isValid } } = form;

  return (
    <div className="p-4 border-t border-border bg-muted/5">
      <Button
        type="submit"
        disabled={isSaving || !isDirty || !isValid}
        className="w-full gap-2 font-bold shadow-lg"
      >
        {isSaving ? (
          "Salvando..."
        ) : (
          <>
            <FloppyDisk size={24} />
            Salvar Alterações
          </>
        )}
      </Button>
    </div>
  );
}
