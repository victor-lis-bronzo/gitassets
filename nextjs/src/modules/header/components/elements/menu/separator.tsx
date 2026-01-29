import { DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { DropdownMenuSeparatorProps } from "@radix-ui/react-dropdown-menu";
import { RefAttributes } from "react";

export const MenuSeparator = ({ className, ...props }: DropdownMenuSeparatorProps & RefAttributes<HTMLDivElement> & { className?: string }) => <DropdownMenuSeparator {...props} />;