import { TableCell, TableRow } from "@/components/ui/table";
import { cn } from "@/lib/utils";
import { DataTableColumn } from "../_types";

interface DataTableRowProps<T> {
  row: T;
  columns: DataTableColumn<T>[];
  rowIndex: number;
}

export function DataTableRowComponent<T>({ row, columns, rowIndex }: DataTableRowProps<T>) {
  return (
    <TableRow
      key={rowIndex}
      className="border-border/50 hover:bg-muted/30 transition-colors"
    >
      {columns.map((col: DataTableColumn<any>, colIndex: number) => (
        <TableCell key={String(col.accessorKey) + colIndex} className={cn("py-3", col.className)}>
          {col.cell ? (
            col.cell(row)
          ) : col.renderedKey
            ? (row as any)[col.renderedKey]
            : (row as any)[col.accessorKey]}
        </TableCell>
      ))}
    </TableRow>
  );
}
