import { z } from "zod";

export const userId = z.string().cuid();

export type UserIdType = z.infer<typeof userId>;

export const UserSchema = z.object({
  id: userId,
  email: z.string().email(),
  name: z.string().nullable(),
  password: z.string(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type UserType = z.infer<typeof UserSchema>;

export const UserWithoutPasswordSchema = UserSchema.omit({ password: true });

export type UserWithoutPasswordType = z.infer<
  typeof UserWithoutPasswordSchema
>;

export const ProfileResponseSchema = z.object({
  user: UserWithoutPasswordSchema,
});

export type ProfileResponseType = z.infer<typeof ProfileResponseSchema>;