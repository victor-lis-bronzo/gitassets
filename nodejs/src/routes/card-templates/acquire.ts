import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { CardTemplateService } from "@/services/card-template";
import {
  CardTemplateParamsSchema,
  GetCardTemplateResponseSchema,
} from "@/schemas/card-template";
import { GetUserCardResponseSchema } from "@/schemas/user-card";

export async function acquireCardTemplate(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/:id/acquire",
    {
      schema: {
        summary: "Acquire a new card template using credits",
        tags: ["Card Templates"],
        params: CardTemplateParamsSchema,
        response: {
          200: GetUserCardResponseSchema,
        },
        security: [{ bearerAuth: [] }],
      },
      preHandler: [app.authenticate],
    },
    async (request, reply) => {
      const { id } = request.params;
      const userId = request.user!.id;

      const userCard = await CardTemplateService.acquireWithCredits(id, userId);

      return reply.status(200).send({
        userCard,
      });
    }
  );
}
