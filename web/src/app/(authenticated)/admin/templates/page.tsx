import { Button } from "@/components/ui/button";
import { DataTable, DataTableColumn } from "@/modules/data-table";
import { CardTemplateService } from "@gitcards/core";
import { CardTemplateType } from "@gitcards/packages";

export default async function MarketplaceAdmin() {
  const data = await CardTemplateService.findMany();

  const columns: DataTableColumn<CardTemplateType>[] = [
    { header: "Nome", accessorKey: "name", className: "font-semibold text-foreground" },
    { header: "Preço", accessorKey: "price" },
    // {
    //   header: "Status",
    //   accessorKey: "status",
    //   cell: (item) => (
    //     <span className={item. === 'active' ? 'text-emerald-500' : 'text-yellow-500'}>
    //       {item.status === 'active' ? 'Ativo' : 'Rascunho'}
    //     </span>
    //   )
    // },
  ];

  return (
    <DataTable.Root data={data} columns={columns} className="p-6 min-h-[80svh]">
      <DataTable.Toolbar placeholder="Buscar templates...">
        <Button>Novo Template</Button>
      </DataTable.Toolbar>

      <DataTable.Content />
    </DataTable.Root>
  );
}