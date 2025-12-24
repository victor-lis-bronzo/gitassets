import { z } from "zod";

// Aceita qualquer estrutura JSON válida que o frontend enviar (Array de objetos, Objeto, etc.)
// Isso garante que o "JSON cru" passe direto sem transformação.
export const updateCardTemplateFieldsBodySchema = z.any();

export const updateCardTemplateFieldsParamsSchema = z.object({
  id: z.string().cuid(),
});