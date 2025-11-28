import { z } from "zod";
import { userId } from "../user";
import { cardTemplateId } from "../card-template";

export const userCardId = z.string().cuid();

export type UserCardIdType = z.infer<typeof userCardId>;

export const UserCardSchema = z.object({
  id: userCardId,
  userId: userId, // Assuming userId is a cuid
  cardId: cardTemplateId, // Assuming cardId is a cuid (referring to CardTemplate id)
  createdAt: z.date(),
  updatedAt: z.date(),
});

export const CreateUserCardSchema = UserCardSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const UpdateUserCardSchema = CreateUserCardSchema.partial();

export type UserCardType = z.infer<typeof UserCardSchema>;
export type CreateUserCardType = z.infer<typeof CreateUserCardSchema>;
export type UpdateUserCardType = z.infer<typeof UpdateUserCardSchema>;
