import { CardTemplateCategoryType } from "@gitcards/packages";
import { CardTemplateCategoryService } from "@gitcards/core";
import { NewTemplateForm } from "./components/new-template-form";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function NewTemplatePage() {
  const categories: CardTemplateCategoryType[] = await CardTemplateCategoryService.findMany();

  return (
    <div className="p-6">
      <div className="mb-8 flex flex-col items-center justify-center w-full gap-6">
        <Link href="/admin/templates" className="flex items-center text-sm text-muted-foreground hover:underline">
          <ArrowLeft className="mr-2" /> Voltar para Gerenciar Templates
        </Link>
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight">Criar Template</h1>
          <p className="text-muted-foreground text-lg">Adicione um novo template de cartão SVG.</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        <NewTemplateForm categories={categories} />
      </div>
    </div>
  );
}
