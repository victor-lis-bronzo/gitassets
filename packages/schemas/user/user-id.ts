import { z } from "zod";

export const userId = z.string().cuid();

export type UserIdType = z.infer<typeof userId>;
