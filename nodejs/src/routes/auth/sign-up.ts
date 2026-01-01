import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { SignUpResponseSchema, SignUpSchema } from "@schemas/auth/sign-up";
import { UserService } from "@/services/user";
import { ResendService } from "@/services/resend";
import { AuthCodeService } from "@/services/auth-code";

export async function signUp(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/sign-up",
    {
      schema: {
        summary: "Create a new user",
        tags: ["Auth"],
        body: SignUpSchema,
        response: {
          201: SignUpResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { name, email, password } = request.body;

      const user = await UserService.create({
        name,
        email,
        password,
      });

      const authCode = await AuthCodeService.create(user.id, "ACCOUNT_VALIDATION");

      await ResendService.sendVerificationEmail({
        to: email,
        name: name || "User",
        code: authCode.code,
      });

      return reply.status(201).send({
        user,
      });
    }
  );
}
