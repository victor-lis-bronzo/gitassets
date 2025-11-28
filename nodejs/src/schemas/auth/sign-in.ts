import { z } from "zod";

export const SignInSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export type SignInType = z.infer<typeof SignInSchema>;

export const SignInResponseSchema = z.object({
  token: z.string(),
});

export type SignInResponseType = z.infer<typeof SignInResponseSchema>;
