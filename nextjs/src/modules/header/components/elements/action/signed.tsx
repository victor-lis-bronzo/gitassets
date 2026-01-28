import { ActionVariantProps } from "@/modules/header/_types/action";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { buttonClass } from "./utils/buttonClass";

export async function Signed({ children, className, href }: ActionVariantProps) {
  const session = await getServerSession();

  if (!session) {
    return null;
  }

  return (
    <Link href={href} className={cn(buttonClass, className)}>
      {children}
    </Link>
  );
}
