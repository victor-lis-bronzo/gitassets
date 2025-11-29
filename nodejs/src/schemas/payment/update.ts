import { z } from "zod";
import { PaymentStatusSchema } from "./payment-status";

export const UpdatePaymentSchema = z.object({
  status: PaymentStatusSchema,
});

export type UpdatePaymentType = z.infer<typeof UpdatePaymentSchema>;
