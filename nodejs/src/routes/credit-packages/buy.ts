import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { NotFoundError } from "@/errors/not-found";
import { PaymentService } from "@/services";
import { CreditPackageService } from "@/services/credit-package";
import { MercadoPagoService } from "@/services/mercado-pago-service";
import { CreditPackageParamsSchema } from "@/schemas/credit-package";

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
      preHandler: [app.authenticate],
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

      const { preference_id, payment_url } =
        await MercadoPagoService.createPayment({
          paymentData: {
            id: creditPackage.id,
            description: creditPackage.name,
            quantity: 1,
            unit_price: creditPackage.price,
          },
          external_reference: payment.id,
        });

      await PaymentService.update(payment.id, userId, {
        paymentGatewayId: preference_id,
      });

      return reply.status(201).send({
        message: "Preference created successfully",
        payment_url,
      });
    }
  );
}
