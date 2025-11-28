import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  CardTemplateParamsSchema,
  UpdateCardTemplateSchema,
  GetCardTemplateResponseSchema,
} from "@/schemas/card-template";
import { CardTemplateService } from "@/services/card-template";
import { NotAuthorizedError } from "@/errors/not-authorized";

export async function updateCardTemplate(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().put(
    "/:id",
    {
      schema: {
        summary: "Update a card template",
        tags: ["Card Templates"],
        params: CardTemplateParamsSchema,
        body: UpdateCardTemplateSchema,
        response: {
          200: GetCardTemplateResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const { sub: userId } = request.user!;

      const cardTemplateFound = await CardTemplateService.findById(id);

      if (cardTemplateFound.userId !== userId) {
        throw new NotAuthorizedError(
          "You are not allowed to update this card template"
        );
      }

      const cardTemplate = await CardTemplateService.update(id, request.body);

      return reply.status(200).send({
        cardTemplate,
      });
    }
  );
}