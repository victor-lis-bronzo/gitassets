import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  UserCardParamsSchema,
  UpdateUserCardSchema,
  GetUserCardResponseSchema,
} from "@schemas/user-card";
import { UserCardService } from "@/services/user-card";
import { NotAuthorizedError } from "@/errors/not-authorized";

export async function updateUserCard(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().put(
    "/:id",
    {
      schema: {
        summary: "Update a user card",
        tags: ["User Cards"],
        params: UserCardParamsSchema,
        body: UpdateUserCardSchema,
        response: {
          200: GetUserCardResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const { id: userId } = request.user!;

      console.log({ id, userId, body: request.body });

      const userCard = await UserCardService.update(id, userId, request.body);

      return reply.status(200).send({ userCard });
    }
  );
}
