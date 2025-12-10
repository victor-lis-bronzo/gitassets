import { z } from "zod";
import { userId } from "../user";
import { cardTemplateId } from "./card-template-id";
import { CardVisibilitySchema } from "./visibility";

export const FieldDefinitionSchema = z.object({
  key: z.string(),
  label: z.string(),
  type: z.enum(["text", "number", "color", "select", "boolean"]),
  placeholder: z.string().optional(),
  defaultValue: z.union([z.string(), z.number(), z.boolean()]).optional(),
  options: z.array(z.object({ label: z.string(), value: z.string() })).optional(),
  description: z.string().optional(),
});

export type FieldDefinitionType = z.infer<typeof FieldDefinitionSchema>;

export const CardTemplateSchema = z.object({
  id: cardTemplateId,
  name: z.string(),
  visibility: CardVisibilitySchema,
  svgContent: z.string(),
  fields: z.json().nullable().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
  userId: userId,
  price: z.number().optional().or(z.coerce.number()),
});

export type CardTemplateType = z.infer<typeof CardTemplateSchema>;
