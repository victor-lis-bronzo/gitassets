"use client";

import { createContext, useContext } from "react";
import { DataTableContextProps } from "./types";

const DataTableContext = createContext<DataTableContextProps<any> | undefined>(undefined);

export function useDataTable<T>() {
  const context = useContext(DataTableContext);
  if (!context) {
    throw new Error("useDataTable must be used within a DataTable.Root");
  }
  return context as DataTableContextProps<T>;
}

export { DataTableContext };