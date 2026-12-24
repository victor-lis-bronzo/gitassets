import { FastifyTypedInstance } from "@/@types/fastify";
import { MercadoPagoService, PaymentService } from "@gitassets/core";
import {
  PaymentSignatureSchema,
  PaymentWebhookSchema,
} from "@gitassets/packages";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";

export async function creditPackageWebhook(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/webhook",
    {
      schema: {
        summary: "Webhook for Mercado Pago to notify payment status",
        tags: ["Payments"],
        headers: PaymentSignatureSchema,
        body: PaymentWebhookSchema,
        response: {
          204: z.string(),
        },
      },
    },
    async (request, reply) => {
      MercadoPagoService.validateSignature({
        signatureHeader: request.headers["x-signature"],
        dataId: request.body.data.id,
        requestId: request.headers["x-request-id"],
      });

      console.log("Received webhook:", JSON.stringify(request.body));

      const { type, data } = request.body;

      if (type === "payment") {
        const mpPayment = await MercadoPagoService.getPayment({
          payment_id: data.id,
        });

        await PaymentService.processWebhookUpdate({
          externalReference: mpPayment.external_reference,
          status: mpPayment.status,
          paymentGatewayId: mpPayment.id.toString(),
        });

        console.log(
          `Payment ${mpPayment.id} processed with status ${mpPayment.status}.`,
        );
      }

      return reply.status(204).send("OK");
    },
  );
}
