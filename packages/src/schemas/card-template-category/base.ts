import { z } from "zod";

export const CardTemplateCategoryIdSchema = z.string().cuid();
export type CardTemplateCategoryIdType = z.infer<typeof CardTemplateCategoryIdSchema>;

export const CardTemplateCategorySchema = z.object({
  id: CardTemplateCategoryIdSchema,
  name: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CardTemplateCategoryType = z.infer<typeof CardTemplateCategorySchema>;
