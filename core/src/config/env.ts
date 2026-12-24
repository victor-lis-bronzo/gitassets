import { resolve } from "node:path";
import { z } from "zod";
import dotenv from "dotenv";

dotenv.config({ path: resolve(process.cwd(), "../../../.env") });

export const envSchema = z.object({
  DATABASE_URL: z.string().min(1, { message: "DATABASE_URL is required" }),
  JWT_SECRET: z.string().min(1, { message: "JWT_SECRET is required" }),
  NODEJS_PORT: z.coerce.number().default(3435),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  MERCADO_PAGO_ACCESS_TOKEN: z
    .string()
    .min(1, "Mercado Pago access token is required"),
  MERCADO_PAGO_WEBHOOK_URL: z
    .string()
    .min(1, "Mercado Pago webhook URL is required"),
  MERCADO_PAGO_WEBHOOK_SECRET: z
    .string()
    .min(1, "Mercado Pago webhook secret is required"),
  // Public address of the site, used in the links of the emails.
  NEXT_PUBLIC_BASE_URL: z.url().default("http://localhost:3000"),
  CORS_ORIGIN: z.string().min(1, { message: "CORS_ORIGIN is required" }),
  RESEND_API_KEY: z.string().min(1, { message: "RESEND_API_KEY is required" }),
  RESEND_EMAIL_FROM: z
    .string()
    .min(1, { message: "RESEND_EMAIL_FROM is required" }),
});

export const env = envSchema.parse(process.env);