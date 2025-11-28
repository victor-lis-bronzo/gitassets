import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  UserCardParamsSchema,
  GetUserCardResponseSchema,
} from "@/schemas/user-card";
import { UserCardService } from "@/services/user-card";

export async function getUserCard(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().get(
    "/:id",
    {
      schema: {
        summary: "Get a user card by ID",
        tags: ["User Cards"],
        params: UserCardParamsSchema,
        response: {
          200: GetUserCardResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const userCard = await UserCardService.findById(id);

      return reply.status(200).send({
        userCard,
      });
    }
  );
}
