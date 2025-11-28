import { z } from "zod";
import { CardTemplateSchema } from "./base";

export const GetCardTemplatesResponseSchema = z.object({
  cardTemplates: z.array(CardTemplateSchema),
});

export type GetCardTemplatesResponseType = z.infer<
  typeof GetCardTemplatesResponseSchema
>;
