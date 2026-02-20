import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DataTableColumn } from "@/modules/data-table";
import { createDataTable } from "@/modules/data-table/factory";

import { CreditPackageService } from "@gitassets/core";
import { CreditPackageType } from "@gitassets/packages";
import { PenIcon, EyeIcon, TrashIcon } from "@phosphor-icons/react/dist/ssr";

import { DataTable } from "@/modules/data-table";
import { ConfirmDialog } from "@/modules/confirm-dialog";

import { deletePackageAction } from "./_actions/delete-package";

export default async function PackagesAdmin() {
  const data = await CreditPackageService.findMany();

  const columns: DataTableColumn<CreditPackageType>[] = [
    {
      header: "Nome",
      accessorKey: "name",
      className: "font-semibold text-foreground",
    },
    {
      header: "Preço",
      accessorKey: "price",
      className: "text-muted-foreground",
      cell: (item) => `R$ ${item.price.toFixed(2)}`,
    },
    {
      header: "Créditos",
      accessorKey: "credits",
      className: "text-muted-foreground",
      cell: (item) => `${item.credits} Créditos`,
    },
    {
      header: "Ações",
      accessorKey: "actions",
      cell: (item) => {
        return (
          <div className="flex gap-2">
            <Link href={`/admin/packages/view/${item.id}`}>
              <Button variant="outline" size="icon">
                <EyeIcon size={16} />
              </Button>
            </Link>
            <Link href={`/admin/packages/upsert/${item.id}`}>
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
                description="Você está prestes a remover este pacote de créditos. Compras futuras deste pacote não serão possíveis."
                confirmLabel="Sim, deletar"
                action={async () => {
                  "use server";
                  await deletePackageAction({ id: item.id });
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
              title="Pacotes de Crédito"
              description="Gerencie os pacotes de crédito disponíveis para compra."
              actionButton={
                <Link href="/admin/packages/upsert">
                  <Button>Novo Pacote</Button>
                </Link>
              }
            />
          </>
        }
      >
        <CreatedDataTable.Toolbar placeholder="Buscar pacote..." />
        <CreatedDataTable.Content />
      </CreatedDataTable.Root>
    </div>
  );
}
