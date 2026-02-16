import { ReactNode } from "react";

export type DataTableColumn<T> = {
  header: string;
  accessorKey: keyof T | string;
  cell?: (item: T) => ReactNode;
  className?: string;
}

export type DataTableContextProps<T> = {
  data: T[];
  filteredData: T[];
  columns: DataTableColumn<T>[];
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isLoading?: boolean;
}