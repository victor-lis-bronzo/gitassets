import { z } from "zod";

export const cardTemplateId = z.string().cuid();

export type CardTemplateIdType = z.infer<typeof cardTemplateId>;
