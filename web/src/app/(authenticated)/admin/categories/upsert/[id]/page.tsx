import { CardTemplateCategoryService } from "@gitassets/core";
import { CardTemplateCategoryType } from "@gitassets/packages";
import { PageHeader } from "@/modules/page-header"; 
import { UpsertCategoryForm } from "../_components/upsert-category-form";
import { redirect } from "next/navigation";

interface EditCategoryPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditCategoryPage({ params }: EditCategoryPageProps) {
  let initialData: CardTemplateCategoryType | null = null;

  try {
    const id = (await params).id;
    initialData = await CardTemplateCategoryService.findById(id);
  } catch (error) {
    console.error("Failed to fetch category for editing:", error);
    return redirect("/admin/categories");
  }

  return (
    <div className="p-6">
      <PageHeader.Root>
        <PageHeader.BackLink href="/admin/categories">Voltar para Gerenciar Categorias</PageHeader.BackLink>
        <PageHeader.Content>
          <PageHeader.Title>Editar Categoria</PageHeader.Title>
          <PageHeader.Description>Editando: {initialData?.name}</PageHeader.Description>
        </PageHeader.Content>
      </PageHeader.Root>

      <div className="max-w-2xl mx-auto">
        <UpsertCategoryForm initialData={initialData} />
      </div>
    </div>
  );
}
