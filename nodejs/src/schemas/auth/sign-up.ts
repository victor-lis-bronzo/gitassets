import { z } from "zod";
import { UserSchema } from "../user";

export const SignUpSchema = z.object({
    name: z.string().optional(),
    email: z.string().email(),
    password: z.string().min(6),
});

export type SignUpType = z.infer<typeof SignUpSchema>;

export const SignUpResponseSchema = z.object({
    user: UserSchema.pick({
        id: true,
        name: true,
        email: true,
    }),
});

export type SignUpResponseType = z.infer<typeof SignUpResponseSchema>;
