import { Coins } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";

interface HeaderCreditsProps {
  className?: string;
}

export async function HeaderCredits({ className }: HeaderCreditsProps) {
  const session = await getServerSession(nextAuthOptions);
  
  if (!session) {
    return null;
  }
  
  return (
    <Badge 
      variant="secondary" 
      className={cn("gap-1.5 px-3 py-1.5 text-sm font-medium border-primary/20", className)}
      title={`Você possui ${session.user.credits} créditos`}
    >
      <Coins className="size-4 text-primary fill-primary/10" />
      <span>{session.user.credits}</span>
    </Badge>
  );
}