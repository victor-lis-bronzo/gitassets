import {
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { MenuIcon } from "lucide-react";
import { ComponentProps } from "react";

export function MenuTrigger({ className, children, ...props }: ComponentProps<typeof DropdownMenuTrigger> & { className?: string, children?: React.ReactNode }) {
  // @ts-ignore
  return (<DropdownMenuTrigger className={cn("cursor-pointer", className)} {...props}>
    {children || <MenuIcon className="size-6 text-white" />}
  </DropdownMenuTrigger>)
}