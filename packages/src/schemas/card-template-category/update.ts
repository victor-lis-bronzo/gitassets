import { z } from "zod";

export const UpdateCardTemplateCategorySchema = z.object({
  name: z.string().min(1).optional(),
});

export type UpdateCardTemplateCategoryType = z.infer<typeof UpdateCardTemplateCategorySchema>;
