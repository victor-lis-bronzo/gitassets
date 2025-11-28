import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  CreateCardTemplateSchema,
  GetCardTemplateResponseSchema,
} from "@/schemas/card-template";
import { CardTemplateService } from "@/services/card-template";
import { UserCardService } from "@/services/user-card";

export async function createCardTemplate(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/",
    {
      schema: {
        summary: "Create a new card template",
        tags: ["Card Templates"],
        body: CreateCardTemplateSchema,
        response: {
          201: GetCardTemplateResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const cardTemplate = await CardTemplateService.create({
        ...request.body,
        userId: request.user!.id,
      });

      await UserCardService.create(
        request.user!.id,
        {
          templateId: cardTemplate.id,
          data: {},
        }
      );

      return reply.status(201).send({
        cardTemplate,
      });
    }
  );
}
