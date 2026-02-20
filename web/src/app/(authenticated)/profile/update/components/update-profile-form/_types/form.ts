import z from "zod";
import { UpdateProfileSchema, AuthCodeSchema } from "@gitassets/packages";

export const UpdateProfileFormSchema = z.object({
  name: UpdateProfileSchema.shape.name.optional(),
  email: UpdateProfileSchema.shape.email.optional(),
  password: UpdateProfileSchema.shape.password.optional(),
  code: AuthCodeSchema.shape.code,
});

export type UpdateProfileFormType = z.infer<typeof UpdateProfileFormSchema>;
