import { z } from "zod";
import { CreditPackageSchema } from "@gitassets/packages";

export const UpsertPackageSchema = z.object({
  id: CreditPackageSchema.shape.id.optional(),
  name: CreditPackageSchema.shape.name.min(1, "O nome é obrigatório."),
  price: z.number().min(1, "O preço deve ser um número positivo."),
  credits: z.number().int().min(1, "A quantidade de créditos deve ser pelo menos 1."),
});

export type UpsertPackageType = z.infer<typeof UpsertPackageSchema>;
