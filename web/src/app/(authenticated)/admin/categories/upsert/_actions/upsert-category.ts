"use server";

import { requireAdmin } from "@/utils/auth/require-admin";
import { CardTemplateCategoryService } from "@gitassets/core";
import { UpsertCategorySchema, UpsertCategoryType } from "../_types/form";
import { revalidatePath } from "next/cache";

export type UpsertCategoryResponse = {
  success: boolean;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
};

export default async function upsertCategoryAction(
  data: UpsertCategoryType,
): Promise<UpsertCategoryResponse> {
  await requireAdmin();

  const result = UpsertCategorySchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      error: "Dados inválidos.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const { id, name } = result.data;

    const categoryData = {
      name,
    };

    if (id) {
      await CardTemplateCategoryService.update(id, categoryData);
      revalidatePath("/admin/categories");
      revalidatePath("/admin/templates"); // Categorias são usadas nos templates
      return {
        success: true,
        message: "Categoria atualizada com sucesso!",
      };
    } else {
      await CardTemplateCategoryService.create(categoryData);
      revalidatePath("/admin/categories");
      revalidatePath("/admin/templates");
      return {
        success: true,
        message: "Categoria criada com sucesso!",
      };
    }
  } catch (error: any) {
    console.error("UpsertCategoryAction Error:", error);
    return {
      success: false,
      error: "Ocorreu um erro ao salvar a categoria. Tente novamente mais tarde.",
    };
  }
}
