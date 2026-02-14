"use client";

import { Button } from "@/components/ui/button";
import { FloppyDisk } from "@phosphor-icons/react/dist/ssr";
import { useEditor } from "../../providers/editor-provider";

export function SidebarFooter() {
  const { save, isSaving } = useEditor();

  return (
    <div className="p-4 border-t border-border bg-muted/5">
      <Button
        onClick={save}
        disabled={isSaving}
        className="w-full gap-2 font-bold shadow-lg shadow-primary/20"
      >
        {isSaving ? (
          "Salvando..."
        ) : (
          <>
            <FloppyDisk size={18} weight="fill" />
            Salvar Alterações
          </>
        )}
      </Button>
    </div>
  );
}
