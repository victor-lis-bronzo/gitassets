import { DataTableFactoryProps } from "./_types";
import { DataTableContent } from "./components/content";
import { DataTableRoot } from "./components/root";
import { DataTableToolbar } from "./components/toolbar";

export function createDataTable<T>(dataTableConfig: DataTableFactoryProps<T>) {
  const processedData = dataTableConfig.data.map((row) => {
    const newRow = { ...row } as any;

    dataTableConfig.columns.forEach((col) => {
      if (col.cell && typeof col.cell === "function") {
        const renderKey = `__rendered_${String(col.accessorKey)}`;
        newRow[renderKey] = col.cell(row);
      }
    });

    return newRow;
  });

  const clientColumns = dataTableConfig.columns.map((col) => ({
    ...col,
    cell: undefined,
    renderedKey: col.cell ? `__rendered_${String(col.accessorKey)}` : undefined,
  }));

  return {
    Root: (props: any) => (
      <DataTableRoot
        {...props}
        data={processedData}
        columns={clientColumns}
      />
    ),
    Toolbar: DataTableToolbar,
    Content: DataTableContent,
  };
}