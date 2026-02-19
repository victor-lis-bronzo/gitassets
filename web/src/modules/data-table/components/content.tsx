"use client";

import {
  Table,
} from "@/components/ui/table";
import { useDataTable } from "../providers/store";
import { Loader2 } from "lucide-react";
import { DataTableHeaderComponent } from "./data-table-header";
import { DataTableBodyComponent } from "./data-table-body";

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
        <DataTableHeaderComponent columns={columns} />
        <DataTableBodyComponent filteredData={filteredData} columns={columns} />
      </Table>
    </div>
  );
}