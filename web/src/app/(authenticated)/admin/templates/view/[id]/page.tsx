import { CardTemplateCategoryType, CardTemplateType } from "@gitcards/packages";
import { CardTemplateService } from "@gitcards/core";

import { ArrowLeft } from "lucide-react";

import Link from "next/link";
import { redirect } from "next/navigation";

import { PageHeader } from "@/modules/page-header";

import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";

interface TemplateViewPageProps {
  params: Promise<{ id: string }>;
}

export default async function TemplateViewPage({ params }: TemplateViewPageProps) {
  let template: CardTemplateType | null = null;
  let categoryName: string | null = null;
  let renderedSvg: string = "";

  try {
    const id = await params.then(p => p.id);
    const fetchedTemplate = await CardTemplateService.findById(id);

    template = fetchedTemplate as CardTemplateType;

    if (!template) return redirect("/admin/templates");

    if (fetchedTemplate.category) {
      categoryName = fetchedTemplate.category.name;
    }

    if (template.svgContent && template.fields) {
      renderedSvg = template.svgContent;
      Object.entries(template.fields).forEach(([key, value]) => {
        const regex = new RegExp(`\{\{${key}\}\}`, "g");
        renderedSvg = renderedSvg.replaceAll(regex, String(value));
      });
    }
  } catch (error) {
    console.error("Failed to fetch template for viewing:", error);
    return redirect("/admin/templates");
  }

  return (
    <div className="p-6">
      <PageHeader.Root>
        <PageHeader.BackLink href="/admin/templates">
          Voltar para Gerenciar Templates
        </PageHeader.BackLink>

        <PageHeader.Content>
          <PageHeader.Title>Visualizar Template</PageHeader.Title>
          <PageHeader.Description>{template.name}</PageHeader.Description>
        </PageHeader.Content>
      </PageHeader.Root>

      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-card p-4 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold mb-3">Informações Gerais</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">Nome:</p>
              <p className="font-medium">{template.name}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Visibilidade:</p>
              <Badge variant={template.visibility === "PUBLIC" ? "default" : "secondary"}>
                {template.visibility === "PUBLIC" ? "Público" : "Privado"}
              </Badge>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Custo em Créditos:</p>
              <p className="font-medium">{template.creditCost}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Categoria:</p>
              <p className="font-medium">{categoryName || "Nenhuma"}</p>
            </div>
            <div className="col-span-2">
              <p className="text-sm text-muted-foreground">Descrição:</p>
              <p className="font-medium">{template.description || "Nenhuma descrição."}</p>
            </div>
          </div>
        </div>

        <div className="bg-card p-4 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold mb-3">Conteúdo SVG Bruto</h2>
          <Textarea
            value={template.svgContent}
            readOnly
            rows={10}
            className="font-mono text-xs"
          />
        </div>

        <div className="bg-card p-4 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold mb-3">Campos JSON</h2>
          <Textarea
            value={JSON.stringify(template.fields, null, 2)}
            readOnly
            rows={10}
            className="font-mono text-xs"
          />
        </div>

        <div className="bg-card p-4 rounded-lg shadow-sm border">
          <h2 className="text-xl font-semibold mb-3">SVG Renderizado</h2>
          <div
            className="w-full max-w-sm mx-auto p-4 border border-dashed border-gray-400 rounded-lg flex items-center justify-center bg-gray-50 dark:bg-gray-900"
            style={{ minHeight: '200px' }}
          >
            {renderedSvg ? (
              <div dangerouslySetInnerHTML={{ __html: renderedSvg }} />
            ) : (
              <p className="text-muted-foreground">SVG não pôde ser renderizado ou não possui campos.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
