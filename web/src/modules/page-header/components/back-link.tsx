import { PageHeaderBackLinkProps } from "../_types";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { cn } from "@/lib/utils";


export function PageHeaderBackLink({ href, children, className, ...props }: PageHeaderBackLinkProps) {
  return (
    <Link
      href={href}
      className={cn("flex items-center text-sm text-muted-foreground hover:underline", className)}
      {...props}
    >
      <ArrowLeft className="mr-2 h-4 w-4" />
      {children}
    </Link>
  );
}