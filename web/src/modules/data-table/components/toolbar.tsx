import Form from "next/form";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface DataTableToolbarProps {
  placeholder?: string;
  searchQuery?: string;
  searchAction?: string;
  children?: React.ReactNode;
}

export function DataTableToolbar({
  placeholder = "Filtrar resultados...",
  searchQuery = "",
  searchAction = "",
  children,
}: DataTableToolbarProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <Form
        action={searchAction}
        className="flex items-center flex-1 max-w-sm relative"
      >
        <Input
          name="q"
          placeholder={placeholder}
          defaultValue={searchQuery}
          className="bg-card border-border/50 mr-1.5"
        />
        <Button type="submit" variant="outline" size="icon">
          <Search className="h-4 w-4 text-muted-foreground" />
        </Button>
      </Form>
      <div className="flex items-center gap-2">{children}</div>
    </div>
  );
}
