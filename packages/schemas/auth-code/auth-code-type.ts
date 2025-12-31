import { z } from "zod";

export const AuthCodeTypeSchema = z.enum([
  "PASSWORD_RECOVERY",
  "ACCOUNT_VALIDATION",
  "LOGIN",
]);

export type AuthCodeTypeType = z.infer<typeof AuthCodeTypeSchema>;
