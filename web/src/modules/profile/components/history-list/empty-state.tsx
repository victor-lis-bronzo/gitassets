import { PackageIcon } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 border border-dashed border-border rounded-lg bg-card/50">
      <div className="bg-muted p-4 rounded-full mb-4">
        <PackageIcon className="w-8 h-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-semibold mb-2">
        Nenhuma compra realizada ainda.
      </h3>
      <p className="text-muted-foreground text-center max-w-sm mb-6">
        Você ainda não comprou nenhum pacote de créditos.
      </p>
      <Link href="/pricing">
        <Button>Comprar créditos</Button>
      </Link>
    </div>
  );
}
