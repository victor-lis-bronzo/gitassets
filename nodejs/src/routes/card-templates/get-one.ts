import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  CardTemplateParamsSchema,
  GetCardTemplateResponseSchema,
} from "@/schemas/card-template";
import { CardTemplateService } from "@/services/card-template";

export async function getCardTemplate(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().get(
    "/:id",
    {
      schema: {
        summary: "Get a card template by ID",
        tags: ["Card Templates"],
        params: CardTemplateParamsSchema,
        response: {
          200: GetCardTemplateResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const cardTemplate = await CardTemplateService.findById(id);

      return reply.status(200).send({
        cardTemplate,
      });
    }
  );
}
