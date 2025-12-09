import { z } from "zod";
import { UserCardSchema } from "./base";

export const GetUserCardResponseSchema = z.object({
  userCard: UserCardSchema,
});

export type GetUserCardResponseType = z.infer<typeof GetUserCardResponseSchema>;
