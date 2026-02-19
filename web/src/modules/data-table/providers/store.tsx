import { create } from 'zustand';
import { DataTableStore } from '../_types';

export const useDataTable = create<DataTableStore>((set) => ({
  data: [],
  filteredData: [],
  columns: [],
  searchQuery: '',
  isLoading: false,

  setSearchQuery: (query: string) => {
    set((state) => {
      const lowerQuery = query.toLowerCase();

      const filtered = lowerQuery
        ? state.data.filter((row: any) => {
            return state.columns.some((col) => {
              const value = row[col.accessorKey];
              return String(value ?? "").toLowerCase().includes(lowerQuery);
            });
          })
        : state.data;

      return { searchQuery: query, filteredData: filtered };
    });
  },

  setData: (data: any[]) => set({ data, filteredData: data }),
  setColumns: (columns: any[]) => set({ columns }),
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
}));