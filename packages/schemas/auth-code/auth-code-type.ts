import { z } from "zod";

export const AuthCodeTypeSchema = z.enum([
  "ACCOUNT_VALIDATION",
  "LOGIN",
  "PROFILE_UPDATE",
]);

export type AuthCodeTypeType = z.infer<typeof AuthCodeTypeSchema>;
