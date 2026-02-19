import { z } from "zod";
import { UserCardSchema } from "./base";

export const CreateUserCardSchema = UserCardSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  userId: true,
  template: true,
});

export type CreateUserCardType = z.infer<typeof CreateUserCardSchema>;
