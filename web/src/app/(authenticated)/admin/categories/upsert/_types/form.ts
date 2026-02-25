import { z } from "zod";
import { CardTemplateCategorySchema } from "@gitassets/packages";

export const UpsertCategorySchema = z.object({
  id: CardTemplateCategorySchema.shape.id.optional(),
  name: CardTemplateCategorySchema.shape.name.min(2, "O nome deve ter pelo menos 2 caracteres."),
});

export type UpsertCategoryType = z.infer<typeof UpsertCategorySchema>;
