import { ActionVariantProps } from "@/modules/header/_types/action";
import { buttonClass } from "./utils/buttonClass";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";

export async function Unsigned({
  children,
  className,
  href,
}: ActionVariantProps) {
  const session = await getServerSession(nextAuthOptions);

  if (session) {
    return null;
  }

  return (
    <Link href={href} className={cn(buttonClass, className)}>
      {children}
    </Link>
  );
}
