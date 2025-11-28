import { InvalidCredentials } from "@/errors/invalid-credentials";
import { AuthService } from "@/services/auth";

import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

export function signIn(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/sign-in",
    {
      schema: {
        summary: "Sign in an user",
        tags: ["Auth"],
        body: z.object({
          email: z.string().email(),
          password: z.string(),
        }),
        response: {
          200: z.object({
            token: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { email, password } = request.body;

      const user = await AuthService.signIn({
        email,
        password,
      });

      const token = AuthService.generateToken(user);

      reply.header("Authorization", `Bearer ${token}`).send({
        token,
      });
    }
  );
}
