import { FastifyTypedInstance } from "@/@types/fastify";
import { getCardSvgGuest } from "./get-card-svg";

export async function GuestRoutes(app: FastifyTypedInstance) {
  app.register(getCardSvgGuest);
}
