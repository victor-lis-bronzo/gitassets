import { z } from "zod";
import { UserSchema } from "./base";

export const UpdateProfileSchema = z.object({
  name: UserSchema.shape.name,
  email: UserSchema.shape.email,
  password: UserSchema.shape.password.optional().or(z.literal("")),
});

export type UpdateProfileType = z.infer<typeof UpdateProfileSchema>;
