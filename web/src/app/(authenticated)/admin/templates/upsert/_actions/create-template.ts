"use server";

import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { CardTemplateService } from "@gitcards/core";
import { NewTemplateSchema, NewTemplateType } from "../_types/form";

export type CreateTemplateResponse = {
  success: boolean;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
};

export default async function createTemplateAction(
  data: NewTemplateType,
): Promise<CreateTemplateResponse> {
  const result = NewTemplateSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      error: "Dados inválidos.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  const session = await getServerSession(nextAuthOptions);

  if (!session || !session.user || !session.user.id) {
    return {
      success: false,
      error: "Usuário não autenticado.",
    };
  }

  try {
    let parsedFields: Record<string, any> | undefined;
    if (result.data.fieldsJson) {
      try {
        parsedFields = JSON.parse(result.data.fieldsJson);
      } catch (jsonError) {
        return {
          success: false,
          error: "O campo 'Fields (JSON)' contém JSON inválido.",
        };
      }
    }

    const {
      name,
      description,
      visibility,
      svgContent,
      creditCost,
      categoryId,
    } = result.data;

    await CardTemplateService.create({
      name,
      description,
      visibility,
      svgContent,
      creditCost,
      userId: session.user.id,
      categoryId: categoryId || null,
      fields: parsedFields,
    });

    return {
      success: true,
      message: "Template criado com sucesso!",
    };
  } catch (error: any) {
    console.error("CreateTemplateAction Error:", error);
    return {
      success: false,
      error:
        "Ocorreu um erro ao criar o template. Tente novamente mais tarde.",
    };
  }
}
