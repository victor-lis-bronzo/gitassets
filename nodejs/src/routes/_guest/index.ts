import { FastifyTypedInstance } from "@/@types/fastify";
import { getCardSvgGuest } from "./get-card-svg";
import { getCardTemplates } from "../card-templates/get-many";

export async function GuestRoutes(app: FastifyTypedInstance) {
  app.register(getCardSvgGuest);
  app.register(getCardTemplates, { prefix: '/card-templates' });
}
