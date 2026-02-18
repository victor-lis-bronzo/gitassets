import { z } from "zod";
import { creditPackageId } from "./credit-package-id";

export const CreditPackageSchema = z.object({
  id: creditPackageId,
  name: z.string(),
  price: z.number(),
  credits: z.number().int(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const CreateCreditPackageSchema = CreditPackageSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type CreateCreditPackageType = z.infer<typeof CreateCreditPackageSchema>;

export const UpdateCreditPackageSchema = CreateCreditPackageSchema.partial();

export type UpdateCreditPackageType = z.infer<typeof UpdateCreditPackageSchema>;

export const GetCreditPackageResponseSchema = z.object({
  creditPackage: CreditPackageSchema,
});

export type GetCreditPackagesResponseType = z.infer<typeof GetCreditPackagesResponseSchema>;

export const GetCreditPackagesResponseSchema = z.object({
  creditPackages: z.array(CreditPackageSchema),
});

export const CreditPackageParamsSchema = z.object({
  id: creditPackageId,
});

export type CreditPackageType = z.infer<typeof CreditPackageSchema>;
