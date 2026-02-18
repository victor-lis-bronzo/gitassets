import { CreditPackageService } from "@gitcards/core";
import { CreditPackageType } from "@gitcards/packages";
import { PageHeader } from "@/modules/page-header";
import { redirect } from "next/navigation";

interface PackageViewPageProps {
  params: Promise<{ id: string }>;
}

export default async function PackageViewPage({ params }: PackageViewPageProps) {
  let creditPackage: CreditPackageType | null = null;

  try {
    const id = (await params).id;
    creditPackage = await CreditPackageService.findById(id);
  } catch (error) {
    console.error("Failed to fetch package for viewing:", error);
    return redirect("/admin/packages");
  }

  if (!creditPackage) return redirect("/admin/packages");

  return (
    <div className="p-6">
      <PageHeader.Root>
        <PageHeader.BackLink href="/admin/packages">
          Voltar para Gerenciar Pacotes
        </PageHeader.BackLink>

        <PageHeader.Content>
          <PageHeader.Title>Visualizar Pacote</PageHeader.Title>
          <PageHeader.Description>{creditPackage.name}</PageHeader.Description>
        </PageHeader.Content>
      </PageHeader.Root>

      <div className="max-w-2xl mx-auto">
        <div className="bg-card p-6 rounded-lg shadow-sm border space-y-4">
          <h2 className="text-xl font-semibold border-b pb-2">Detalhes do Pacote</h2>
          
          <div className="grid grid-cols-2 gap-y-4">
            <div>
              <p className="text-sm text-muted-foreground">Nome:</p>
              <p className="font-medium">{creditPackage.name}</p>
            </div>
            
            <div>
              <p className="text-sm text-muted-foreground">ID:</p>
              <p className="font-mono text-xs">{creditPackage.id}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Preço:</p>
              <p className="font-medium">R$ {creditPackage.price.toFixed(2)}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Créditos:</p>
              <p className="font-medium">{creditPackage.credits} Créditos</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Criado em:</p>
              <p className="font-medium">{new Date(creditPackage.createdAt).toLocaleString("pt-BR")}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Atualizado em:</p>
              <p className="font-medium">{new Date(creditPackage.updatedAt).toLocaleString("pt-BR")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
