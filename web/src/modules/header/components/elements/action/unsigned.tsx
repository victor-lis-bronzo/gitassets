import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";

interface HeaderActionUnsignedProps {
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export async function Unsigned({
  href = "/login",
  className,
  children,
}: HeaderActionUnsignedProps) {
  const session = await getServerSession(nextAuthOptions);

  if (session) {
    return null;
  }

  return (
    <Button
      variant="secondary"
      size="sm"
      asChild
      className={cn(
        "gap-2 font-medium border border-primary/10 hover:bg-secondary/80",
        className,
      )}
    >
      <Link href={href}>{children}</Link>
    </Button>
  );
}
