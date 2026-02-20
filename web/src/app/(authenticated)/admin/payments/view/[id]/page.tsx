import { PaymentService } from "@gitassets/core";
import { AdminPaymentType } from "@gitassets/packages";
import { PageHeader } from "@/modules/page-header";
import { redirect } from "next/navigation";
import { Badge } from "@/components/ui/badge";

interface PaymentViewPageProps {
  params: Promise<{ id: string }>;
}

export default async function PaymentViewPage({ params }: PaymentViewPageProps) {
  let payment: AdminPaymentType | null = null;

  try {
    const id = (await params).id;
    payment = await PaymentService.findById_ADMIN(id);
  } catch (error) {
    console.error("Failed to fetch payment for viewing:", error);
    return redirect("/admin/payments");
  }

  if (!payment) return redirect("/admin/payments");

  return (
    <div className="p-6">
      <PageHeader.Root>
        <PageHeader.BackLink href="/admin/payments">
          Voltar para Pagamentos
        </PageHeader.BackLink>

        <PageHeader.Content>
          <PageHeader.Title>Visualizar Pagamento</PageHeader.Title>
          <PageHeader.Description>ID: {payment.id}</PageHeader.Description>
        </PageHeader.Content>
      </PageHeader.Root>

      <div className="max-w-4xl mx-auto space-y-6">
        <div className="bg-card p-6 rounded-lg shadow-sm border space-y-4">
          <h2 className="text-xl font-semibold border-b pb-2">Detalhes da Transação</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-4">
            <div>
              <p className="text-sm text-muted-foreground">ID do Pagamento:</p>
              <p className="font-mono text-xs">{payment.id}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">ID no Gateway:</p>
              <p className="font-mono text-xs">{payment.paymentGatewayId || "Não vinculado"}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Usuário:</p>
              <p className="font-medium">{payment.user?.name || "Sem nome"}</p>
              <p className="text-xs text-muted-foreground">{payment.user?.email}</p>
              <p className="text-xs font-mono text-muted-foreground">ID: {payment.userId}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Pacote:</p>
              <p className="font-medium">{payment.creditPackage?.name || "Pacote removido"}</p>
              <p className="text-xs font-mono text-muted-foreground">ID: {payment.creditPackageId}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Valor:</p>
              <p className="font-medium text-lg">R$ {payment.amount.toFixed(2)}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Status:</p>
              <Badge 
                variant={
                  payment.status === "APPROVED" ? "default" : 
                  payment.status === "REJECTED" ? "destructive" : 
                  payment.status === "PENDING" ? "secondary" : 
                  "outline"
                }
              >
                {payment.status}
              </Badge>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Criado em:</p>
              <p className="font-medium">{new Date(payment.createdAt).toLocaleString("pt-BR")}</p>
            </div>

            <div>
              <p className="text-sm text-muted-foreground">Atualizado em:</p>
              <p className="font-medium">{new Date(payment.updatedAt).toLocaleString("pt-BR")}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
