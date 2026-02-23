import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DataTableColumn } from "@/modules/data-table";
import { createDataTable } from "@/modules/data-table/factory";

import { CardTemplateCategoryService } from "@gitassets/core";
import { CardTemplateCategoryType } from "@gitassets/packages";
import { PenIcon, TrashIcon } from "@phosphor-icons/react/dist/ssr";

import { DataTable } from "@/modules/data-table";
import { ConfirmDialog } from "@/modules/confirm-dialog";

import { deleteCategoryAction } from "./_actions/delete-category";

export default async function CategoriesAdmin() {
  const data = await CardTemplateCategoryService.findMany();

  const columns: DataTableColumn<CardTemplateCategoryType>[] = [
    {
      header: "Nome",
      accessorKey: "name",
      className: "font-semibold text-foreground",
    },
    {
      header: "Criado em",
      accessorKey: "createdAt",
      className: "text-muted-foreground",
      cell: (item) => new Date(item.createdAt).toLocaleString("pt-BR"),
    },
    {
      header: "Ações",
      accessorKey: "actions",
      cell: (item) => {
        return (
          <div className="flex gap-2">
            <Link href={`/admin/categories/upsert/${item.id}`}>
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
                description="Você está prestes a remover esta categoria. Templates associados a ela ficarão sem categoria."
                confirmLabel="Sim, deletar"
                action={async () => {
                  "use server";
                  await deleteCategoryAction({ id: item.id });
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
        data={data}
        columns={columns}
        renderHeader={
          <>
            <DataTable.BackButton href="/admin">Voltar</DataTable.BackButton>
            <DataTable.PageHeader
              title="Categorias de Templates"
              description="Gerencie as categorias disponíveis para organizar os templates de cards."
              actionButton={
                <Link href="/admin/categories/upsert">
                  <Button>Nova Categoria</Button>
                </Link>
              }
            />
          </>
        }
      >
        <CreatedDataTable.Toolbar placeholder="Buscar categoria..." />
        <CreatedDataTable.Content />
      </CreatedDataTable.Root>
    </div>
  );
}
