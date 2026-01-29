import { z } from "zod";
import { userId } from "../user";
import { cardTemplateId } from "../card-template";
import { userCardId } from "./user-card-id";

export const UserCardSchema = z.object({
  id: userCardId,
  userId: userId,
  templateId: cardTemplateId, // New field, replaces cardId
  data: z.record(z.string(), z.any()).or(z.string()), // New field for JSONB
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type UserCardType = z.infer<typeof UserCardSchema>;
