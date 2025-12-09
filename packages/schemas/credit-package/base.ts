import { z } from "zod";

export const CreditPackageSchema = z.object({
  id: z.string().cuid(),
  name: z.string(),
  price: z.number(),
  credits: z.number().int(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const GetCreditPackageResponseSchema = z.object({
  creditPackage: CreditPackageSchema,
});

export const GetCreditPackagesResponseSchema = z.object({
  creditPackages: z.array(CreditPackageSchema),
});

export const CreditPackageParamsSchema = z.object({
  id: z.string().cuid(),
});


export type CreditPackageType = z.infer<typeof CreditPackageSchema>;
export type CreditPackageIdType = CreditPackageType["id"];
