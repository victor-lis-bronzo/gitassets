import { GenericProps } from "../_types";
import { cn } from "@/lib/utils";

export function PageHeaderContent({ children, className }: GenericProps) {
  return (
    <div className={cn("text-center", className)}>
      {children}
    </div>
  );
}