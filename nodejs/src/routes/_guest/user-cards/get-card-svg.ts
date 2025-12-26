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
      const { id } = request.params;

      let { svgContent, data } = await UserCardService.getGuestCardSvgData(id);

      const keys = Object.keys(data);
      keys.forEach((key) => {
        const value = data[key] as string;
        const placeholder = `{{${key}}}`;
        svgContent = svgContent.replaceAll(placeholder, value);
      });

      reply
        .header(
          "Cache-Control",
          "max-age=0, no-cache, no-store, must-revalidate"
        )
        .header("Pragma", "no-cache")
        .header("Expires", "0")
        .type("image/svg+xml")
        .send(svgContent);
    }
  );
}
