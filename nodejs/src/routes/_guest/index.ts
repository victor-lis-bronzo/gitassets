import { FastifyTypedInstance } from "@/@types/fastify";
import { getDeliveryByCode } from "./delivery/get-by-code";
import { updateDeliveryState } from "./delivery/update-state";

export async function GuestRoutes(app: FastifyTypedInstance) {
  // app.register(getDeliveryByCode, { prefix: "/deliveries" });
  // app.register(updateDeliveryState, { prefix: "/deliveries"})
}
