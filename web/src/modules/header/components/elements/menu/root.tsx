import {
  DropdownMenu
} from "@/components/ui/dropdown-menu";
import { ComponentProps } from "react";

export function MenuRoot(props: ComponentProps<typeof DropdownMenu>) {
  return <DropdownMenu {...props} />;
}