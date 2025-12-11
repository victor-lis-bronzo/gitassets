import { z } from "zod";
import { UserCardSchema } from "./base";

export const GetUserCardsResponseSchema = z.object({
  userCards: z.array(
    UserCardSchema.extend({
      template: z.object({
        svgContent: z.string(),
        name: z.string(),
        fields: z.any(),
      }),
    })
  ),
});

export type GetUserCardsResponseType = z.infer<
  typeof GetUserCardsResponseSchema
>;
