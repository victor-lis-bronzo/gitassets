import { z } from "zod";

export const PaymentStatusSchema = z.enum([
  "PENDING",
  "APPROVED",
  "REJECTED",
  "CANCELLED",
]);

export type PaymentStatusType = z.infer<typeof PaymentStatusSchema>;
