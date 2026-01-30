import { cn } from "@/lib/utils";
import { HeaderGroupProps } from "../../_types/group";

export function Group({ children, className }: HeaderGroupProps) {
  return (
    <div className={cn("flex items-center gap-6", className)}>
      {children}
    </div>
  );
}