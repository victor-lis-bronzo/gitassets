import { DataTableRoot } from "./components/root";
import { DataTableToolbar } from "./components/toolbar";
import { DataTableContent } from "./components/content";
import { DataTablePageHeader } from "./components/data-table-page-header";
import { DataTableBackButton } from "./components/data-table-back-button";

export const DataTable = {
  Root: DataTableRoot,
  Toolbar: DataTableToolbar,
  Content: DataTableContent,
  PageHeader: DataTablePageHeader,
  BackButton: DataTableBackButton,
};

export type { DataTableColumn } from "./_types/index.ts";
