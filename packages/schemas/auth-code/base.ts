import { z } from "zod";
import { authCodeId } from "./auth-code-id";
import { AuthCodeTypeSchema } from "./auth-code-type";
import { userId } from "../user";

export const AuthCodeSchema = z.object({
  id: authCodeId,
  code: z.string(),
  userId: userId,
  type: AuthCodeTypeSchema,
  expiresAt: z.date(),
  createdAt: z.date(),
});

export type AuthCodeType = z.infer<typeof AuthCodeSchema>;
