"use client";

import { useEffect, useState } from "react";
import { signOut } from "next-auth/react";
import { Loader2, HeartCrack } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSearchParams } from "next/navigation";

export default function SignOutPage() {
  const searchParams = useSearchParams();
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setIsRedirecting(true);
      await signOut({
        redirect: true,
        callbackUrl: searchParams.get("callbackUrl") || "/login",
      });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-200px)] md:min-h-svh bg-background text-foreground p-6">
      <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-700">

        <div className="relative mb-8 group">
          <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-1000" />
          <HeartCrack 
            className={cn(
              "w-32 h-32 text-primary mx-auto opacity-80",
              "animate-float duration-[3000ms]"
            )}
            strokeWidth={1.5}
          />
  
          {/* <span className="absolute -top-4 -right-4 text-4xl animate-pulse delay-700"><LogOutIcon /></span> */}
        </div>

        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 tracking-tight">
          Até logo!
        </h1>

        <p className="text-lg text-muted-foreground mb-10 max-w-md mx-auto leading-relaxed">
          Esperamos ver você editando cards incríveis novamente em breve.
          <br />
          <span className="text-sm opacity-80">Finalizando sua sessão...</span>
        </p>

        <div className={cn(
          "flex items-center justify-center gap-2 text-sm text-muted-foreground transition-opacity duration-500",
          isRedirecting ? "opacity-100" : "opacity-0"
        )}>
          <Loader2 className="w-4 h-4 animate-spin text-primary" />
          <span>Redirecionando para o login</span>
        </div>

      </div>
    </div>
  );
}