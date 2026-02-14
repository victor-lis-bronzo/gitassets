"use client";

import { cn } from "@/lib/utils";
import { useEditor } from "./root";
// Assumindo que você já tem este componente ou vamos mockar
// import { SvgCard } from "@/components/svg-card";

export function EditorPreview({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const { fields } = useEditor();

  return (
    <div
      className={cn(
        "flex-1 bg-muted/10 relative flex items-center justify-center p-8 overflow-hidden",
        className,
      )}
    >
      {/* Background Grid Pattern para dar um toque "Editor" */}
      <div
        className="absolute inset-0 z-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: "radial-gradient(#333 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative z-10 shadow-2xl shadow-black/50 transition-all duration-300">
        {/* Renderiza o SvgCard passando os fields do contexto */}
        {/* Se o componente SvgCard aceitar 'data', usamos fields */}
        {/* <SvgCard data={fields} /> */}
        {children ? (
          children
        ) : (
          // Placeholder visual se não tiver SvgCard importado ainda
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
