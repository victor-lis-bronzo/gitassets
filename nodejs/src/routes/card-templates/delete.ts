import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  CardTemplateParamsSchema,
  DeleteCardTemplateResponseSchema,
} from "@/schemas/card-template";
import { CardTemplateService } from "@/services/card-template";

export async function deleteCardTemplate(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().delete(
    "/:id",
    {
      schema: {
        summary: "Delete a card template",
        tags: ["Card Templates"],
        params: CardTemplateParamsSchema,
        response: {
          200: DeleteCardTemplateResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      await CardTemplateService.delete(id);

      return reply.status(200).send({
        message: "Card template deleted successfully",
      });
    }
  );
}
