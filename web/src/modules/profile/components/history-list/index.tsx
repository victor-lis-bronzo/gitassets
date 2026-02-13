import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";
import {
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon,
  PackageIcon,
} from "@phosphor-icons/react/dist/ssr";
import { PaymentType, PaymentStatusType } from "@gitcards/packages";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type PaymentData = PaymentType;
type ProfileHistoryListProps = {
  payments: PaymentData[];
};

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

export function ProfileHistoryList({ payments }: ProfileHistoryListProps) {
  if (payments.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 border border-dashed border-border rounded-lg bg-card/50">
        <div className="bg-muted p-4 rounded-full mb-4">
          <PackageIcon className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold mb-2">Nenhuma compra realizada ainda.</h3>
        <p className="text-muted-foreground text-center max-w-sm mb-6">
          Você ainda não comprou nenhum pacote de créditos. 
        </p>
        <Link href="/pricing">
          <Button>Comprar créditos</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border/40 bg-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent border-border/40 bg-muted/30">
            <TableHead className="pl-6 font-medium text-xs uppercase tracking-wider text-muted-foreground">
              Pacote
            </TableHead>
            <TableHead className="hidden md:table-cell font-medium text-xs uppercase tracking-wider text-muted-foreground">
              Data
            </TableHead>
            <TableHead className="font-medium text-xs uppercase tracking-wider text-muted-foreground">
              Status
            </TableHead>
            <TableHead className="text-right pr-6 font-medium text-xs uppercase tracking-wider text-muted-foreground">
              Preço
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {payments.map((payment) => {
            const StatusIcon = statusConfig[payment.status].icon;
            return (
              <TableRow
                key={payment.id}
                className="group hover:bg-muted/30 border-border/40 transition-colors"
              >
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
                  <div
                    className={cn(
                      "flex items-center gap-2 text-sm font-medium",
                      statusConfig[payment.status].color,
                    )}
                  >
                    <StatusIcon size={16} weight="fill" />
                    <span>{statusConfig[payment.status].label}</span>
                  </div>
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
          })}
        </TableBody>
      </Table>
    </div>
  );
}
