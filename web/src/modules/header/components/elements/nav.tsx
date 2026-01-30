import { cn } from "@/lib/utils";

export function Nav({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <nav className={cn(`flex gap-8 text-gray-400 items-center`, className)}>{children}</nav>
  );
}