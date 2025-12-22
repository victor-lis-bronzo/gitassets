import { verifyUserType } from "@/middlewares/verify-user-type";
import { FastifyTypedInstance } from "@/@types/fastify";
import { getManyPayments } from "./get-many";

export async function PaymentsRoutes(app: FastifyTypedInstance) {
  app.register((app) => {
    app.addHook("preHandler", verifyUserType(["ADMIN"]));
    app.register(getManyPayments);
  });
}
