import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { DataTableColumn } from "@/modules/data-table";
import { createDataTable } from "@/modules/data-table/factory";

import { CardTemplateService } from "@gitcards/core";
import { CardTemplateCategoryType, CardTemplateType } from "@gitcards/packages";
import { PenIcon, EyeIcon } from '@phosphor-icons/react/dist/ssr';

// Import the main DataTable object which now includes PageHeader and BackButton
import { DataTable } from "@/modules/data-table";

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

  const CreatedDataTable = createDataTable({ columns, data });

  return (
    <div className="p-6 min-h-[75svh]">
      <CreatedDataTable.Root data={formattedData} columns={columns}
        renderHeader={
          <>
            <DataTable.BackButton href="/admin">
              Voltar
            </DataTable.BackButton>
            <DataTable.PageHeader
              title="Templates"
              description="Gerencie os templates do marketplace."
              actionButton={
                <Link href="/admin/templates/upsert">
                  <Button>
                    Novo Template
                  </Button>
                </Link>
              }
            />
          </>
        }
      >
        <CreatedDataTable.Toolbar placeholder="Buscar template..." />
        <CreatedDataTable.Content />
      </CreatedDataTable.Root>
    </div>
  );
}
