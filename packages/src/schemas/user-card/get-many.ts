import { z } from "zod";
import { UserCardSchema } from "./base";
import { CardTemplateSchema } from "../card-template/base";
import { CardTemplateCategorySchema } from "../card-template-category";

export const GetUserCardsResponseSchema = z.object({
  userCards: z.array(
    UserCardSchema.extend({
      template: CardTemplateSchema.extend({
        category: CardTemplateCategorySchema.nullable(),
      }),
    })
  ),
});

export type GetUserCardsResponseType = z.infer<
  typeof GetUserCardsResponseSchema
>;
