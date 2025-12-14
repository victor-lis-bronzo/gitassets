import { FastifyTypedInstance } from "@/@types/fastify";
import { createCardTemplate } from "./create";
import { getCardTemplates } from "./get-many";
import { getCardTemplate } from "./get-one";
import { updateCardTemplate } from "./update";
import { deleteCardTemplate } from "./delete";
import { acquireCardTemplate } from "./acquire";

export async function CardTemplatesRoutes(app: FastifyTypedInstance) {
  // app.register(createCardTemplate);
  app.register(getCardTemplates, { prefix: "many" });
  app.register(getCardTemplate, { prefix: "id" });
  app.register(updateCardTemplate);
  app.register(deleteCardTemplate);
  app.register(acquireCardTemplate);
}
