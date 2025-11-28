import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { GetUserCardsResponseSchema } from "@/schemas/user-card";
import { UserCardService } from "@/services/user-card";

export async function getUserCards(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().get(
    "/",
    {
      schema: {
        summary: "Get all user cards",
        tags: ["User Cards"],
        response: {
          200: GetUserCardsResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id: userId } = request.user!;
      const userCards = await UserCardService.findMany(userId);

      return reply.status(200).send({
        userCards,
      });
    }
  );
}
