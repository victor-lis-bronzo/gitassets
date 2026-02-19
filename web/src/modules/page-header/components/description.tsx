import { GenericProps } from "../_types";
import { cn } from "@/lib/utils";

export function PageHeaderDescription({ children, className }: GenericProps) {
  return (
    <p className={cn("text-muted-foreground text-lg", className)}>
      {children}
    </p>
  );
}