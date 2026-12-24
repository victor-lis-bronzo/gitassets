"use server";

import { requireAdmin } from "@/utils/auth/require-admin";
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
  const admin = await requireAdmin();

  if (data.categoryId === " ") delete data["categoryId"];
  const result = UpsertTemplateSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      error: "Dados inválidos.",
      errors: result.error.flatten().fieldErrors,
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
        userId: admin.id,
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
