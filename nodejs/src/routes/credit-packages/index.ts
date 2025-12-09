import { FastifyTypedInstance } from "@/@types/fastify";
import { buyCreditPackage } from "./buy";
import { getCreditPackage } from "./get-one";
import { getCreditPackages } from "./get-many";

export async function CreditPackagesRoutes(app: FastifyTypedInstance) {
  app.register(buyCreditPackage);
  app.register(getCreditPackage);
  app.register(getCreditPackages);
}
