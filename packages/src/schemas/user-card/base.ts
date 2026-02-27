import { z } from "zod";
import { userId } from "../user";
import { CardTemplateCategorySchema } from "../card-template-category";
import { cardTemplateId, CardTemplateSchema } from "../card-template";
import { userCardId } from "./user-card-id";

export const UserCardSchema = z.object({
  id: userCardId,
  userId: userId,
  data: z.record(z.string(), z.any()),
  createdAt: z.date(),
  updatedAt: z.date(),
  templateId: cardTemplateId,
  categoryId: z.string().cuid().optional().nullable(),
  template: z.object({
    id: cardTemplateId,
    name: CardTemplateSchema.shape.name,
    description: CardTemplateSchema.shape.description,
    visibility: CardTemplateSchema.shape.visibility,
    svgContent: CardTemplateSchema.shape.svgContent,
    fields: CardTemplateSchema.shape.fields,
    createdAt: CardTemplateSchema.shape.createdAt,
    updatedAt: CardTemplateSchema.shape.updatedAt,
    userId: CardTemplateSchema.shape.userId,
    creditCost: CardTemplateSchema.shape.creditCost,
    categoryId: CardTemplateSchema.shape.categoryId,
    category: z
      .object({
        id: CardTemplateCategorySchema.shape.id,
        name: CardTemplateCategorySchema.shape.name,
      })
      .optional()
      .nullable(),
  }),
});

export type UserCardType = z.infer<typeof UserCardSchema>;
