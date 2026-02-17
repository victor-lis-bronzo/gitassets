import { ReactNode } from "react";

export type DataTableColumn<T> = {
  header: string;
  accessorKey: keyof T | "actions";
  cell?: (item: T) => ReactNode;
  className?: string;
  renderedKey?: string; // Importante para o Factory
};

// Interface da Store do Zustand
export type DataTableStore = {
  data: any[];
  filteredData: any[];
  columns: DataTableColumn<any>[];
  searchQuery: string;
  isLoading: boolean;

  // Actions
  setSearchQuery: (query: string) => void;
  setData: (data: any[]) => void;
  setColumns: (columns: DataTableColumn<any>[]) => void;
  setIsLoading: (isLoading: boolean) => void;
};

export type DataTableRootProps<T> = {
  data: T[];
  columns: DataTableColumn<T>[];
  children: ReactNode;
  isLoading?: boolean;
  className?: string;
};

export type DataTableFactoryProps<T> = {
  data: T[];
  columns: DataTableColumn<T>[];
};
