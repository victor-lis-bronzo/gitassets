import { GenericProps } from "../_types";
import { cn } from "@/lib/utils";

export function PageHeaderRoot({ children, className }: GenericProps) {
  return (
    <div className={cn("mb-8 flex flex-col items-center justify-center w-full gap-6", className)}>
      {children}
    </div>
  );
}
