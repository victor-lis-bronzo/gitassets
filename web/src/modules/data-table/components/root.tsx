"use client";

import { useEffect } from "react";
import { useDataTable } from "../providers/store";
import { DataTableRootProps } from "../_types/index";

export function DataTableRoot<T>({
  data,
  columns,
  children,
  isLoading = false,
  className,
}: DataTableRootProps<T>) {
  const { setData, setColumns, setIsLoading } = useDataTable();

  useEffect(() => {
    setData(data);
    setColumns(columns);
    setIsLoading(isLoading);
  }, [data, columns, isLoading, setData, setColumns, setIsLoading]);

  return (
    <div className={`w-full space-y-4 ${className || ""}`}>
      {children}
    </div>
  );
}