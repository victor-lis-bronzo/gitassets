"use server";

import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { CardTemplateService } from "@gitassets/core";
import { UpsertTemplateSchema, UpsertTemplateType } from "../_types/form";

export type UpsertTemplateResponse = {
  success: boolean;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
};

export default async function upsertTemplateAction(
  data: UpsertTemplateType,
): Promise<UpsertTemplateResponse> {
  if (data.categoryId === " ") delete data["categoryId"];
  const result = UpsertTemplateSchema.safeParse(data);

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
        parsedFields = JSON.parse(result.data.fieldsJson as unknown as string);
      } catch (jsonError) {
        return {
          success: false,
          error: "O campo 'Fields (JSON)' contém JSON inválido.",
        };
      }
    }

    const {
      id,
      name,
      description,
      visibility,
      svgContent,
      creditCost,
      categoryId,
    } = result.data;

    const templateData = {
      name,
      description,
      visibility,
      svgContent,
      creditCost,
      categoryId: categoryId || null,
      fields: parsedFields,
    };

    if (id) {
      // Update existing template
      await CardTemplateService.update(id, templateData);
      return {
        success: true,
        message: "Template atualizado com sucesso!",
      };
    } else {
      // Create new template
      await CardTemplateService.create({
        ...templateData,
        userId: session.user.id,
      });
      return {
        success: true,
        message: "Template criado com sucesso!",
      };
    }
  } catch (error: any) {
    console.error("UpsertTemplateAction Error:", error);
    return {
      success: false,
      error:
        "Ocorreu um erro ao salvar o template. Tente novamente mais tarde.",
    };
  }
}
