import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import {
  CreditPackageParamsSchema,
  GetCreditPackageResponseSchema,
} from "@gitassets/packages";
import { CreditPackageService } from "@gitassets/core";

export async function getCreditPackage(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().get(
    "/:id",
    {
      schema: {
        summary: "Get a credit package by ID",
        tags: ["Credit Packages"],
        params: CreditPackageParamsSchema,
        response: {
          200: GetCreditPackageResponseSchema,
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      const creditPackage = await CreditPackageService.findById({ id });

      return reply.status(200).send({
        creditPackage,
      });
    }
  );
}
