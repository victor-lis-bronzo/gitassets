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
          query: z.string().optional()
        }).optional(),
        response: {
          200: GetCardTemplatesResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const cardTemplates = await CardTemplateService.findMany();

      return reply.status(200).send({
        cardTemplates,
      });
    }
  );
}
