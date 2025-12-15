"use client";

<<<<<<< HEAD
import { QueryClientProvider, useQueryClient } from "@tanstack/react-query";
=======
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
>>>>>>> 25dcbaee93985880c850e2c9823233501fce9bda
import { SessionProvider } from "next-auth/react";
import { ThemeProvider } from "next-themes";
import { ReactNode, useState } from "react";

export function Providers({ children }: { children: ReactNode }) {
<<<<<<< HEAD
  const queryClient = useQueryClient()
=======
  const [queryClient] = useState(() => new QueryClient());
>>>>>>> 25dcbaee93985880c850e2c9823233501fce9bda

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <SessionProvider>
        <QueryClientProvider client={queryClient}>
          {children}
        </QueryClientProvider>
      </SessionProvider>
    </ThemeProvider>
  );
}
