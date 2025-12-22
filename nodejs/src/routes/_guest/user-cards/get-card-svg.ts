import { FastifyTypedInstance } from "@/@types/fastify";
import { ZodTypeProvider } from "fastify-type-provider-zod";
import { FastifyRequest } from "fastify";
import { z } from "zod";
import { UserCardService } from "@/services/user-card";

// Define schema for route parameters
const GetCardSvgParamsSchema = z.object({
  id: z.string().cuid(), // This is the userCardId
});

type GetCardSvgParamsType = z.infer<typeof GetCardSvgParamsSchema>;

export async function getCardSvgGuest(app: FastifyTypedInstance) {
  app.withTypeProvider<ZodTypeProvider>().get(
    "/card/:id",
    {
      schema: {
        summary: "Get a user card SVG for guests",
        tags: ["Guest"],
        params: GetCardSvgParamsSchema,
      },
    },
    async (
      request: FastifyRequest<{ Params: GetCardSvgParamsType }>,
      reply
    ) => {
      const { id } = request.params; // id is userCardId

      console.log("Generating SVG for guest with userCardId:", id);
      const { svgContent, data } = await UserCardService.getGuestCardSvgData(
        id
      );
      console.log("SVG content and data retrieved for guest.");

      let finalSvg = svgContent;
      const cardData = data;

      if (typeof cardData === "object" && cardData !== null) {
        for (const key in cardData) {
          if (Object.prototype.hasOwnProperty.call(cardData, key)) {
            const value = cardData[key];
            finalSvg = finalSvg.replace(
              new RegExp(`{{\s*${key}\s*}}`, "g"),
              String(value)
            );
          }
        }
      }
      console.log("Final SVG Content:");
      console.log(finalSvg);

      reply.type("image/svg+xml").send(finalSvg);
    }
  );
}
