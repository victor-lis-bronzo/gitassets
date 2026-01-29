import { z } from "zod";
import { UserWithoutPasswordSchema } from "../user/without-password";

export const SignInSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export type SignInType = z.infer<typeof SignInSchema>;

export const SignInResponseSchema = z.object({
  token: z.string(),
  user: UserWithoutPasswordSchema,
})

export type SignInResponseType = z.infer<typeof SignInResponseSchema>;

export const SignInRequiresVerificationResponseSchema = z.object({
  requiresVerification: z.boolean(),
});

export type SignInRequiresVerificationResponseType = z.infer<
  typeof SignInRequiresVerificationResponseSchema
>;
