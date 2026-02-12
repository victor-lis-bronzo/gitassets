"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GitMerge } from "@phosphor-icons/react";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 border border-dashed border-border rounded-lg bg-card/50">
      <div className="bg-muted p-4 rounded-full mb-4">
        <GitMerge className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-2">Nenhum card criado</h3>
      <p className="text-muted-foreground text-center max-w-sm mb-6">
        Você ainda não gerou nenhum card para seus repositórios.
      </p>
      <Link href="/marketplace">
        <Button>Ir para o Marketplace</Button>
      </Link>
    </div>
  );
}