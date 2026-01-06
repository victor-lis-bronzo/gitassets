import { z } from "zod";
import { userId } from "./user-id";
import { userRole } from "./user-role";

export const UserSchema = z.object({
  id: userId,
  email: z.string().email(),
  name: z.string().nullable(),
  password: z.string(),
  credits: z.number().int(),
  createdAt: z.date(),
  updatedAt: z.date(),
  role: userRole,
  isVerified: z.boolean(),
});

export type UserType = z.infer<typeof UserSchema>;
