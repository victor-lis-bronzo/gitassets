import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { DataTableColumn } from "@/modules/data-table";
import { createDataTable } from "@/modules/data-table/factory";

import { CardTemplateService } from "@gitcards/core";
import { CardTemplateCategoryType, CardTemplateType } from "@gitcards/packages";
import { PenIcon, EyeIcon, CaretLeftIcon } from '@phosphor-icons/react/dist/ssr';

type CardTemplateWithCategory = (CardTemplateType & {
  category?: Pick<CardTemplateCategoryType, "id" | "name"> | null;
  replacedSvg?: string;
});

export default async function MarketplaceAdmin() {
  const data = await CardTemplateService.findMany();

  const formattedData: CardTemplateWithCategory[] = data;

  formattedData.map((item) => {
    let replacedSvg = item.svgContent;

    replacedSvg = replacedSvg.replace(
      /\{\{(.*?)\}\}/g,
      (_, key) => {
        const value = item.fields ? (item.fields as any)[key] : "";
        return String(value || "");
      }
    );

    // Object.entries(item.fields || {}).forEach(([key, value]) => {
    //   const regex = new RegExp(`\\{${key}\\}`, "g");
    //   replacedSvg = replacedSvg.replaceAll(regex, String(value));
    // });

    item.replacedSvg = replacedSvg || "";
  });

  const columns: DataTableColumn<
    CardTemplateWithCategory
  >[] = [
      {
        header: "Nome",
        accessorKey: "name",
        className: "font-semibold text-foreground",
      },
      { header: "Descrição", accessorKey: "description", className: "text-muted-foreground" },
      {
        header: "Categoria",
        accessorKey: "category",
        className: "text-muted-foreground",
        cell: (item) => item.category?.name || "-",
      },
      {
        header: "SVG",
        accessorKey: "replacedSvg",
        cell: (item) =>
          <div
            className="w-16 h-16 overflow-hidden rounded border border-border/50 bg-muted/20"
            dangerouslySetInnerHTML={{ __html: item!.replacedSvg as string }}
          />
      },
      {
        header: "Preço",
        accessorKey: "creditCost",
        className: "text-muted-foreground",
        cell: (item) => `${item.creditCost} Créditos`
      },
      {
        header: "Ações",
        accessorKey: "actions",
        cell: (item) => {
          return (
            <div className="flex gap-2">
              <Link href={`/admin/templates/view/${item.id}`}>
                <Button variant="outline" size="icon">
                  <EyeIcon size={16} />
                </Button>
              </Link>
              <Link href={`/admin/templates/upsert/${item.id}`}>
                <Button variant="outline" size="icon">
                  <PenIcon size={16} />
                </Button>
              </Link>
            </div>
          );
        },
      },
    ];

  const DataTable = createDataTable({ columns, data });

  return (
    <div className="p-6 min-h-[75svh]">
      <Link href="/admin">
        <Button variant="link" size="default" className="px-0 mr-2 group">
          <CaretLeftIcon size={32} className="group-hover:translate-x-[-4px] transition-transform duration-200" /> 
          <span className="group-hover:underline duration-200">Voltar</span>
        </Button>
      </Link>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Templates</h1>
          <p className="text-muted-foreground">Gerencie os templates do marketplace.</p>
        </div>
        <Link href="/admin/templates/upsert">
          <Button>
            Novo Template
          </Button>
        </Link>
      </div>

      <DataTable.Root data={formattedData} columns={columns}>
        <DataTable.Toolbar placeholder="Buscar template..." />
        <DataTable.Content />
      </DataTable.Root>
    </div>
  );
}