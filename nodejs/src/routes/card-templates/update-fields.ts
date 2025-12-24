import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  CardTemplateParamsSchema,
  UpdateCardTemplateFieldsSchema,
  GetCardTemplateResponseSchema,
  UpdateCardTemplateType,
} from "@schemas/card-template";
import { CardTemplateService } from "@/services/card-template";
import { UserCardService } from "@/services/user-card";
import { NotAuthorizedError } from "@/errors/not-authorized";

export async function updateCardTemplateFields(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().patch(
    "/:id/fields",
    {
      schema: {
        summary: "Update card template fields",
        tags: ["Card Templates"],
        params: CardTemplateParamsSchema,
        body: UpdateCardTemplateFieldsSchema,
        response: {
          200: GetCardTemplateResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const { id: userId, role } = request.user!;

      const cardTemplateFound = await CardTemplateService.findById(id);

      if (cardTemplateFound.userId !== userId && role !== "ADMIN") {
        throw new NotAuthorizedError(
          "You are not allowed to update this card template"
        );
      }

      const cardTemplate = await CardTemplateService.update(
        id,
        request.body as unknown as UpdateCardTemplateType
      );

      UserCardService.updateUserCardsDataByTemplateFields({
        templateId: { id: cardTemplate.id },
      });

      return reply.status(200).send({
        cardTemplate,
      });
    }
  );
}
