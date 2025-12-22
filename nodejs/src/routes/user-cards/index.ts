import { FastifyTypedInstance } from "@/@types/fastify";
import { createUserCard } from "./create";
import { getUserCards } from "./get-many";
import { getUserCard } from "./get-one";
import { updateUserCard } from "./update";
import { deleteUserCard } from "./delete";
import { verifyUserType } from "@/middlewares/verify-user-type";

export async function UserCardRoutes(app: FastifyTypedInstance) {
  app.register(getUserCard);
  app.register(createUserCard);
  app.register(updateUserCard);
  app.register((app) => {
    app.addHook("preHandler", verifyUserType(["ADMIN"]));
    app.register(getUserCards);
    app.register(deleteUserCard);
  });
}
