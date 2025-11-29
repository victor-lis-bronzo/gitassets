import { z } from "zod";
import { CreatePaymentSchema } from "./create";
import { PaymentSchema } from "./base";

export const UpdatePaymentSchema = PaymentSchema.partial();

export type UpdatePaymentType = z.infer<typeof UpdatePaymentSchema>;
