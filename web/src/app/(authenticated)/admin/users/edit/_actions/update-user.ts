"use server";

import { requireAdmin } from "@/utils/auth/require-admin";
import { UserService } from "@gitassets/core";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { userRole } from "@gitassets/packages";

const UpdateUserAdminFormSchema = z.object({
  id: z.string(),
  name: z.string().nullable(),
  email: z.string().email(),
  credits: z.number().int(),
  role: userRole,
  isVerified: z.boolean(),
  password: z.string().optional(),
});

export type UpdateUserAdminFormType = z.infer<typeof UpdateUserAdminFormSchema>;

export type UpdateUserAdminResponse = {
  success: boolean;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
};

export default async function updateUserAdminAction(
  data: UpdateUserAdminFormType,
): Promise<UpdateUserAdminResponse> {
  await requireAdmin();

  const result = UpdateUserAdminFormSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      error: "Dados inválidos.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const { id, ...updateData } = result.data;

    await UserService.update_ADMIN(id, updateData);
    
    revalidatePath("/admin/users");
    
    return {
      success: true,
      message: "Usuário atualizado com sucesso!",
    };
  } catch (error: any) {
    console.error("UpdateUserAdminAction Error:", error);
    return {
      success: false,
      error: "Ocorreu um erro ao atualizar o usuário.",
    };
  }
}
