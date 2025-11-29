import { z } from "zod";
import { cardTemplateId } from "./card-template-id";

export const BuyCardTemplateSchema = z.object({
  cardTemplateId: cardTemplateId,
});
