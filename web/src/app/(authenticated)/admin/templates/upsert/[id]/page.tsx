import { CardTemplateCategoryType, CardTemplateType } from "@gitcards/packages";
import { CardTemplateCategoryService, CardTemplateService } from "@gitcards/core";

import { UpsertTemplateForm } from "../_components/upsert-template-form";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { redirect } from "next/navigation";

interface UpsertTemplatePageProps {
  params: Promise<{ id?: string }>;
}

export default async function UpsertTemplatePage({ params }: UpsertTemplatePageProps) {
  const categories: CardTemplateCategoryType[] = await CardTemplateCategoryService.findMany();
  let initialData: CardTemplateType | null = null;

  const paramsResolved = await params;

  try {
    const template = await CardTemplateService.findById(paramsResolved?.id as string || "");
    if (template) initialData = template as CardTemplateType;
  } catch (error) {
    return redirect("/admin/templates");
  }

  return (
    <div className="p-6">
      <div className="mb-8 flex flex-col items-center justify-center w-full gap-6">
        <Link href="/admin/templates" className="flex items-center text-sm text-muted-foreground hover:underline">
          <ArrowLeft className="mr-2" /> Voltar para Gerenciar Templates
        </Link>
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">Editar Template</h1>
          <p className="text-muted-foreground text-lg">Editando template: {initialData?.name}</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        <UpsertTemplateForm categories={categories} initialData={initialData} />
      </div>
    </div>
  );
}