import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { GetCardTemplatesResponseSchema } from "@/schemas/card-template";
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
          price: z.coerce.number().optional(),
        }),
        response: {
          200: GetCardTemplatesResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { query, price } = request.query;

      console.log("Fetching card templates with filters:", { query, price });
      const cardTemplates = await CardTemplateService.findMany({
        query,
        price,
      });

      return reply.status(200).send({
        cardTemplates,
      });
    }
  );
}
