import { z } from "zod";

export const CardVisibilitySchema = z.enum(["PRIVATE", "PUBLIC"]);

export type CardVisibilityType = z.infer<typeof CardVisibilitySchema>;
