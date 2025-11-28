import { z } from "zod";

export const UserSchema = z.object({
  id: z.string().cuid(),
  email: z.string().email(),
  name: z.string().nullable(),
  password: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type UserType = z.infer<typeof UserSchema>;

export const UserWithoutPasswordSchema = UserSchema.omit({ password: true });

export type UserWithoutPasswordType = z.infer<typeof UserWithoutPasswordSchema>;