import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  updateCardTemplateFieldsParamsSchema,
  updateCardTemplateFieldsBodySchema,
  GetCardTemplateResponseSchema,
  UpdateCardTemplateType,
} from "@schemas/card-template";
import { CardTemplateService } from "@/services/card-template";
import { UserCardService } from "@/services/user-card";
import { NotAuthorizedError } from "@/errors/not-authorized";

export async function updateCardTemplateFields(app: FastifyTypedInstance) {
  app.addContentTypeParser(
    "application/json",
    { parseAs: "string" },
    (req, body, done) => {
      done(null, body);
    }
  );

  app.withTypeProvider<ZodTypeProvider>().patch(
    "/:id/fields",
    {
      schema: {
        summary: "Update card template fields",
        tags: ["Card Templates"],
        params: updateCardTemplateFieldsParamsSchema,
        body: updateCardTemplateFieldsBodySchema,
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

      const rawFields = request.body as unknown as string;

      const cardTemplate = await CardTemplateService.updateFields(id, rawFields);

      UserCardService.updateUserCardsDataByTemplateFields({
        templateId: { id: cardTemplate.id },
      });

      return reply.status(200).send({
        cardTemplate,
      });
    }
  );
}
