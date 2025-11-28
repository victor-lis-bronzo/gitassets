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

      const userCard = await UserCardService.findById(id);

      if (userCard.userId !== userId) {
        throw new NotAuthorizedError(
          "You are not allowed to delete this user card"
        );
      }
      await UserCardService.delete(id);

      return reply.status(200).send({
        message: "User card deleted successfully",
      });
    }
  );
}
