import { PaymentService } from "@gitassets/core";
import { AdminPaymentType } from "@gitassets/packages";
import { PageHeader } from "@/modules/page-header"; 
import { UpdatePaymentForm } from "../_components/update-payment-form";
import { redirect } from "next/navigation";

interface EditPaymentPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditPaymentPage({ params }: EditPaymentPageProps) {
  let initialData: AdminPaymentType | null = null;

  try {
    const id = (await params).id;
    initialData = await PaymentService.findById_ADMIN(id);
  } catch (error) {
    console.error("Failed to fetch payment for editing:", error);
    return redirect("/admin/payments");
  }

  if (!initialData) return redirect("/admin/payments");

  return (
    <div className="p-6">
      <PageHeader.Root>
        <PageHeader.BackLink href="/admin/payments">Voltar para Pagamentos</PageHeader.BackLink>
        <PageHeader.Content>
          <PageHeader.Title>Editar Pagamento</PageHeader.Title>
          <PageHeader.Description>Editando status: {initialData.id}</PageHeader.Description>
        </PageHeader.Content>
      </PageHeader.Root>

      <div className="max-w-2xl mx-auto">
        <UpdatePaymentForm payment={initialData} />
      </div>
    </div>
  );
}
