import { z } from "zod";
import { UserCardSchema } from "./base";

export const GetUserCardsResponseSchema = z.object({
  userCards: z.array(UserCardSchema),
});

export type GetUserCardsResponseType = z.infer<
  typeof GetUserCardsResponseSchema
>;
