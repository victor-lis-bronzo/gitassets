import Link from "next/link";
import { Button } from "@/components/ui/button";
import { DataTableColumn } from "@/modules/data-table";
import { createDataTable } from "@/modules/data-table/factory";

import { PaymentService } from "@gitassets/core";
import { AdminPaymentType } from "@gitassets/packages";
import { PenIcon, EyeIcon } from "@phosphor-icons/react/dist/ssr";

import { DataTable } from "@/modules/data-table";
import { Badge } from "@/components/ui/badge";

export default async function PaymentsAdmin() {
  const data = await PaymentService.findMany_ADMIN();

  const columns: DataTableColumn<AdminPaymentType>[] = [
    {
      header: "Usuário",
      accessorKey: "user",
      className: "font-semibold text-foreground",
      cell: (item) => (
        <div className="flex flex-col">
          <span>{item.user?.name || "Sem nome"}</span>
          <span className="text-xs text-muted-foreground font-normal">
            {item.user?.email}
          </span>
        </div>
      ),
    },
    {
      header: "Pacote",
      accessorKey: "creditPackage",
      className: "text-muted-foreground",
      cell: (item) => item.creditPackage?.name || "Removido",
    },
    {
      header: "Valor",
      accessorKey: "amount",
      className: "text-muted-foreground",
      cell: (item) => `R$ ${item.amount.toFixed(2)}`,
    },
    {
      header: "Status",
      accessorKey: "status",
      cell: (item) => {
        const variants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
          PENDING: "secondary",
          APPROVED: "default",
          REJECTED: "destructive",
          CANCELLED: "outline",
        };
        return (
          <Badge variant={variants[item.status] || "outline"}>
            {item.status}
          </Badge>
        );
      },
    },
    {
      header: "Data",
      accessorKey: "createdAt",
      className: "text-muted-foreground text-xs",
      cell: (item) => new Date(item.createdAt).toLocaleString("pt-BR"),
    },
    {
      header: "Ações",
      accessorKey: "actions",
      cell: (item) => {
        return (
          <div className="flex gap-2">
            <Link href={`/admin/payments/view/${item.id}`}>
              <Button variant="outline" size="icon">
                <EyeIcon size={16} />
              </Button>
            </Link>
            <Link href={`/admin/payments/edit/${item.id}`}>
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
      <CreatedDataTable.Root
        data={data}
        columns={columns}
        renderHeader={
          <>
            <DataTable.BackButton href="/admin">Voltar</DataTable.BackButton>
            <DataTable.PageHeader
              title="Pagamentos"
              description="Gerencie os pagamentos e transações dos usuários."
            />
          </>
        }
      >
        <CreatedDataTable.Toolbar placeholder="Buscar por usuário ou pacote..." />
        <CreatedDataTable.Content />
      </CreatedDataTable.Root>
    </div>
  );
}
