import {
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { ComponentProps } from "react";

export function MenuTrigger({ className, ...props }: ComponentProps<typeof DropdownMenuTrigger> & { className?: string }) {
  // @ts-ignore
  return <DropdownMenuTrigger className={cn("cursor-pointer", className)} {...props} />;
}