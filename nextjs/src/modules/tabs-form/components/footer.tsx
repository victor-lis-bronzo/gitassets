import { cn } from "@/lib/utils";
import { FooterProps } from "../_types/footer";

export function Footer({ children, className }: FooterProps) {
  return <div className={cn("p-4 mb-4", className)}>{children}</div>;
}
