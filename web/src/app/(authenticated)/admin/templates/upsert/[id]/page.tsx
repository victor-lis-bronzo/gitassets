import { CardTemplateCategoryType, CardTemplateType } from "@gitassets/packages";
import { CardTemplateCategoryService, CardTemplateService } from "@gitassets/core";

import { PageHeader } from "@/modules/page-header"; 

import { UpsertTemplateForm } from "../_components/upsert-template-form";

import { redirect } from "next/navigation";
interface UpsertTemplatePageProps {
  params: Promise<{ id?: string }>;
}

export default async function UpsertTemplatePage({ params }: UpsertTemplatePageProps) {
  const categories: CardTemplateCategoryType[] = await CardTemplateCategoryService.findMany();
  let initialData: CardTemplateType | null = null;

  try {
    const id = (await params)?.id;
    const template = await CardTemplateService.findById(id as string || "");
    initialData = template as CardTemplateType;
  } catch (error) {
    console.error("Failed to fetch template for editing:", error);
    return redirect("/admin/templates");
  }

  return (
    <div className="p-6">
      <PageHeader.Root>
        <PageHeader.BackLink href="/admin/templates">Voltar para Gerenciar Templates</PageHeader.BackLink>
        <PageHeader.Content>
          <PageHeader.Title>Editar Template</PageHeader.Title>
          <PageHeader.Description>Editando template: {initialData?.name}</PageHeader.Description>
        </PageHeader.Content>
      </PageHeader.Root>

      <div className="max-w-2xl mx-auto">
        <UpsertTemplateForm categories={categories} initialData={initialData} />
      </div>
    </div>
  );
}