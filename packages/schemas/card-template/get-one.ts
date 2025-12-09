import { z } from "zod";
import { CardTemplateSchema } from "./base";

export const GetCardTemplateResponseSchema = z.object({
  cardTemplate: CardTemplateSchema,
});

export type GetCardTemplateResponseType = z.infer<
  typeof GetCardTemplateResponseSchema
>;
