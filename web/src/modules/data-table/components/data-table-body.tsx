import { TableBody, TableCell, TableRow } from "@/components/ui/table";
import { DataTableColumn } from "../_types";
import { DataTableRowComponent } from "./data-table-row";

interface DataTableBodyProps<T> {
  filteredData: T[];
  columns: DataTableColumn<T>[];
}

export function DataTableBodyComponent<T>({ filteredData, columns }: DataTableBodyProps<T>) {
  return (
    <TableBody>
      {filteredData.length > 0 ? (
        filteredData.map((row: any, rowIndex: number) => (
          <DataTableRowComponent key={rowIndex} row={row} columns={columns} rowIndex={rowIndex} />
        ))
      ) : (
        <TableRow>
          <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
            Nenhum resultado encontrado.
          </TableCell>
        </TableRow>
      )}
    </TableBody>
  );
}
