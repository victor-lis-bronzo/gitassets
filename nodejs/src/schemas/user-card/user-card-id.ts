import { z } from "zod";

export const userCardId = z.string().cuid();

export type UserCardIdType = z.infer<typeof userCardId>;
