import { z } from "zod";
import { cardTemplateId } from "./card-template-id";

export const CardTemplateParamsSchema = z.object({
  id: cardTemplateId,
});

export type CardTemplateParamsType = z.infer<typeof CardTemplateParamsSchema>;
