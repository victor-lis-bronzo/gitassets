import { FastifyTypedInstance } from "@/@types/fastify";
import { NotAuthorizedError } from "@/errors/not-authorized";
import {
  PaymentSignatureSchema,
  PaymentWebhookSchema,
} from "@/schemas/mercado-pago/payment/webhook";
import { MercadoPagoService } from "@/services/mercado-pago-service";
import { UserCardService } from "@/services/user-card";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

export function paymentWebhook(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/webhook",
    {
      schema: {
        summary: "Recebe notificações de pagamento do Mercado Pago",
        description:
          "Este endpoint é chamado pelo Mercado Pago sempre que o status de um pagamento é alterado.",
        tags: ["Payment", "Webhook"],
        body: PaymentWebhookSchema,
        response: {
          200: z.object({
            message: z.string(),
          }),
          401: z.object({
            error: z.string(),
          }),
        },
      },
    },
    async (request, reply) => {
      const {
        data: { id: payment_id },
      } = request.body;

      const { "x-signature": signatureHeader } = PaymentSignatureSchema.parse(
        request.headers
      );

      const isValid = MercadoPagoService.validateSignature({
        signatureHeader: signatureHeader || "",
        manifest: `id:${request.body.data.id};request-id:${request.headers["x-request-id"]};`,
      });

      if (!isValid) throw new NotAuthorizedError("Invalid signature");

      const payment = await MercadoPagoService.getPayment({
        payment_id,
      });

      if (payment.status === "approved") {
        const { external_reference } = payment;

        if (external_reference) {
          const { userId, cardTemplateId } = JSON.parse(external_reference);

          if (userId && cardTemplateId) {
            await UserCardService.create(userId, {
              templateId: cardTemplateId,
              data: {},
            });
          }
        }
      }

      return reply.status(200).send({
        message: "Webhook recebido e processado com sucesso.",
      });
    }
  );
}
