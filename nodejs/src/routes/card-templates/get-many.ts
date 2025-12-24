import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { GetCardTemplatesResponseSchema } from "@schemas/card-template";
import { CardTemplateService } from "@/services/card-template";
import z from "zod";

export async function getCardTemplates(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().get(
    "/",
    {
      schema: {
        summary: "Get all card templates",
        tags: ["Card Templates"],
        querystring: z.object({
          query: z.string().optional(),
          creditCost: z.coerce.number().optional(),
        }),
        response: {
          200: GetCardTemplatesResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { role } = request.user || { role: "USER" };
      const { query, creditCost } = request.query;

      const cardTemplates = await CardTemplateService.findMany({
        query,
        creditCost,
      });

      if (role !== "ADMIN") {
        const visibleTemplates = cardTemplates.filter(
          (tpl) => tpl.visibility === "PUBLIC"
        );
        return reply.status(200).send({
          cardTemplates: visibleTemplates,
        });
      }

      return reply.status(200).send({
        cardTemplates,
      });
    }
  );
}
