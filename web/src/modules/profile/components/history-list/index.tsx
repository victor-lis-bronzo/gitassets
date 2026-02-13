"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { PaymentType, PaymentStatusType } from "@gitcards/packages";

type PaymentData = PaymentType;

interface ProfileHistoryListProps {
  payments: PaymentData[];
}

const statusMap: Record<
  PaymentStatusType,
  { label: string; className: string }
> = {
  APPROVED: {
    label: "Pago",
    className:
      "bg-emerald-500/10 text-emerald-500 border-emerald-500/20 hover:bg-emerald-500/20",
  },
  PENDING: {
    label: "Pendente",
    className:
      "bg-yellow-500/10 text-yellow-500 border-yellow-500/20 hover:bg-yellow-500/20",
  },
  CANCELLED: {
    label: "Falhou",
    className:
      "bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20",
  },
  REJECTED: {
    label: "Rejeitado",
    className:
      "bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20",
  },
};

export function ProfileHistoryList({ payments }: ProfileHistoryListProps) {
  if (payments.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground border border-dashed rounded-lg bg-card/30">
        <p>Nenhuma transação encontrada no histórico.</p>
      </div>
    );
  }

  return (
    <div className="border border-border rounded-lg overflow-hidden bg-card">
      <Table>
        <TableHeader className="bg-muted/50">
          <TableRow className="hover:bg-transparent">
            <TableHead>ID da Compra</TableHead>
            <TableHead>Data</TableHead>
            <TableHead>ID do Pacote</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Valor</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payments.map((payment) => (
            <TableRow key={payment.id}>
              <TableCell>
                <span className="font-bold text-foreground">{payment.id}</span>
              </TableCell>
              <TableCell className="font-medium text-muted-foreground">
                {new Intl.DateTimeFormat("pt-BR", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                }).format(new Date(payment.createdAt))}
              </TableCell>
              <TableCell className="font-medium text-muted-foreground">
                  {payment.creditPackageId}
              </TableCell>
              <TableCell>
                <Badge
                  variant="outline"
                  className={cn(
                    "font-normal",
                    statusMap[payment.status]?.className,
                  )}
                >
                  {statusMap[payment.status]?.label || payment.status}
                </Badge>
              </TableCell>
              <TableCell className="text-right font-medium">
                {new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }).format(payment.amount)}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
