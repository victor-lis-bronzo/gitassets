import { z } from "zod";
import { userId } from "../user";
import { cardTemplateId } from "./card-template-id";
import { CardVisibilitySchema } from "./visibility";

export const CardTemplateSchema = z.object({
  id: cardTemplateId,
  name: z.string(),
  visibility: CardVisibilitySchema,
  svgContent: z.string(),
  fields: z.record(z.any(), z.any()).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  userId: userId,
  price: z.number().min(0).max(10000),
});

export type CardTemplateType = z.infer<typeof CardTemplateSchema>;
