import { TableCell, TableRow } from "@/components/ui/table";
import { PaymentType } from "@gitassets/packages";
import { StatusBadge } from "./status-badge";

interface HistoryRowProps {
  payment: PaymentType;
}

export function HistoryRow({ payment }: HistoryRowProps) {
  return (
    <TableRow className="group hover:bg-muted/30 border-border/40 transition-colors">
      <TableCell className="pl-6">
        <span className="font-semibold text-foreground text-base">
          {payment.id
            .slice(0, 6)
            .concat("-")
            .concat(payment.id.slice(-6))
            .toUpperCase()}
        </span>
      </TableCell>

      <TableCell className="md:hidden">
        <div className="flex flex-col">
          <span className="text-xs text-muted-foreground mt-0.5">
            {new Intl.DateTimeFormat("pt-BR", {
              day: "2-digit",
              month: "short",
            }).format(new Date(payment.createdAt))}
          </span>
        </div>
      </TableCell>

      <TableCell className="hidden md:table-cell text-muted-foreground text-sm">
        {new Intl.DateTimeFormat("pt-BR", {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        }).format(new Date(payment.createdAt))}
      </TableCell>

      <TableCell>
        <StatusBadge status={payment.status} />
      </TableCell>

      <TableCell className="text-right pr-6">
        <span className="font-mono font-medium text-foreground">
          {new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(payment.amount)}
        </span>
      </TableCell>
    </TableRow>
  );
}
