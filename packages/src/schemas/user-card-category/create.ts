import { z } from "zod";

export const CreateUserCardCategorySchema = z.object({
  name: z
    .string()
    .min(1, "O nome da categoria é obrigatório")
    .max(80, "O nome da categoria não pode exceder 80 caracteres"),
});

export type CreateUserCardCategoryType = z.infer<
  typeof CreateUserCardCategorySchema
>;
