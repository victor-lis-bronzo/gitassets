import { z } from "zod";
import { PaymentSchema } from "./base";
import { UserSchema } from "../user/base";
import { CreditPackageSchema } from "../credit-package/base";

export const AdminPaymentSchema = PaymentSchema.extend({
  user: UserSchema.pick({
    id: true,
    email: true,
    name: true,
  }),
  creditPackage: CreditPackageSchema.pick({
    id: true,
    name: true,
  }),
});

export type AdminPaymentType = z.infer<typeof AdminPaymentSchema>;
