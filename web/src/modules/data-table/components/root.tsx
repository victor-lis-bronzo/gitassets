"use client";

import { ReactNode, useState, useMemo } from "react";
import { DataTableContext } from "../providers/context";
import { DataTableColumn } from "../_types/index";
interface DataTableRootProps<T> {
  data: T[];
  columns: DataTableColumn<T>[];
  children: ReactNode;
  isLoading?: boolean;
  className?: string;
}

export function DataTableRoot<T extends Record<string, any>>({
  data,
  columns,
  children,
  isLoading = false,
  className,
}: DataTableRootProps<T>) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredData = useMemo(() => {
    if (!searchQuery) return data;

    const lowerQuery = searchQuery.toLowerCase();

    return data.filter((item) => {
      return columns.some((col) => {
        const value = item[col.accessorKey as string];
        if (typeof value === "string" || typeof value === "number") {
          return String(value).toLowerCase().includes(lowerQuery);
        }
        return false;
      });
    });
  }, [data, columns, searchQuery]);

  return (
    <DataTableContext.Provider
      value={{
        data,
        filteredData,
        columns,
        searchQuery,
        setSearchQuery,
        isLoading,
      }}
    >
      <div className={`w-full space-y-4 ${className || ""}`}>
        {children}
      </div>
    </DataTableContext.Provider>
  );
}