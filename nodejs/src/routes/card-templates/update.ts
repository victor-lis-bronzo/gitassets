import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  CardTemplateParamsSchema,
  UpdateCardTemplateSchema,
  GetCardTemplateResponseSchema,
  FieldDefinitionType, // Added import
} from "@schemas/card-template";
import { CardTemplateService } from "@/services/card-template";
import { UserCardService } from "@/services/user-card"; // Added import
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
      const { id: userId, role } = request.user!; // Destructure role

      const cardTemplateFound = await CardTemplateService.findById(id);

      if (cardTemplateFound.userId !== userId && role !== "ADMIN") { // Check role
        throw new NotAuthorizedError(
          "You are not allowed to update this card template"
        );
      }

      const cardTemplate = await CardTemplateService.update(id, request.body);

      // Sync updated template fields with existing user cards
      const templateFields = cardTemplate.fields as FieldDefinitionType[] | null;
      if (templateFields && Array.isArray(templateFields)) {
        const userCards = await UserCardService.findManyByTemplateId(id);

        const updatePromises = userCards.map(async (userCard) => {
          let needsUpdate = false;
          const newData = { ...(userCard.data as Record<string, any>) };

          for (const fieldDef of templateFields) {
            if (!(fieldDef.key in newData)) {
              newData[fieldDef.key] = fieldDef.defaultValue !== undefined ? fieldDef.defaultValue : null;
              needsUpdate = true;
            }
          }

          if (needsUpdate) {
            return UserCardService.update(userCard.id, userCard.userId, { data: newData });
          }
          return Promise.resolve(); // Resolve immediately if no update needed
        });

        await Promise.all(updatePromises);
      }

      return reply.status(200).send({
        cardTemplate,
      });
    }
  );
}