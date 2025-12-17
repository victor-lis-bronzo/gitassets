import { FastifyTypedInstance } from "@/@types/fastify";
import { InvalidSignature } from "@/errors/invalid-signature";
import { MercadoPagoService, PaymentService } from "@/services";
import {
  PaymentSignatureSchema,
  PaymentWebhookSchema,
} from "@schemas/mercado-pago/payment";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

export async function creditPackageWebhook(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/webhook",
    {
      schema: {
        summary: "Webhook for Mercado Pago to notify payment status",
        tags: ["Credit Packages"],
        headers: PaymentSignatureSchema,
        body: PaymentWebhookSchema,
        response: {
          204: z.null(),
        },
      },
    },
    async (request, reply) => {
      const signature = request.headers["x-signature"];
      const manifest = JSON.stringify(request.body);

      if (!signature) {
        throw new InvalidSignature();
      }

      MercadoPagoService.validateSignature({
        signatureHeader: signature,
        manifest,
      });

      const { type, data } = request.body;

      if (type === "payment") {
        const mpPayment = await MercadoPagoService.getPayment({
          payment_id: data.id,
        });

        if (mpPayment.external_reference) {
          await PaymentService.processWebhookUpdate({
            externalReference: mpPayment.external_reference,
            status: mpPayment.status,
            paymentGatewayId: mpPayment.id.toString(),
          });
        }
      }

      return reply.status(204).send();
    }
  );
}
