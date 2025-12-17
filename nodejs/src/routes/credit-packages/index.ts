import { FastifyTypedInstance } from "@/@types/fastify";
import { buyCreditPackage } from "./buy";
import { getCreditPackage } from "./get-one";
import { creditPackageWebhook } from "./webhook";
// import { getCreditPackages } from "../_guest/credits/get-many";

export async function CreditPackagesRoutes(app: FastifyTypedInstance) {
  app.register(buyCreditPackage);
  app.register(getCreditPackage);
  app.register(creditPackageWebhook);
}
