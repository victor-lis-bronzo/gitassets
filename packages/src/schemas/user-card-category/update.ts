import { z } from "zod";
import { CreateUserCardCategorySchema } from "./create";

export const UpdateUserCardCategorySchema =
  CreateUserCardCategorySchema.partial();
  
export type UpdateUserCardCategoryType = z.infer<
  typeof UpdateUserCardCategorySchema
>;
