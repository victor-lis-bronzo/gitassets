import { z } from "zod";
import { CardTemplateSchema } from "./base";

export const CreateCardTemplateSchema = CardTemplateSchema.omit({
  id: true,
  createdAt: true,
  updatedAt: true,
  userId: true, // Omit userId from creation schema
}).extend({
    fields: z.string().transform((str, ctx) => {
        try {
            return JSON.parse(str);
        } catch (e) {
            ctx.addIssue({ code: "custom", message: "Invalid JSON format for fields." });
            return z.NEVER;
        }
    }).nullable().optional(),
});

export type CreateCardTemplateType = z.infer<typeof CreateCardTemplateSchema>;
