import { PageHeader } from "@/modules/page-header"; 
import { UpsertCategoryForm } from "./_components/upsert-category-form";

export default async function CreateCategoryPage() {
  return (
    <div className="p-6">
      <PageHeader.Root>
        <PageHeader.BackLink href="/admin/categories">Voltar para Gerenciar Categorias</PageHeader.BackLink>
        <PageHeader.Content>
          <PageHeader.Title>Criar Categoria</PageHeader.Title>
          <PageHeader.Description>Adicionando uma nova categoria para templates de cards.</PageHeader.Description>
        </PageHeader.Content>
      </PageHeader.Root>

      <div className="max-w-2xl mx-auto">
        <UpsertCategoryForm initialData={null} />
      </div>
    </div>
  );
}
