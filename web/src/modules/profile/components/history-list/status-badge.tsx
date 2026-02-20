import { cn } from "@/lib/utils";
import { PaymentStatusType } from "@gitassets/packages";
import {
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
} from "@phosphor-icons/react/dist/ssr";

const statusConfig: Record<
  PaymentStatusType,
  { label: string; icon: React.ElementType; color: string }
> = {
  APPROVED: {
    label: "Aprovado",
    icon: CheckCircleIcon,
    color: "text-emerald-500",
  },
  PENDING: {
    label: "Pendente",
    icon: ClockIcon,
    color: "text-amber-500",
  },
  CANCELLED: {
    label: "Falhou",
    icon: XCircleIcon,
    color: "text-red-500",
  },
  REJECTED: {
    label: "Rejeitado",
    icon: XCircleIcon,
    color: "text-red-500",
  },
};

interface StatusBadgeProps {
  status: PaymentStatusType;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status];
  const StatusIcon = config.icon;

  return (
    <div
      className={cn(
        "flex items-center gap-2 text-sm font-medium",
        config.color
      )}
    >
      <StatusIcon size={16} weight="fill" />
      <span>{config.label}</span>
    </div>
  );
}
