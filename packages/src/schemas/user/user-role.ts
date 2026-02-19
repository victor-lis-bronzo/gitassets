import z from "zod";

export const userRole = z.enum(["ADMIN", "USER"]);

export type UserRoleType = z.infer<typeof userRole>;