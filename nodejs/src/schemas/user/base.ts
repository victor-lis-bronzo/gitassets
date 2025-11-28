import { z } from "zod";
import { userId } from "./user-id";

export const UserSchema = z.object({
  id: userId,
  email: z.string().email(),
  name: z.string().nullable(),
  password: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type UserType = z.infer<typeof UserSchema>;
