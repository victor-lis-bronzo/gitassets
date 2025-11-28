import { FastifyTypedInstance } from "@/@types/fastify";
import { authenticate } from "@/middlewares/authenticate";
import {
  ProfileResponseSchema,
} from "@/schemas/user";
import { ZodTypeProvider } from "fastify-type-provider-zod";

export async function getProfile(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().get(
    "/profile",
    {
      schema: {
        summary: "Get authenticated user profile",
        tags: ["Users"],
        response: {
          200: ProfileResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const user = request.user!;

      return reply.status(200).send({ user });
    }
  );
}
