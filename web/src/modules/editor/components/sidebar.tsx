"use client";

import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { FloppyDisk, ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import { useEditor } from "./root";
import Link from "next/link";

export function EditorSidebar({ className }: { className?: string }) {
  const { fields, setField, save, isSaving } = useEditor();

  // Função simples para inferir o tipo de input baseado no valor
  const renderInput = (key: string, value: any) => {
    if (typeof value === "boolean") {
      // Poderíamos usar um Switch do shadcn aqui
      return (
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={value}
            onChange={(e) => setField(key, e.target.checked)}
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
        onChange={(e) => setField(key, e.target.value)}
        className="bg-muted/50 border-border/50 focus:border-primary"
      />
    );
  };

  return (
    <div
      className={cn(
        "w-80 md:w-96 border-l border-border bg-card flex flex-col z-20 shadow-xl overflow-y-auto",
        className,
      )}
    >
      {/* Header da Sidebar */}
      <div className="p-4 border-b border-border flex items-center justify-between bg-muted/5">
        <Link
          href="/profile"
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft size={20} />
        </Link>
        <span className="font-semibold text-sm">Configuração</span>
        <div className="w-5" /> {/* Spacer */}
      </div>

      {/* Área de Inputs com Scroll */}
      {/* @ts-ignore */}
      <ScrollArea className="flex-1 p-6">
        <div className="space-y-6">
          {Object.entries(fields).map(([key, value]) => (
            <div key={key} className="space-y-2">
              {/* @ts-ignore */}
              <Label className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">
                {key.replace(/_/g, " ")} {/* Formata labels simples */}
              </Label>
              {renderInput(key, value)}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Footer com Ação de Salvar */}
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
    </div>
  );
}
