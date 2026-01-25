import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { NotFoundError } from "@/errors/not-found";
import { PaymentService } from "@/services";
import { CreditPackageService } from "@/services/credit-package";
import { MercadoPagoService } from "@/services/mercado-pago-service";
import { CreditPackageParamsSchema } from "@gitcards/packages/schemas/credit-package/base";

export async function buyCreditPackage(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    "/:id/buy",
    {
      schema: {
        summary: "Buy a credit package",
        tags: ["Credit Packages"],
        params: CreditPackageParamsSchema,
        response: {
          201: z.object({
            message: z.string(),
            payment_url: z.string(),
          }),
        },
        security: [{ bearerAuth: [] }],
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const userId = request.user!.id;

      const creditPackage = await CreditPackageService.findById(id);

      if (!creditPackage) {
        throw new NotFoundError("Credit package not found");
      }

      const payment = await PaymentService.create(userId, {
        creditPackageId: creditPackage.id,
        amount: creditPackage.price,
      });

      const order = await MercadoPagoService.createOrder({
        creditPackage,
        user: request.user!,
      });

      if (!order?.payment_id || !order?.payment_url) {
        throw new NotFoundError("Could not create order");
      }

      await PaymentService.update(payment.id, userId, {
        paymentGatewayId: order.payment_id,
      });

      return reply.status(201).send({
        message: "Order created successfully",
        payment_url: order.payment_url,
      });
    }
  );
}
