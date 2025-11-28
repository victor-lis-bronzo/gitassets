import { z } from "zod";

export const CardVisibilitySchema = z.enum(["PRIVATE", "PUBLIC"]);

export const cardTemplateId = z.string().cuid();

export type CardTemplateIdType = z.infer<typeof cardTemplateId>;

export const CardTemplateSchema = z.object({
  id: cardTemplateId,
  name: z.string(),
  visibility: CardVisibilitySchema,
  svgContent: z.string(),
  fields: z.record(z.any(), z.any()).optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const CreateCardTemplateSchema = CardTemplateSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const UpdateCardTemplateSchema = CreateCardTemplateSchema.partial();

export const CardTemplateParamsSchema = z.object({
  id: cardTemplateId,
});

export const GetCardTemplateResponseSchema = z.object({
  cardTemplate: CardTemplateSchema,
});

export const GetCardTemplatesResponseSchema = z.object({
  cardTemplates: z.array(CardTemplateSchema),
});

export const DeleteCardTemplateResponseSchema = z.object({
  message: z.string(),
});

export type CardTemplateType = z.infer<typeof CardTemplateSchema>;
export type CardVisibilityType = z.infer<typeof CardVisibilitySchema>;
export type CreateCardTemplateType = z.infer<typeof CreateCardTemplateSchema>;
export type UpdateCardTemplateType = z.infer<typeof UpdateCardTemplateSchema>;
export type CardTemplateParamsType = z.infer<typeof CardTemplateParamsSchema>;
export type GetCardTemplateResponseType = z.infer<
  typeof GetCardTemplateResponseSchema
>;
export type GetCardTemplatesResponseType = z.infer<
  typeof GetCardTemplatesResponseSchema
>;
export type DeleteCardTemplateResponseType = z.infer<
  typeof DeleteCardTemplateResponseSchema
>;
