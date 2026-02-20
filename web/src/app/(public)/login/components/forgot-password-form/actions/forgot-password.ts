"use server";

import { ResendService, UserService } from "@gitassets/core";
import { ForgotPasswordSchema, ForgotPasswordType } from "../_types/form";
// import {  } from "@gitassets/packages";
import { AuthCodeService } from "@gitassets/core";

export type ForgotPasswordResponse = {
  success: boolean;
  message?: string;
  error?: string;
  errors?: Record<string, string[]>;
};

export default async function ForgotPasswordAction(
  data: ForgotPasswordType,
): Promise<ForgotPasswordResponse> {
  const result = ForgotPasswordSchema.safeParse(data);

  if (!result.success) {
    return {
      success: false,
      error: "Dados inválidos.",
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const userId = await UserService.getUserByEmail(result.data.email);

    if (!userId) {
      return {
        success: false,
        error: "Ocorreu um erro, tente mais tarde!",
      };
    }

    const { code } = await AuthCodeService.create({
      userId,
      type: "LOGIN",
    });

    await ResendService.sendLoginCode({
      to: result.data.email,
      name: "Usuário - Git Assets",
      code,
    });

    return {
      success: true,
      message: "Código de acesso enviado com sucesso!",
    };
  } catch (error: any) {
    // if (error.message === "User with same e-mail already exists.") {
    //   return {
    //     success: false,
    //     error: "Este e-mail já está em uso.",
    //   }
    // }

    console.error("ForgotPasswordAction Error:", error);
    return {
      success: false,
      error: "Ocorreu um erro, tente mais tarde!",
    };
  }
}
