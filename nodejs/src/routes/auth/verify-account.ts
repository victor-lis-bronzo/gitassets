import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  VerifyAccountResponseSchema,
  VerifyAccountSchema,
} from "@schemas/auth/verify-account";
import { AuthCodeService } from "@/services/auth-code";
import { UserService } from "@/services/user";
import { ResendService } from "@/services/resend";
import { prisma } from "@/lib/prisma";
import { NotFoundError } from "@/errors/not-found";

export async function verifyAccount(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/verify-account",
    {
      schema: {
        summary: "Verify user account with code",
        tags: ["Auth"],
        body: VerifyAccountSchema,
        response: {
          200: VerifyAccountResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { email, code } = request.body;

      // Validate the code
      const { isValid } = await AuthCodeService.compareCodes({
        email,
        code,
        type: "ACCOUNT_VALIDATION",
      });

      if (!isValid) {
        return reply.status(400).send({
            message: "Invalid or expired verification code.",
        });
      }

      // Find user to get ID and Name
      const user = await prisma.user.findUnique({
        where: { email },
      });

      if (!user) {
        throw new NotFoundError("User not found");
      }

      // Verify user
      await UserService.verifyUser(user.id);

      // Send welcome email
      await ResendService.sendWelcomeEmail({
        to: email,
        name: user.name || "User",
      });

      return reply.status(200).send({
        message: "Account verified successfully.",
      });
    }
  );
}
