
import { FastifyTypedInstance } from "@/@types/fastify";
import { PaymentService } from "@/services";
import { GetPaymentsResponseSchema } from "@schemas/payment/get-many";
import { ZodTypeProvider } from "fastify-type-provider-zod";

export async function getManyPayments(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().get(
    "/",
    {
      schema: {
        summary: "Get all payments (admin only)",
        tags: ["Payments"],
        response: {
          200: GetPaymentsResponseSchema,
        },
        security: [{ bearerAuth: [] }],
      },
    },
    async (request, reply) => {
      const payments = await PaymentService.findMany();

      return reply.status(200).send({
        payments,
      });
    }
  );
}
