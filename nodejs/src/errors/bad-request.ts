import { z } from "zod";

export class BadRequest extends Error {
  constructor(message: string) {
    super(message);
    this.name = "BadRequest";
  }
}

export const BadRequestSchema = z.object({
  message: z.string(),
});
