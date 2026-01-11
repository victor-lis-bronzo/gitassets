import { z } from "zod";
import { UserSchema } from "./base";

export const UpdateProfileSchema = UserSchema.pick({
  name: true,
  email: true,
}).extend({
  password: z.string()
    .min(6, "A senha deve ter no mínimo 6 caracteres")
    .optional()
    .or(z.literal('')),
});

export type UpdateProfileType = z.infer<typeof UpdateProfileSchema>;