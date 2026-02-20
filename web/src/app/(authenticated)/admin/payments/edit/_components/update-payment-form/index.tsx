"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { PaymentStatusSchema, PaymentSchema, AdminPaymentType } from "@gitassets/packages";
import { z } from "zod";
import updatePaymentAction from "../../_actions/update-payment";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const FormSchema = z.object({
  id: PaymentSchema.shape.id,
  status: PaymentStatusSchema,
});

type FormType = z.infer<typeof FormSchema>;

interface UpdatePaymentFormProps {
  payment: AdminPaymentType;
}

export function UpdatePaymentForm({ payment }: UpdatePaymentFormProps) {
  const router = useRouter();

  const form = useForm<FormType>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      id: payment.id,
      status: payment.status,
    },
  });

  async function onSubmit(data: FormType) {
    try {
      const result = await updatePaymentAction(data);

      if (result.success) {
        toast.success(result.message || "Pagamento atualizado com sucesso!");
        router.push("/admin/payments");
      } else {
        toast.error(result.error || "Erro ao atualizar pagamento.");
      }
    } catch (error) {
      toast.error("Erro inesperado. Tente novamente.");
      console.error(error);
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <div className="bg-card p-4 rounded-lg border mb-4 space-y-2">
          <p className="text-sm font-semibold">Resumo do Pagamento</p>
          <p className="text-sm text-muted-foreground">ID: {payment.id}</p>
          <p className="text-sm text-muted-foreground">Usuário: {payment.user?.email}</p>
          <p className="text-sm text-muted-foreground">Pacote: {payment.creditPackage?.name}</p>
          <p className="text-sm text-muted-foreground font-medium">Valor: R$ {payment.amount.toFixed(2)}</p>
        </div>

        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status do Pagamento</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione um status" />
                  </SelectTrigger>
                </FormControl>
                {/* @ts-ignore */}
                {/* @ts-ignore */}
                <SelectContent>
                  {/* @ts-ignore */}
                  <SelectItem value="PENDING">PENDING (Pendente)</SelectItem>
                  {/* @ts-ignore */}
                  <SelectItem value="APPROVED">APPROVED (Aprovado)</SelectItem>
                  {/* @ts-ignore */}
                  <SelectItem value="REJECTED">REJECTED (Rejeitado)</SelectItem>
                  {/* @ts-ignore */}
                  <SelectItem value="CANCELLED">CANCELLED (Cancelado)</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        {/* <div className="bg-amber-500/10 border border-amber-500/50 p-3 rounded-md mb-4">
          <p className="text-xs text-amber-500 font-medium">
            Nota: Alterar o status para APPROVED (Aprovado) adicionará automaticamente os créditos do pacote ao usuário.
          </p>
        </div> */}

        <Button type="submit" className="w-full">
          {form.formState.isSubmitting ? "Atualizando..." : "Atualizar Status"}
        </Button>
      </form>
    </Form>
  );
}