import { z } from "zod";
import { CardTemplateSchema } from "./base";
import { CardTemplateCategorySchema } from "../card-template-category";

export const CardTemplateWithUserSchema = CardTemplateSchema.extend({
  user: z.object({
    name: z.string().nullable(),
  }),
  category: z.object({
    id: CardTemplateCategorySchema.shape.id,
    name: CardTemplateCategorySchema.shape.name,
  }).optional().nullable(),
});

export type CardTemplateWithUserType = z.infer<
  typeof CardTemplateWithUserSchema
>;
