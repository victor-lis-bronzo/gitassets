import { z } from "zod";

export const DeleteCardTemplateResponseSchema = z.object({
  message: z.string(),
});

export type DeleteCardTemplateResponseType = z.infer<
  typeof DeleteCardTemplateResponseSchema
>;
