import { FastifyTypedInstance } from "@/@types/fastify";
import { createCardTemplate } from "./create";
import { getCardTemplates } from "../_guest/card-templates/get-many";
import { getCardTemplate } from "./get-one";
import { updateCardTemplate } from "./update";
import { updateCardTemplateFields } from "./update-fields";
import { deleteCardTemplate } from "./delete";
import { acquireCardTemplate } from "./acquire";
import { verifyUserType } from "@/middlewares/verify-user-type";

export async function CardTemplatesRoutes(app: FastifyTypedInstance) {
  app.register(getCardTemplates, { prefix: "many" });
  app.register(getCardTemplate, { prefix: "id" });
  app.register(acquireCardTemplate);
  app.register((app) => {
    app.addHook("preHandler", verifyUserType(["ADMIN"]));
    app.register(createCardTemplate);
    app.register(updateCardTemplate);
    app.register(updateCardTemplateFields);
    app.register(deleteCardTemplate);
  });
}
