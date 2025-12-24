import { z } from "zod";

export const UpdateCardTemplateFieldsSchema = z.object({
  fields: z.union([z.string(), z.record(z.any()), z.array(z.any())]),
});

export type UpdateCardTemplateFieldsType = z.infer<
  typeof UpdateCardTemplateFieldsSchema
>;
