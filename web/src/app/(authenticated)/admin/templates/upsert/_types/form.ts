import { z } from "zod";
import { CardVisibilitySchema, CardTemplateSchema } from "@gitassets/packages";

export const UpsertTemplateSchema = z.object({
  id: CardTemplateSchema.shape.id.optional().nullable(),
  name: CardTemplateSchema.shape.name.min(1, "O nome é obrigatório."),
  description: CardTemplateSchema.shape.description.optional().nullable(),
  visibility: CardVisibilitySchema,
  svgContent: CardTemplateSchema.shape.svgContent.min(1, "O conteúdo SVG é obrigatório."),
  creditCost: CardTemplateSchema.shape.creditCost.min(0, "O custo em créditos deve ser um número positivo."),
  // categoryId: CardTemplateSchema.shape.categoryId.optional().nullable(),
  categoryId: z.string().optional().nullable(),
  fieldsJson: CardTemplateSchema.shape.fields,
});

export type UpsertTemplateType = z.infer<typeof UpsertTemplateSchema>;