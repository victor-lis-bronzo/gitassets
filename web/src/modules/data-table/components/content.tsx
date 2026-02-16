"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useDataTable } from "../providers/context";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import { DataTableColumn, DataTableContextProps } from "../_types";

export function DataTableContent() {
  const { filteredData, columns, isLoading } = useDataTable();

  if (isLoading) {
    return (
      <div className="rounded-md border border-border/50 bg-card h-64 flex items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="rounded-md border border-border/50 bg-card overflow-hidden">
      <Table>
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
        <TableBody>
          {filteredData.length > 0 ? (
            filteredData.map((row: DataTableContextProps<any>, rowIndex: number) => (
              <TableRow
                key={rowIndex}
                className="border-border/50 hover:bg-muted/30 transition-colors"
              >
                {columns.map((col: DataTableColumn<any>, index: number) => (
                  <TableCell key={String(col.accessorKey) + index} className={cn("py-3", col.className)}>
                    {col.cell
                      ? col.cell(row)
                      : (row[col.accessorKey as any] as React.ReactNode)
                    }
                  </TableCell>
                ))}
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell colSpan={columns.length} className="h-24 text-center text-muted-foreground">
                Nenhum resultado encontrado.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}