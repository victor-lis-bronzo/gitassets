import { FastifyTypedInstance } from "@/@types/fastify";
import { getProfile } from "./get-profile";

export async function UsersRoutes(app: FastifyTypedInstance) {
  app.register(getProfile);
}
