"use client";

import { AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { ReactNode } from "react";

export function ConfirmDialogTrigger({ children }: { children: ReactNode }) {
  // @ts-ignore
  return <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>;
}
