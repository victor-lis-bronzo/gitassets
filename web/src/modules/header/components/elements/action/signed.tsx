import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { getServerSession } from "next-auth";

interface HeaderActionSignedProps {
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export async function Signed({  
  href = "/",
  className,
  children,
}: HeaderActionSignedProps) {
  const session = await getServerSession(nextAuthOptions);

  if (!session) {
    return null;
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      asChild
      className={cn(
        "gap-2 text-muted-foreground hover:text-foreground transition-colors",
        className,
      )}
    >
      <Link href={href}>{children}</Link>
    </Button>
  );
}
