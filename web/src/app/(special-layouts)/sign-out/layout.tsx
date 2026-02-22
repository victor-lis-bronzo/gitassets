import { Loader2Icon } from "lucide-react";
import { Suspense } from "react";

export default function SignOutLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[calc(100vh-200px)] md:min-h-svh bg-background">
          <Loader2Icon className="w-8 h-8 animate-spin text-primary" />
        </div>
      }
    >
      {children}
    </Suspense>
  );
}