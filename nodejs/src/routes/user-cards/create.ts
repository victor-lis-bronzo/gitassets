import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  CreateUserCardSchema,
  CreateUserCardType,
  GetUserCardResponseSchema,
} from "@/schemas/user-card";
import { UserCardService } from "@/services/user-card";

export async function createUserCard(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/",
    {
      schema: {
        summary: "Create a new user card",
        tags: ["User Cards"],
        body: CreateUserCardSchema,
        response: {
          201: GetUserCardResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const userCard = await UserCardService.create(
        request.user!.id,
        request.body
      );

      return reply.status(201).send({
        userCard,
      });
    }
  );
}
