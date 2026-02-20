"use client";

import Link from "next/link";
import { ArrowRight, Ghost } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-svh bg-background text-foreground p-6">
      <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="relative mb-8">
          <Ghost className="w-32 h-32 text-primary mx-auto opacity-20 animate-float animate-pulse duration-1000" />
          {/* <span className="absolute inset-0 flex items-center justify-center text-8xl font-black opacity-10 blur-sm select-none">
            404
          </span> */}
          <span className="absolute inset-0 flex items-center justify-center text-7xl font-black select-none">
            404
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
          Página não encontrada
        </h1>

        <p className="text-lg text-muted-foreground mb-10 max-w-md mx-auto">
          Parece que você se perdeu no código. A página que você está procurando
          não existe ou foi movida.
        </p>

        <Link
          href="/"
          className={cn(
            "mx-auto rounded-full px-10 h-14 text-lg flex items-center justify-center border-2 border-primary transition-colors w-fit",
            "hover:bg-primary/10"
          )}
        >
          Voltar para o Início
          <ArrowRight className="ml-2 h-5 w-5" />
        </Link>
      </div>

      <div className="mt-16 text-muted-foreground/60 text-sm animate-in fade-in duration-1000 delay-500">
        <p>
          Enquanto isso, que tal explorar alguns{" "}
          <span className="text-primary/80 font-medium">Git Assets</span>{" "}
          incríveis?
        </p>
      </div>
    </div>
  );
}
