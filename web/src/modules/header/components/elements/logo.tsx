import Link from "next/link";
import { HeaderLogoProps } from "../../_types/logo";
import { cn } from "@/lib/utils";

export function Logo({ children, href, className }: HeaderLogoProps) {
  return <Link href={href || "/"} className={cn(`text-3xl font-bold flex gap-2 cursor-pointer hover:opacity-90 duration-150 hover:tracking-wide`, className)}>{children}</Link>;
}
