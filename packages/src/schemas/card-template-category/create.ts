import { z } from "zod";

export const CreateCardTemplateCategorySchema = z.object({
  name: z.string().min(1),
});

export type CreateCardTemplateCategoryType = z.infer<typeof CreateCardTemplateCategorySchema>;
