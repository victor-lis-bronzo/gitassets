import { z } from "zod";

export const authCodeId = z.string().cuid();

export type AuthCodeIdType = z.infer<typeof authCodeId>;
