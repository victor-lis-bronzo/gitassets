import { CardTemplateCategoryType } from "@gitcards/packages";
import { CardTemplateCategoryService } from "@gitcards/core";

import { UpsertTemplateForm } from "./_components/upsert-template-form";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default async function UpsertTemplatePage() {
  const categories: CardTemplateCategoryType[] = await CardTemplateCategoryService.findMany();

  return (
    <div className="p-6">
      <div className="mb-8 flex flex-col items-center justify-center w-full gap-6">
        <Link href="/admin/templates" className="flex items-center text-sm text-muted-foreground hover:underline">
          <ArrowLeft className="mr-2" /> Voltar para Gerenciar Templates
        </Link>
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">Criar Template</h1>
          <p className="text-muted-foreground text-lg">Criando um novo template</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        <UpsertTemplateForm categories={categories} initialData={null} />
      </div>
    </div>
  );
}