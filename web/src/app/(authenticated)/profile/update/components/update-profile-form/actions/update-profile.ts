"use server";

import { getServerSession } from "next-auth";
import { nextAuthOptions } from "@/app/api/auth/[...nextauth]/auth";
import { UpdateProfileFormType, UpdateProfileFormSchema } from "../_types/form";
import { UserService, AuthCodeService } from "@gitassets/core"

type UpdateProfileActionResponse = {
  success: boolean;
  message?: string;
}

export async function updateProfile(data: UpdateProfileFormType): Promise<UpdateProfileActionResponse> {
  const result = UpdateProfileFormSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      message: "Dados inválidos",
    };
  }
  
  const session = await getServerSession(nextAuthOptions);

  if (!session || !session.user || !session.user.email) {
    return {
      success: false,
      message: "Usuário não autenticado",
    };
  }

  const { isValid } = await AuthCodeService.validateExistingCode({
    code: data.code,
    email: session.user.email,
    type: "PROFILE_UPDATE"
  })
  
  if (!isValid) {
    return {
      success: false,
      message: "Código de autenticação inválido",
    };
  }

  const { email, name, password } = data;
  const response = await UserService.update({
    id: session.user.id,
    data: {
      email: email || session.user.email,
      name: name || session.user.name,
      password: password || undefined,
    },
  })

  return {
    success: true,
    message: "Perfil atualizado com sucesso!",
  };
}
