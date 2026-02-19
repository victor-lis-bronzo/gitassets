import { FastifyTypedInstance } from "@/@types/fastify";
import { creditPackageWebhook } from "./payments/webhook";
import { optionalAuthenticate } from "@/middlewares/optional-authenticate";
import { sendLoginCode } from "./auth/send-login-code";

export async function GuestRoutes(app: FastifyTypedInstance) {
  app.addHook("onRequest", optionalAuthenticate);
  app.register(creditPackageWebhook, { prefix: "/payments" });
  app.register(sendLoginCode, { prefix: "/auth" });
}
