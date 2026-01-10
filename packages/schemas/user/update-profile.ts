import { z } from "zod";
import { UserSchema } from "./base";

export const UpdateProfileSchema = UserSchema.pick({
  name: true,
  email: true,
}).extend({
  password: z.string().min(6).optional(),
});

export type UpdateProfileType = z.infer<typeof UpdateProfileSchema>;
