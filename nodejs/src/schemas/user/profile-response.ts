import { z } from "zod";
import { UserWithoutPasswordSchema } from "./without-password";

export const ProfileResponseSchema = z.object({
  user: UserWithoutPasswordSchema,
});

export type ProfileResponseType = z.infer<typeof ProfileResponseSchema>;
