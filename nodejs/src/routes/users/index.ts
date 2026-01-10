import { FastifyTypedInstance } from "@/@types/fastify";
import { getProfile } from "./get-profile";
import { updateProfile } from "./update-profile";

export async function UsersRoutes(app: FastifyTypedInstance) {
  app.register(getProfile);
  app.register(updateProfile);
}
