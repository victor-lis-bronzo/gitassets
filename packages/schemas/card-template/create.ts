import { z } from "zod";
import { CardTemplateSchema } from "./base";

export const CreateCardTemplateSchema = CardTemplateSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  userId: true, // Omit userId from creation schema
}).extend({
  fields: z.string().nullable().optional(),
});

export type CreateCardTemplateType = z.infer<typeof CreateCardTemplateSchema>;
