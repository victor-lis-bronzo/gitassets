import { FastifyTypedInstance } from "@/@types/fastify";
import { creditPackageWebhook } from "./payments/webhook";
import { optionalAuthenticate } from "@/middlewares/optional-authenticate";

export async function GuestRoutes(app: FastifyTypedInstance) {
  app.addHook("onRequest", optionalAuthenticate);
  app.register(creditPackageWebhook, { prefix: "/payments" });
}
