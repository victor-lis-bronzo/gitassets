
import { z } from "zod";
import { PaymentSchema } from "./base";

export const GetPaymentsResponseSchema = z.object({
  payments: z.array(PaymentSchema),
});
