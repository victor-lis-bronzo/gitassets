import { z } from "zod";
import { userCardId } from "./user-card-id";

export const UserCardParamsSchema = z.object({
  id: userCardId,
});

export type UserCardParamsType = z.infer<typeof UserCardParamsSchema>;
