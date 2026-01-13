import { FastifyTypedInstance } from "@/@types/fastify";
import { getCardSvgGuest } from "./user-cards/get-card-svg";
import { getCardTemplates } from "./card-templates/get-many";
import { getCreditPackages } from "./credit-packages/get-many";
import { creditPackageWebhook } from "./payments/webhook";
import { optionalAuthenticate } from "@/middlewares/optional-authenticate";
import { sendLoginCode } from "./auth/send-login-code";

export async function GuestRoutes(app: FastifyTypedInstance) {
  app.addHook("onRequest", optionalAuthenticate);
  app.register(getCardSvgGuest);
  app.register(getCreditPackages, { prefix: "/credit-packages" });
  app.register(getCardTemplates, { prefix: "/card-templates" });
  app.register(creditPackageWebhook, { prefix: "/payments" });
  app.register(sendLoginCode, { prefix: "/auth" });
}
