import { cn } from "@/lib/utils";
import { TabsRootProps } from "../_types/root";

export function Root({ children, className }: TabsRootProps) {
  return (
    <div className={cn("mt-8", className)}>
      {children}
    </div>
  );
}