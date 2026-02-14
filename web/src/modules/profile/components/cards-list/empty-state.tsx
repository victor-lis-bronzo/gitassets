import { GitBranchIcon } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center border border-dashed border-border/50 rounded-xl bg-muted/5 animate-in fade-in-50">
      <div className="bg-muted p-4 rounded-full mb-4">
        <GitBranchIcon className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="text-xl font-semibold mb-2">Nenhum card criado</h3>
      <p className="text-muted-foreground max-w-sm mb-6">
        Escolha um template no marketplace e crie seu primeiro card para exibir
        seus projetos.
      </p>
      <Link href="/marketplace">
        <Button>Ir para o Marketplace</Button>
      </Link>
    </div>
  );
}
