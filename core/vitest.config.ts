import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

const src = (path: string) =>
  fileURLToPath(new URL(`./src/${path}`, import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      "@config": src("config"),
      "@errors": src("errors"),
      "@lib": src("lib"),
      "@utils": src("utils"),
      "@": src(""),
    },
  },
  test: {
    include: ["test/**/*.test.ts"],
    // The database tests share one database.
    fileParallelism: false,
    // Placeholder values: no test calls Mercado Pago or Resend. The database is
    // always TEST_DATABASE_URL, so a DATABASE_URL in .env is never used.
    env: {
      NODE_ENV: "test",
      DATABASE_URL:
        process.env.TEST_DATABASE_URL ??
        "postgresql://unused:unused@127.0.0.1:1/unused",
      JWT_SECRET: "test-jwt-secret",
      MERCADO_PAGO_ACCESS_TOKEN: "test-access-token",
      MERCADO_PAGO_WEBHOOK_URL: "http://localhost/payments/webhook",
      MERCADO_PAGO_WEBHOOK_SECRET: "test-webhook-secret",
      NEXT_PUBLIC_BASE_URL: "https://site.example/",
      CORS_ORIGIN: "http://localhost:3000",
      RESEND_API_KEY: "re_test",
      RESEND_EMAIL_FROM: "Test <test@example.com>",
    },
  },
});
