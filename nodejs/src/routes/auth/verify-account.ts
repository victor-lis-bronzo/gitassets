import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  VerifyAccountResponseSchema,
  VerifyAccountSchema,
} from "@schemas/auth/verify-account";
import { AuthCodeService } from "@/services/auth-code";
import { AuthService, UserService } from "@/services";
import { SignInResponseSchema } from "@schemas/auth/sign-in";

export async function verifyAccount(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/verify-account",
    {
      schema: {
        summary: "Verify user account with code",
        tags: ["Auth"],
        body: VerifyAccountSchema,
        response: {
          200: SignInResponseSchema,
          400: VerifyAccountResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { email, code } = request.body;

      const { isValid, user } = await AuthCodeService.validateExistingCode({
        email,
        code,
        type: "ACCOUNT_VALIDATION",
      });

      if (!isValid || !user) {
        return reply.status(400).send({
          message: "Invalid verification code.",
        });
      }

      await UserService.verifyUser({ email });
      const token = AuthService.generateToken(user);

      const { password: _, ...userWithoutPassword } = user;

      reply.header("Authorization", `Bearer ${token}`).send({
        token,
        user: userWithoutPassword,
      });
    }
  );
}
