import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

export function MenuItem({ className, ...props }: ComponentProps<typeof DropdownMenuItem> & { className?: string, children: React.ReactNode }) {
  // @ts-ignore
  return <DropdownMenuItem className={cn("focus:bg-[#2DDC84] focus:text-black cursor-pointer transition-colors", className)} {...props} />;
}