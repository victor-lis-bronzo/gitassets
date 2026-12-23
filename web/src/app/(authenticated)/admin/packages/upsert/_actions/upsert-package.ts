"use server";

import { requireAdmin } from "@/utils/auth/require-admin";
import { CreditPackageService } from "@gitassets/core";
import { UpsertPackageSchema, UpsertPackageType } from "../_types/form";
import { revalidatePath } from "next/cache";

export type UpsertPackageResponse = {
  success: boolean;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
};

export default async function upsertPackageAction(
  data: UpsertPackageType,
): Promise<UpsertPackageResponse> {
  await requireAdmin();

  const result = UpsertPackageSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      error: "Dados inválidos.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const { id, name, price, credits } = result.data;

    const packageData = {
      name,
      price,
      credits,
    };

    if (id) {
      await CreditPackageService.update({ id, data: packageData });
      revalidatePath("/admin/packages");
      return {
        success: true,
        message: "Pacote atualizado com sucesso!",
      };
    } else {
      await CreditPackageService.create({ data: packageData });
      revalidatePath("/admin/packages");
      return {
        success: true,
        message: "Pacote criado com sucesso!",
      };
    }
  } catch (error: any) {
    console.error("UpsertPackageAction Error:", error);
    return {
      success: false,
      error: "Ocorreu um erro ao salvar o pacote. Tente novamente mais tarde.",
    };
  }
}
