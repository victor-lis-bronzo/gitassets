import { z } from "zod";
import { CardTemplateSchema } from "./base";

export const GetCardTemplatesResponseSchema = z.object({
  cardTemplates: z.array(
    CardTemplateSchema.extend({
      user: z.object({
        name: z.string().nullable(),
      }),
    })
  ),
});

export type GetCardTemplatesResponseType = z.infer<
  typeof GetCardTemplatesResponseSchema
>;
