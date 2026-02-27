import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DataTableColumn } from "@/modules/data-table";
import { createDataTable } from "@/modules/data-table/factory";

import { CardTemplateService } from "@gitassets/core";
import {
  CardTemplateCategoryType,
  CardTemplateType,
} from "@gitassets/packages";
import { PenIcon, EyeIcon, TrashIcon } from "@phosphor-icons/react/dist/ssr";

import { DataTable } from "@/modules/data-table";
import { ConfirmDialog } from "@/modules/confirm-dialog";

import { deleteTemplateAction } from "./_actions/delete-template";

type CardTemplateWithCategory = CardTemplateType & {
  category?: Pick<CardTemplateCategoryType, "id" | "name"> | null;
  replacedSvg?: string;
};

export default async function MarketplaceAdmin(props: {
  searchParams?: Promise<{ [key: string]: string | undefined }>;
}) {
  const searchParams = await props.searchParams;

  const data = await CardTemplateService.findMany({
    query: searchParams?.q?.toLowerCase() || "",
    categoryId: searchParams?.categoryId || "",
    creditCost: searchParams?.creditCost
      ? Number(searchParams?.creditCost)
      : undefined,
  });

  const formattedData: CardTemplateWithCategory[] = data;

  formattedData.map((item) => {
    let replacedSvg = item.svgContent;

    replacedSvg = replacedSvg.replace(/\{\{(.*?)\}\}/g, (_, key) => {
      const value = item.fields ? (item.fields as any)[key] : "";
      return String(value || "");
    });

    item.replacedSvg = replacedSvg || "";
  });

  const columns: DataTableColumn<CardTemplateWithCategory>[] = [
    {
      header: "Nome",
      accessorKey: "name",
      className: "font-semibold text-foreground",
    },
    {
      header: "Descrição",
      accessorKey: "description",
      className:
        "text-muted-foreground max-w-40 text-ellipsis overflow-hidden whitespace-nowrap",
    },
    {
      header: "Categoria",
      accessorKey: "category",
      className: "text-muted-foreground",
      cell: (item) => item.category?.name || "-",
    },
    {
      header: "Preço",
      accessorKey: "creditCost",
      className: "text-muted-foreground",
      cell: (item) => `${item.creditCost} Créditos`,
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
            <ConfirmDialog.Root>
              <ConfirmDialog.Trigger>
                <Button
                  size="icon"
                  variant="outline"
                  className="text-destructive border-destructive hover:text-destructive/90 hover:bg-destructive/10"
                >
                  <TrashIcon className="w-4 h-4" />
                </Button>
              </ConfirmDialog.Trigger>

              <ConfirmDialog.Content
                title={`Deletar "${item.name}"?`}
                description="Você está prestes a remover este template do marketplace. Usuários que já compraram perderão a compra, sem ressarcimento."
                confirmLabel="Sim, deletar"
                action={async () => {
                  "use server";
                  await deleteTemplateAction({ id: item.id });
                }}
              />
            </ConfirmDialog.Root>
          </div>
        );
      },
    },
  ];

  const CreatedDataTable = createDataTable({ columns, data });

  return (
    <div className="p-6 min-h-[75svh]">
      <CreatedDataTable.Root
        data={formattedData}
        columns={columns}
        renderHeader={
          <>
            <DataTable.BackButton href="/admin">Voltar</DataTable.BackButton>
            <DataTable.PageHeader
              title="Templates"
              description="Gerencie os templates do marketplace."
              actionButton={
                <Link href="/admin/templates/upsert">
                  <Button>Novo Template</Button>
                </Link>
              }
            />
          </>
        }
      >
        <CreatedDataTable.Toolbar
          placeholder="Buscar template..."
          searchQuery={searchParams?.q || ""}
          searchAction="/admin/templates"
        />
        <CreatedDataTable.Content />
      </CreatedDataTable.Root>
    </div>
  );
}
