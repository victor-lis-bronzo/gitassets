import { z } from "zod";
import { CreateUserCardSchema } from "./create";

export const UpdateUserCardSchema = CreateUserCardSchema.partial();

export type UpdateUserCardType = z.infer<typeof UpdateUserCardSchema>;
