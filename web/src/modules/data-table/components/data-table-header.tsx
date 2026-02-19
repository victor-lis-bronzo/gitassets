import { TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { DataTableColumn } from "../_types";

interface DataTableHeaderProps<T> {
  columns: DataTableColumn<T>[];
}

export function DataTableHeaderComponent<T>({ columns }: DataTableHeaderProps<T>) {
  return (
    <TableHeader className="bg-muted/50">
      <TableRow className="hover:bg-transparent border-border/50">
        {columns.map((col: DataTableColumn<any>, index: number) => (
          <TableHead
            key={String(col.accessorKey) + index}
            className={cn("text-muted-foreground font-medium", col.className)}
          >
            {col.header}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
}
