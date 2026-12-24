import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  test: {
    include: ["test/**/*.test.ts"],
    // Placeholder values: nothing here connects to a database or an external API.
    env: {
      NODE_ENV: "test",
      DATABASE_URL: "postgresql://unused:unused@127.0.0.1:1/unused",
      JWT_SECRET: "test-jwt-secret",
      MERCADO_PAGO_ACCESS_TOKEN: "test-access-token",
      MERCADO_PAGO_WEBHOOK_URL: "http://localhost/payments/webhook",
      MERCADO_PAGO_WEBHOOK_SECRET: "test-webhook-secret",
      CORS_ORIGIN: "http://localhost:3000",
      RESEND_API_KEY: "re_test",
      RESEND_EMAIL_FROM: "Test <test@example.com>",
    },
  },
});
