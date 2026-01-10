import { FastifyTypedInstance } from "@/@types/fastify";
import { getProfile } from "./get-profile";
import { updateProfile } from "./update-profile";
import { sendUpdateCode } from "./send-update-code";

export async function UsersRoutes(app: FastifyTypedInstance) {
  app.register(getProfile);
  app.register(updateProfile);
  app.register(sendUpdateCode);
}
