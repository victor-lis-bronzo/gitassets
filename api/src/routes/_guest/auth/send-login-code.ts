import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { SendLoginCodeSchema } from "@gitassets/packages";
import { BadRequest, BadRequestSchema } from "@/errors/bad-request";
import { AuthCodeService, ResendService, UserService } from "@gitassets/core";

export async function sendLoginCode(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/send-login-code",
    {
      schema: {
        summary: "Send login code to user",
        tags: ["Auth"],
        body: SendLoginCodeSchema,
        response: {
          204: z.null().describe("Login code sent"),
          400: BadRequestSchema,
        },
      },
    },
    async (request, reply) => {
      const { email } = request.body;

      const user = await UserService.getUserByEmail(email);

      if (!user) {
        throw new BadRequest("User with this email does not exist.");
      }

      const authCode = await AuthCodeService.create({
        userId: user,
        type: "LOGIN",
      });

      await ResendService.sendLoginCode({
        to: email,
        name: "Our User",
        code: authCode.code,
      });

      return reply.status(204).send();
    }
  );
}
