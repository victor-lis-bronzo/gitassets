import { z } from "zod";
import { CreateCardTemplateSchema } from "./create";

export const UpdateCardTemplateSchema = CreateCardTemplateSchema.partial();

export type UpdateCardTemplateType = z.infer<typeof UpdateCardTemplateSchema>;
