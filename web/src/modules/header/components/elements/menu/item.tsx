"use client"
import { DropdownMenuItem } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { ComponentProps } from "react";

export function MenuItem({ className, ...props }: ComponentProps<typeof DropdownMenuItem> & { className?: string, children: React.ReactNode, href?: string }) {
  const router = useRouter()
  // @ts-ignore
  return <DropdownMenuItem onClick={() => props.href && router.push(props.href)} className={cn("focus:bg-foreground focus:text-black cursor-pointer transition-colors", className)} {...props} />;
}