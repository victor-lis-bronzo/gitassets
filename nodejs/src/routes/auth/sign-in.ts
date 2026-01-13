import { InvalidCredentials } from "@/errors/invalid-credentials";
import { AuthService } from "@/services/auth";

import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import {
  SignInRequiresVerificationResponseSchema,
  SignInResponseSchema,
  SignInSchema,
} from "@schemas/auth/sign-in";
import { AuthCodeService } from "@/services/auth-code";
import { ResendService } from "@/services/resend";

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
          403: SignInRequiresVerificationResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { email, password } = request.body;

      let user = null;
      try {
        user = await AuthService.signIn({ email, password });
      } catch (error) {
        user = await AuthService.signInWithCode({
          email,
          code: password,
        });
      }

      if (!user) {
        throw new InvalidCredentials();
      }

      if (!user.isVerified) {
        const code = await AuthCodeService.create({
          userId: user.id,
          type: "ACCOUNT_VALIDATION",
        });

        const emailSent = await ResendService.sendVerificationEmail({
          to: user.email,
          name: user.name || user.email.split("@")[0],
          code: code.code,
        });

        return reply.status(403).send({
          requiresVerification: true,
        });
      }

      const token = AuthService.generateToken(user);

      const { password: _, ...userWithoutPassword } = user;

      reply.header("Authorization", `Bearer ${token}`).send({
        token,
        user: userWithoutPassword,
      });
    }
  );
}
