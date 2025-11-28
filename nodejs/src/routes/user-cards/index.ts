import { FastifyTypedInstance } from "@/@types/fastify";
import { createUserCard } from "./create";
import { getUserCards } from "./get-many";
import { getUserCard } from "./get-one";
import { updateUserCard } from "./update";
import { deleteUserCard } from "./delete";

export async function UserCardRoutes(app: FastifyTypedInstance) {
  app.register(createUserCard);
  app.register(getUserCards);
  app.register(getUserCard);
  app.register(updateUserCard);
  app.register(deleteUserCard);
}
