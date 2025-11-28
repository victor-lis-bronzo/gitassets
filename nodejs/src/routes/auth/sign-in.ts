import { InvalidCredentials } from "@/errors/invalid-credentials";
// import { SignInSchema } from "@packages/schemas/auth/sign-in";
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
        // body: SignInSchema,
        response: {
          200: z.object({
            token: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const { credential, password } = request.body as any;

      // const token = await AuthService.loginInStarCondomine({
      //   username: credential,
      //   password,
      // });

      // if (!token) {
      //   throw new InvalidCredentials();
      // }

      // console.log("🔑 Token gerado:", token);

      const token = "token"

      reply.header("Authorization", `Bearer ${token}`).send({
        token,
      });
    }
  );
}
