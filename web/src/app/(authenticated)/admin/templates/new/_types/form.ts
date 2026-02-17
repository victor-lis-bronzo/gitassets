import { z } from "zod";
import { CardVisibilitySchema } from "@gitcards/packages";

export const NewTemplateSchema = z.object({
  name: z.string().min(1, "O nome é obrigatório."),
  description: z.string().nullable().optional(),
  visibility: CardVisibilitySchema,
  svgContent: z.string().min(1, "O conteúdo SVG é obrigatório."),
  creditCost: z.number().min(0, "O custo em créditos não pode ser negativo."),
  categoryId: z.string().cuid().optional().nullable(),
  // For 'fields', it's complex. For now, let's assume it's a JSON string input.
  // We'll parse it in the action.
  fieldsJson: z.string().optional().nullable(),
});

export type NewTemplateType = z.infer<typeof NewTemplateSchema>;
