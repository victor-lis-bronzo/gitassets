"use client";

import { AlertDialog } from "@/components/ui/alert-dialog";
import { ReactNode, useState } from "react";

export function ConfirmDialogRoot({ children, open, onOpenChange }: ConfirmDialogRootProps) {
  const [internalOpen, setInternalOpen] = useState(false);

  const isControlled = open !== undefined;
  const currentOpen = isControlled ? open : internalOpen;
  const handleOpenChange = isControlled ? onOpenChange : setInternalOpen;

  return (
    <AlertDialog open={currentOpen} onOpenChange={handleOpenChange}>
      {children}
    </AlertDialog>
  );
}