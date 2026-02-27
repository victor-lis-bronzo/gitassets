import { z } from "zod";
import { UserSchema } from "../user";

export const UserCardCategorySchema = z.object({
  id: z.string().cuid(),
  name: z.string().min(1).max(255),
  userId: UserSchema.shape.id,
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type UserCardCategoryType = z.infer<typeof UserCardCategorySchema>;
