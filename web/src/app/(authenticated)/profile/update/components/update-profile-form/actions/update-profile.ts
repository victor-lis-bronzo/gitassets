"use server";

import { UpdateProfileFormType, UpdateProfileFormSchema } from "../_types/form";

export async function updateProfile(data: UpdateProfileFormType) {
  const result = UpdateProfileFormSchema.safeParse(data);

  if (!result.success) {
    throw new Error("Dados inválidos");
  }

  return {
    success: true,
    message: "Perfil atualizado com sucesso!",
  };
}
