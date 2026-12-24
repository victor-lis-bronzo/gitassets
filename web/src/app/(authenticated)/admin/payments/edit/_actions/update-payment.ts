"use server";

import { requireAdmin } from "@/utils/auth/require-admin";
import { PaymentService } from "@gitassets/core";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { PaymentStatusSchema, PaymentSchema } from "@gitassets/packages";

const UpdatePaymentFormSchema = z.object({
  id: PaymentSchema.shape.id,
  status: PaymentStatusSchema,
});

export type UpdatePaymentFormType = z.infer<typeof UpdatePaymentFormSchema>;

export type UpdatePaymentResponse = {
  success: boolean;
  message?: string;
  error?: string;
};

export default async function updatePaymentAction(
  data: UpdatePaymentFormType,
): Promise<UpdatePaymentResponse> {
  await requireAdmin();

  const result = UpdatePaymentFormSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      error: "Dados inválidos.",
    };
  }

  try {
    const { id, status } = result.data;

    await PaymentService.update_ADMIN(id, { status });
    
    revalidatePath("/admin/payments");
    
    return {
      success: true,
      message: "Pagamento atualizado com sucesso!",
    };
  } catch (error: any) {
    console.error("UpdatePaymentAction Error:", error);
    return {
      success: false,
      error: "Ocorreu um erro ao atualizar o pagamento.",
    };
  }
}
