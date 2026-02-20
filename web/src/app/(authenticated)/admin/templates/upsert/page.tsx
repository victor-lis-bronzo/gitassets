import { CardTemplateCategoryType } from "@gitassets/packages";
import { CardTemplateCategoryService } from "@gitassets/core";

import { PageHeader } from "@/modules/page-header"; 

import { UpsertTemplateForm } from "./_components/upsert-template-form";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function UpsertTemplatePage() {
  const categories: CardTemplateCategoryType[] = await CardTemplateCategoryService.findMany();

  return (
    <div className="p-6">
      <PageHeader.Root>
        <PageHeader.BackLink href="/admin/templates">Voltar para Gerenciar Templates</PageHeader.BackLink>
        <PageHeader.Content>
          <PageHeader.Title>Criar Template</PageHeader.Title>
          <PageHeader.Description>Criando novo template</PageHeader.Description>
        </PageHeader.Content>
      </PageHeader.Root>

      <div className="max-w-2xl mx-auto">
        <UpsertTemplateForm categories={categories} initialData={null} />
      </div>
    </div>
  );
}