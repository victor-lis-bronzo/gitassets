type ConfirmDialogRootProps = {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

type ConfirmDialogContentProps = {
  title?: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: "default" | "destructive";
  action: () => Promise<any>;
  onSuccess?: () => void;
}