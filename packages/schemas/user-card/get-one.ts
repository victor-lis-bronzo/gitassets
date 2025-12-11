import { z } from "zod";
import { UserCardSchema } from "./base";
import { CardTemplateSchema } from "../card-template";

export const GetUserCardResponseSchema = z.object({
  userCard: UserCardSchema.extend({
    template: CardTemplateSchema,
  }),
});

export type GetUserCardResponseType = z.infer<typeof GetUserCardResponseSchema>;
