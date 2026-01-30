// header/components/root.tsx
import { cn } from "@/lib/utils";
import { HeaderRootProps } from "../_types/root";

export function Root({ children, className }: HeaderRootProps) {
  return (
    <header
      className={cn(
        "py-4 px-4 mx-4 flex items-center justify-between border-b border-gray-200/20",
        className,
      )}
    >
      {children}
    </header>
  );
}
