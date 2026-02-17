"use client";

import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { useState, useTransition } from "react";
import { toast } from "sonner";

export function ConfirmDialogContent({
  title = "Você tem certeza absoluta?",
  description = "Essa ação não pode ser desfeita. Isso excluirá permanentemente o item e removerá os dados de nossos servidores.",
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  variant = "destructive",
  action,
  onSuccess,
}: ConfirmDialogContentProps) {
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(true);

  const handleConfirm = (e: React.MouseEvent) => {
    e.preventDefault();

    startTransition(async () => {
      try {
        await action();
        toast.success("Operação realizada com sucesso!");
        if (onSuccess) onSuccess();

        document.getElementById("close-dialog-btn")?.click();
      } catch (error) {
        toast.error("Ocorreu um erro ao processar a ação.");
        console.error(error);
      }
    });
  };

  return (
    <AlertDialogContent>
      <AlertDialogHeader>
        {/* @ts-ignore */}
        <AlertDialogTitle>{title}</AlertDialogTitle>
        {/* @ts-ignore */}
        <AlertDialogDescription>{description}</AlertDialogDescription>
      </AlertDialogHeader>

      <AlertDialogFooter>
        {/* @ts-ignore */}
        <AlertDialogCancel id="close-dialog-btn" disabled={isPending}>
          {cancelLabel}
        </AlertDialogCancel>

        <Button variant={variant} onClick={handleConfirm} disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {confirmLabel}
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  );
}
