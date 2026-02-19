import { z } from "zod";
import { PaymentSchema } from "./base";

export const CreatePaymentSchema = PaymentSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  userId: true,
  status: true,
  paymentGatewayId: true,
  // amount: true,
}).merge(z.object({
  paymentGatewayId: z.string().optional(),
}));

export type CreatePaymentType = z.infer<typeof CreatePaymentSchema>;
