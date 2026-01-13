import { z } from "zod";

export const SendLoginCodeSchema = z.object({
  email: z.string().email(),
});

export type SendLoginCodeSchema = z.infer<typeof SendLoginCodeSchema>;
