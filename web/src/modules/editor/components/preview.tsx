"use client";

import { cn } from "@/lib/utils";
import { useEditor } from "../providers/editor-provider";
import { EditorPreviewProps } from "../_types/editor";
import { Button } from "@/components/ui/button";
import { CopyIcon } from "@phosphor-icons/react/dist/ssr";
import { toast } from "sonner";
import { useParams } from "next/navigation";

export function EditorPreview({ className, children }: EditorPreviewProps) {
  const { id: cardId } = useParams<{ id: string }>();
  const { fields } = useEditor();

  const copyToClipboard = (text: string) => {
    const randomVersion = Math.random().toString(36).substring(2, 8);
    const urlWithVersion = `${text}?v=${randomVersion}`;
    navigator.clipboard.writeText(urlWithVersion);
    toast.success("Link copiado!", {
      description: "A URL do card foi copiada para sua área de transferência.",
    });
  };

  const userCardSvgURL = process.env.NEXT_PUBLIC_BASE_URL
    ? `${process.env.NEXT_PUBLIC_BASE_URL}/api/card/${cardId}`
    : `https://gitassets.victorlisbronzo.me/api/card/${cardId}`;

  return (
    <div
      className={cn(
        "flex-1 bg-muted/10 relative flex items-center justify-center p-8 overflow-hidden rounded-lg",
        className,
      )}
    >
      <Button
        size="icon"
        variant="outline"
        className="absolute right-4 bottom-8 h-10 w-10 border-primary/20 bg-background text-foreground hover:bg-muted hover:text-primary shadow-lg translate-y-4 group-hover:translate-y-0 transition-transform duration-200 delay-100"
        onClick={() => copyToClipboard(userCardSvgURL)}
        title="Copiar Link"
      >
        <CopyIcon className="h-16 w-16" size={32} />
      </Button>

      <div
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#333 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative z-10 shadow-2xl shadow-black/50 transition-all duration-300 max-md:my-40 max-md:shadow-none">
        {children ? (
          children
        ) : (
          <div className="w-[600px] h-[350px] bg-card border border-border rounded-xl flex items-center justify-center">
            <div className="text-center">
              <p className="text-muted-foreground mb-4">Preview do Card</p>
              <pre className="text-xs text-left bg-muted p-4 rounded text-foreground overflow-auto max-w-sm max-h-40">
                {JSON.stringify(fields, null, 2)}
              </pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
