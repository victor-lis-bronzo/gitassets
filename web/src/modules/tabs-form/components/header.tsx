import { cn } from "@/lib/utils";
import { HeaderProps } from "../_types/header";

export function Header({ children, className }: HeaderProps) {
  return <div className={cn("p-4", className)}>{children}</div>;
}
