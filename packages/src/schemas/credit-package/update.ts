import { z } from "zod";
import { CreateCreditPackageSchema } from "./create";

export const UpdateCreditPackageSchema = CreateCreditPackageSchema.partial();

export type UpdateCreditPackageType = z.infer<typeof UpdateCreditPackageSchema>;
