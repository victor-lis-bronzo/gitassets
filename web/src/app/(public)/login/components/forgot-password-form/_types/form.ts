import z from "zod";
import { UserSchema } from "@gitassets/packages";

export const ForgotPasswordSchema = z.object({
  email: UserSchema.shape.email,
});

export type ForgotPasswordType = z.infer<typeof ForgotPasswordSchema>;