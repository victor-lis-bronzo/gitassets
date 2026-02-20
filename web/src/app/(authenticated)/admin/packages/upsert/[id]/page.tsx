import { CreditPackageService } from "@gitassets/core";
import { CreditPackageType } from "@gitassets/packages";
import { PageHeader } from "@/modules/page-header"; 
import { UpsertPackageForm } from "../_components/upsert-package-form";
import { redirect } from "next/navigation";

interface EditPackagePageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPackagePage({ params }: EditPackagePageProps) {
  let initialData: CreditPackageType | null = null;

  try {
    const id = (await params).id;
    initialData = await CreditPackageService.findById({ id });
  } catch (error) {
    console.error("Failed to fetch package for editing:", error);
    return redirect("/admin/packages");
  }

  return (
    <div className="p-6">
      <PageHeader.Root>
        <PageHeader.BackLink href="/admin/packages">Voltar para Gerenciar Pacotes</PageHeader.BackLink>
        <PageHeader.Content>
          <PageHeader.Title>Editar Pacote</PageHeader.Title>
          <PageHeader.Description>Editando: {initialData?.name}</PageHeader.Description>
        </PageHeader.Content>
      </PageHeader.Root>

      <div className="max-w-2xl mx-auto">
        <UpsertPackageForm initialData={initialData} />
      </div>
    </div>
  );
}
