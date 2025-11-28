import { z } from "zod";

export const DeleteUserCardResponseSchema = z.object({
  message: z.string(),
});

export type DeleteUserCardResponseType = z.infer<
  typeof DeleteUserCardResponseSchema
>;
