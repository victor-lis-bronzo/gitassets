import { z } from "zod";
import { UserSchema } from "./base";

export const UserWithoutPasswordSchema = UserSchema.omit({ password: true });

export type UserWithoutPasswordType = z.infer<
  typeof UserWithoutPasswordSchema
>;
