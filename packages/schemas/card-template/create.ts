import { z } from "zod";
import { CardTemplateSchema } from "./base";

export const CreateCardTemplateSchema = CardTemplateSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  userId: true, // Omit userId from creation schema
});

export type CreateCardTemplateType = z.infer<typeof CreateCardTemplateSchema>;
