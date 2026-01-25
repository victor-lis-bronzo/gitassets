import { FastifyTypedInstance } from "@/@types/fastify";
import { InvalidSignature } from "@/errors/invalid-signature";
import { MercadoPagoService, PaymentService } from "@/services";
import {
  PaymentSignatureSchema,
  PaymentWebhookSchema,
} from "@gitcards/packages/schemas/mercado-pago/payment";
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
          204: z.null(),
        },
      },
    },
    async (request, reply) => {
      const signature = request.headers["x-signature"];
      const manifest = JSON.stringify(request.body);

      console.log("Received signature:", signature);
      console.log("Received webhook:", manifest);

      if (!signature) {
        throw new InvalidSignature();
      }

      MercadoPagoService.validateSignature({
        signatureHeader: signature,
      });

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

        console.log(`Payment ${mpPayment.id} approved. The client session should be reloaded.`);
      }

      return reply.status(204).send();
    }
  );
}
