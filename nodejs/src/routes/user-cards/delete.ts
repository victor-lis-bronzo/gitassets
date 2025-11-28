import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  UserCardParamsSchema,
  DeleteUserCardResponseSchema,
} from "@/schemas/user-card";
import { UserCardService } from "@/services/user-card";
import { NotAuthorizedError } from "@/errors/not-authorized";

export async function deleteUserCard(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().delete(
    "/:id",
    {
      schema: {
        summary: "Delete a user card",
        tags: ["User Cards"],
        params: UserCardParamsSchema,
        response: {
          200: DeleteUserCardResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const { id: userId } = request.user!;

      await UserCardService.delete(id, userId);

      return reply.status(200).send({
        message: "User card deleted successfully",
      });
    }
  );
}
