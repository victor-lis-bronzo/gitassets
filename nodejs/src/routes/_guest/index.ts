import { FastifyTypedInstance } from "@/@types/fastify";
import { getCardSvgGuest } from "./user-cards/get-card-svg";
import { getCardTemplates } from "../card-templates/get-many";
import { getCreditPackages } from "./credits/get-many";
import { creditPackageWebhook } from "./credit-packages/webhook";

export async function GuestRoutes(app: FastifyTypedInstance) {
  app.register(getCardSvgGuest);
  app.register(getCardTemplates, { prefix: "/card-templates" });
  app.register(getCreditPackages, { prefix: "/credit-packages" });
  app.register(creditPackageWebhook, { prefix: "/payments" });
}
