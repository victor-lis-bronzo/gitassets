import { z } from "zod";
import { AuthCodeTypeSchema } from "./auth-code-type";

export const VerifyAuthCodeSchema = z.object({
  email: z.string().email(),
  code: z.string(),
  type: AuthCodeTypeSchema,
});

export type VerifyAuthCodeType = z.infer<typeof VerifyAuthCodeSchema>;
