import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { GetCreditPackagesResponseSchema } from "@/schemas/credit-package/base";
import { CreditPackageService } from "@/services/credit-package";

export async function getCreditPackages(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().get(
    "/",
    {
      schema: {
        summary: "Get all credit packages",
        tags: ["Credit Packages"],
        response: {
          200: GetCreditPackagesResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const creditPackages = await CreditPackageService.findMany();

      return reply.status(200).send({
        creditPackages,
      });
    }
  );
}
