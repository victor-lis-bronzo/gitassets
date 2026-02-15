import { VerifyAuthCodeSchema } from "@gitcards/packages"
import { z } from "zod";

export const VerifyAccountSchema = VerifyAuthCodeSchema.pick({ code: true });
export type verifyAccountType = z.infer<typeof VerifyAccountSchema>
