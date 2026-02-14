import { z } from "zod";
import { userId } from "../user";
import { cardTemplateId } from "./card-template-id";
import { CardVisibilitySchema } from "./visibility";

export const CardTemplateSchema = z.object({
  id: cardTemplateId,
  name: z.string(),
  description: z.string().nullable().optional(),
  visibility: CardVisibilitySchema,
  svgContent: z.string(),
  fields: z.record(z.string(), z.any()).or(z.string()),
  createdAt: z.date(),
  updatedAt: z.date(),
  userId: userId,
  creditCost: z.number(),
  categoryId: z.string().cuid().optional().nullable(),
});

export type CardTemplateType = z.infer<typeof CardTemplateSchema>;
