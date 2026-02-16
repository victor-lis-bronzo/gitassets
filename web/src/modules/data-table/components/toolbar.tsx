"use client";

import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { useDataTable } from "../providers/context";
interface DataTableToolbarProps {
  placeholder?: string;
  children?: React.ReactNode;
}

export function DataTableToolbar({ placeholder = "Filtrar resultados...", children }: DataTableToolbarProps) {
  const { searchQuery, setSearchQuery } = useDataTable();

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center flex-1 max-w-sm relative">
        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder={placeholder}
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          className="pl-9 bg-card border-border/50"
        />
      </div>
      <div className="flex items-center gap-2">
        {children}
      </div>
    </div>
  );
}