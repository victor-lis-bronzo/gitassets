import { InvalidCredentials } from "@/errors/invalid-credentials";
import { AuthService } from "@/services/auth";

import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { SignInResponseSchema, SignInSchema } from "../../schemas/auth/sign-in";

export function signIn(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/sign-in",
    {
      schema: {
        summary: "Sign in an user",
        tags: ["Auth"],
        body: SignInSchema,
        response: {
          200: SignInResponseSchema,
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

      const { password: _, ...userWithoutPassword } = user;

      reply.header("Authorization", `Bearer ${token}`).send({
        token,
        user: userWithoutPassword,
      });
    }
  );
}
