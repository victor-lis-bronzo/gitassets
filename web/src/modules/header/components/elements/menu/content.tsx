import { DropdownMenuContent } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

export function MenuContent({ className, ...props }: ComponentProps<typeof DropdownMenuContent>) {
  return (
    <DropdownMenuContent
      className={cn("bg-[#0B0A15] border-white/10 text-gray-200", className)}
      {...props}
    />
  );
}