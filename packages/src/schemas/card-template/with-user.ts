import { z } from "zod";
import { CardTemplateSchema } from "./base";

export const CardTemplateWithUserSchema = CardTemplateSchema.extend({
  user: z.object({
    name: z.string().nullable(),
  }),
});

export type CardTemplateWithUserType = z.infer<
  typeof CardTemplateWithUserSchema
>;
