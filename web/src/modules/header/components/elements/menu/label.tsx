import { DropdownMenuLabel } from "@/components/ui/dropdown-menu";
import { DropdownMenuLabelProps } from "@radix-ui/react-dropdown-menu";
import { RefAttributes } from "react";

export const MenuLabel = ({ inset, ...props }: DropdownMenuLabelProps & RefAttributes<HTMLDivElement> & {
  inset?: boolean;
  className?: string;
  children?: React.ReactNode;
}) => <DropdownMenuLabel data-inset={inset} {...props} />;