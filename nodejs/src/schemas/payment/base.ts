import { z } from "zod";
import { userId } from "../user";
import { paymentId } from "./payment-id";
import { creditPackageId } from "../credit-package";
import { PaymentStatusSchema } from "./payment-status";

export const PaymentSchema = z.object({
  id: paymentId,
  userId: userId,
  creditPackageId: creditPackageId,
  amount: z.number(),
  status: PaymentStatusSchema,
  paymentGatewayId: z.string().nullable(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type PaymentType = z.infer<typeof PaymentSchema>;
