import { FastifyTypedInstance } from "@/@types/fastify";
import { authenticate } from "@/middlewares/authenticate";
import { AuthCodeService } from "@/services/auth-code";
import { UserService } from "@/services/user";
import { UpdateProfileSchema, ProfileResponseSchema } from "@schemas/user";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

export async function updateProfile(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().patch(
    "/profile",
    {
      schema: {
        summary: "Update authenticated user profile",
        tags: ["Users"],
        body: UpdateProfileSchema.extend({
          code: z.string(),
        }),
        response: {
          200: ProfileResponseSchema,
          400: z.object({
            message: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const user = request.user!;
      const { code, ...data } = request.body;

      const { isValid } = await AuthCodeService.validateExistingCode({
        code,
        email: user.email,
        type: "PROFILE_UPDATE",
      });

      if (!isValid) {
        return reply.status(400).send({
          message: "Invalid or expired code.",
        });
      }

      const updatedUser = await UserService.update({ id: user.id, data });

      return reply.status(200).send({ user: updatedUser });
    }
  );
}
