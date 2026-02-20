import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DataTableColumn } from "@/modules/data-table";
import { createDataTable } from "@/modules/data-table/factory";

import { UserService } from "@gitassets/core";
import { UserWithoutPasswordType } from "@gitassets/packages";
import { PenIcon, EyeIcon, TrashIcon } from "@phosphor-icons/react/dist/ssr";

import { DataTable } from "@/modules/data-table";
import { ConfirmDialog } from "@/modules/confirm-dialog";
import { Badge } from "@/components/ui/badge";

import { deleteUserAction } from "./_actions/delete-user";

export default async function UsersAdmin() {
  const data = await UserService.findMany();

  const columns: DataTableColumn<UserWithoutPasswordType>[] = [
    {
      header: "Nome",
      accessorKey: "name",
      className: "font-semibold text-foreground",
      cell: (item) => item.name || "Sem nome",
    },
    {
      header: "E-mail",
      accessorKey: "email",
      className: "text-muted-foreground",
    },
    {
      header: "Créditos",
      accessorKey: "credits",
      className: "text-muted-foreground",
      cell: (item) => `${item.credits} Créditos`,
    },
    {
      header: "Cargo",
      accessorKey: "role",
      cell: (item) => (
        <Badge variant={item.role === "ADMIN" ? "default" : "secondary"}>
          {item.role}
        </Badge>
      ),
    },
    {
      header: "Verificado",
      accessorKey: "isVerified",
      cell: (item) => (
        <Badge variant={item.isVerified ? "outline" : "destructive"}>
          {item.isVerified ? "Sim" : "Não"}
        </Badge>
      ),
    },
    {
      header: "Ações",
      accessorKey: "actions",
      cell: (item) => {
        return (
          <div className="flex gap-2">
            <Link href={`/admin/users/view/${item.id}`}>
              <Button variant="outline" size="icon">
                <EyeIcon size={16} />
              </Button>
            </Link>
            <Link href={`/admin/users/edit/${item.id}`}>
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
                title={`Deletar "${item.name || item.email}"?`}
                description="Você está prestes a remover este usuário. Esta ação é irreversível e todos os dados do usuário serão perdidos."
                confirmLabel="Sim, deletar"
                action={async () => {
                  "use server";
                  await deleteUserAction({ id: item.id });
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
              title="Usuários"
              description="Gerencie as contas dos usuários cadastrados."
            />
          </>
        }
      >
        <CreatedDataTable.Toolbar placeholder="Buscar por nome ou e-mail..." />
        <CreatedDataTable.Content />
      </CreatedDataTable.Root>
    </div>
  );
}
