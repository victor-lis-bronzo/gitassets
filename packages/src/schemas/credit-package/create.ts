import { z } from "zod";
import { CreditPackageSchema } from "./base";

export const CreateCreditPackageSchema = CreditPackageSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateCreditPackageType = z.infer<typeof CreateCreditPackageSchema>;
