import { create } from 'zustand';
import { DataTableStore } from '../_types';

export const useDataTable = create<DataTableStore>((set) => ({
  data: [],
  columns: [],
  isLoading: false,

  setData: (data: any[]) => set({ data }),
  setColumns: (columns: any[]) => set({ columns }),
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
}));