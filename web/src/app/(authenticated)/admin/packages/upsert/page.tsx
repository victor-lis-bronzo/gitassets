import { PageHeader } from "@/modules/page-header"; 
import { UpsertPackageForm } from "./_components/upsert-package-form";

export default async function CreatePackagePage() {
  return (
    <div className="p-6">
      <PageHeader.Root>
        <PageHeader.BackLink href="/admin/packages">Voltar para Gerenciar Pacotes</PageHeader.BackLink>
        <PageHeader.Content>
          <PageHeader.Title>Criar Pacote</PageHeader.Title>
          <PageHeader.Description>Adicionando um novo pacote de créditos</PageHeader.Description>
        </PageHeader.Content>
      </PageHeader.Root>

      <div className="max-w-2xl mx-auto">
        <UpsertPackageForm initialData={null} />
      </div>
    </div>
  );
}
