import { z } from "zod";

export const paymentId = z.string().cuid();

export type PaymentIdType = z.infer<typeof paymentId>;
