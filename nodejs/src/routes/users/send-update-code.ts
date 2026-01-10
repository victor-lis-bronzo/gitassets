import { FastifyTypedInstance } from "@/@types/fastify";
import { authenticate } from "@/middlewares/authenticate";
import { AuthCodeService } from "@/services/auth-code";
import { ResendService } from "@/services/resend";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

export async function sendUpdateCode(app: FastifyTypedInstance) {
  app
    .withTypeProvider<ZodTypeProvider>()
    .register(authenticate)
    .post(
      "/send-update-code",
      {
        schema: {
          summary: "Send authentication code for profile update",
          tags: ["Users"],
          response: {
            200: z.object({
              message: z.string(),
            }),
          },
        },
      },
      async (request, reply) => {
        const user = request.user!;

        const { code } = await AuthCodeService.create(user.id, "PROFILE_UPDATE");

        await ResendService.sendProfileUpdateEmail({
          to: user.email,
          name: user.name,
          code,
        });

        return reply.status(200).send({
          message: "Verification code sent to your email.",
        });
      }
    );
}
