import { GenericProps } from "../_types";
import { cn } from "@/lib/utils";

export function PageHeaderTitle({ children, className }: GenericProps) {
  return (
    <h1 className={cn("text-3xl font-bold tracking-tight", className)}>
      {children}
    </h1>
  );
}
