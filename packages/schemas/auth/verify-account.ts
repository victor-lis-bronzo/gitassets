import { z } from "zod";

export const VerifyAccountSchema = z.object({
  email: z.string().email(),
  code: z.string().length(6),
});

export type VerifyAccountType = z.infer<typeof VerifyAccountSchema>;

export const VerifyAccountResponseSchema = z.object({
  message: z.string(),
});

export type VerifyAccountResponseType = z.infer<typeof VerifyAccountResponseSchema>;
