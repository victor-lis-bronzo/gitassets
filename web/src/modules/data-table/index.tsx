import { DataTableRoot } from "./components/root";
import { DataTableToolbar } from "./components/toolbar";
import { DataTableContent } from "./components/content";

export const DataTable = {
  Root: DataTableRoot,
  Toolbar: DataTableToolbar,
  Content: DataTableContent,
};

export type { DataTableColumn } from "./_types/index.ts";