import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { BuyCardTemplateSchema } from "@/schemas/card-template/buy";
import { MercadoPagoService } from "@/services/mercado-pago-service";
import { z } from "zod";
import { NotFoundError } from "@/errors/not-found";
import { CardTemplateService } from "@/services/card-template";
import { PaymentService } from "@/services";

export async function buyCardTemplate(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/:cardTemplateId/buy",
    {
      schema: {
        summary: "Buy a new card template",
        tags: ["Card Templates"],
        params: BuyCardTemplateSchema,
        response: {
          201: z.object({
            message: z.string(),
            payment_url: z.string(),
          }),
        },
        security: [{ bearerAuth: [] }],
      },
      // preHandler: [app.authenticate],
    },
    async (request, reply) => {
      const { cardTemplateId } = request.params;
      const userId = request.user!.id;

      const cardTemplate = await CardTemplateService.findById(cardTemplateId);

      if (!cardTemplate) {
        throw new NotFoundError("Card template not found");
      }

      const payment = await PaymentService.create(userId, {
        cardTemplateId: cardTemplate.id,
        amount: cardTemplate.price || 0,
      });

      const { preference_id, payment_url } =
        await MercadoPagoService.createPayment({
          paymentData: {
            id: cardTemplate.id,
            description: cardTemplate.name,
            quantity: 1,
            unit_price: cardTemplate.price || 0,
          },
          external_reference: payment.id,
        });

      await PaymentService.create(userId, {
        cardTemplateId: cardTemplate.id,
        amount: cardTemplate.price || 0,
        paymentGatewayId: preference_id,
      });

      return reply.status(201).send({
        message: "Preference created successfully",
        payment_url,
      });
    }
  );
}
