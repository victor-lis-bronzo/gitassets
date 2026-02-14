import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { PaymentType } from "@gitcards/packages";
import { EmptyState } from "./empty-state";
import { HistoryRow } from "./history-row";

type PaymentData = PaymentType;
type ProfileHistoryListProps = {
  payments: PaymentData[];
};

export function ProfileHistoryList({ payments }: ProfileHistoryListProps) {
  if (payments.length === 0) {
    return <EmptyState />;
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
          {payments.map((payment) => (
            <HistoryRow key={payment.id} payment={payment} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}